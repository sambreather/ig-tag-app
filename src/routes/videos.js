const express = require('express');
const router = express.Router();
const db = require('../services/db');
const storage = require('../services/storage');
const archiver = require('archiver');

// List videos for an album.
router.get('/albums/:albumId/videos', (req, res) => {
  const data = db.load();
  const videos = data.videos.filter(v => v.albumId === req.params.albumId && !v.deleted);
  // Each item gets a temporary link so the grid can show a real preview
  // picture instead of a placeholder. The same link is handed out for a while
  // (see getViewUrl) so the browser doesn't download the file again each visit.
  const withPreviews = videos.map(v => ({ ...v, previewUrl: storage.getViewUrl(v.storageKey) }));
  res.json(withPreviews);
});

// Toggle a video's mark (save/delete/null) - used by the star button and Review Mode.
router.patch('/videos/:videoId/mark', (req, res) => {
  const data = db.load();
  const video = data.videos.find(v => v.id === req.params.videoId);
  if (!video) return res.status(404).json({ error: 'Video not found' });
  video.mark = req.body.mark; // 'save' | 'delete' | null
  db.save(data);
  res.json(video);
});

// Soft-delete a single video (moves it into Deleted Files).
router.post('/videos/:videoId/delete', async (req, res) => {
  const data = db.load();
  const video = data.videos.find(v => v.id === req.params.videoId);
  if (!video) return res.status(404).json({ error: 'Video not found' });
  let newKey;
  try {
    newKey = await storage.softDelete(video.storageKey);
  } catch (err) {
    // Without this the request never gets a reply and the page waits forever.
    console.error('Soft-delete failed for', video.id, err.message);
    return res.status(500).json({ error: 'Storage error' });
  }

  // Re-load right before saving, and apply only this change on top of
  // whatever is there now - same reasoning as the background jobs in
  // capture.js (avoids clobbering something saved while we were busy
  // talking to storage).
  const fresh = db.load();
  const freshVideo = fresh.videos.find(v => v.id === req.params.videoId);
  if (!freshVideo) return res.status(404).json({ error: 'Video not found' });
  freshVideo.storageKey = newKey;
  freshVideo.deleted = true;
  freshVideo.deletedAt = new Date().toISOString();
  db.save(fresh);
  res.json(freshVideo);
});

// Restore a soft-deleted video.
router.post('/videos/:videoId/restore', async (req, res) => {
  const data = db.load();
  const video = data.videos.find(v => v.id === req.params.videoId);
  if (!video) return res.status(404).json({ error: 'Video not found' });
  let newKey;
  try {
    newKey = await storage.restore(video.storageKey);
  } catch (err) {
    console.error('Restore failed for', video.id, err.message);
    return res.status(500).json({ error: 'Storage error' });
  }

  // Re-load right before saving - same reasoning as above.
  const fresh = db.load();
  const freshVideo = fresh.videos.find(v => v.id === req.params.videoId);
  if (!freshVideo) return res.status(404).json({ error: 'Video not found' });
  freshVideo.storageKey = newKey;
  freshVideo.deleted = false;
  freshVideo.deletedAt = null;

  // A live clip can't sit inside a deleted capture - it would show up
  // nowhere. So restoring one clip from a deleted capture brings the
  // capture back too, holding just that clip. The others stay deleted, but
  // as individually-deleted clips (Deleted Files lists them under the
  // capture's name, each with its own Restore) rather than as part of a
  // deleted capture - otherwise restoring or re-deleting the capture later
  // would sweep them back in.
  const album = fresh.albums.find(a => a.id === freshVideo.albumId);
  if (album && album.deleted) {
    album.deleted = false;
    album.deletedAt = null;
    fresh.videos.forEach(v => { if (v.albumId === album.id && v.deletedWithAlbum) v.deletedWithAlbum = false; });
  }

  db.save(fresh);
  res.json(freshVideo);
});

// Get a direct, time-limited link for one video. Also used to stream the
// file into the preview modal/thumbnails, so it only forces an actual
// download (rather than playing/opening it inline) when asked with
// ?download=1 - the real download buttons ask for that; the preview
// modal's own use of this route does not.
router.get('/videos/:videoId/download-url', (req, res) => {
  const data = db.load();
  const video = data.videos.find(v => v.id === req.params.videoId);
  if (!video) return res.status(404).json({ error: 'Video not found' });
  if (!req.query.download) return res.json({ url: storage.getViewUrl(video.storageKey) });
  const filename = `${video.tagger}_${video.timestamp.slice(0, 10)}.${video.type === 'video' ? 'mp4' : 'jpg'}`;
  res.json({ url: storage.getSignedDownloadUrl(video.storageKey, 300, filename) });
});

// Shared by download-starred-zip and download-all-zip below - builds and
// streams a .zip of whichever videos it's given.
async function sendZip(res, album, videos) {
  const slug = (album ? album.name : '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const archive = archiver('zip');
  let started = false; // nothing is sent until the first file has arrived
  try {
    // In the real build: stream each file from B2 into the archive rather than
    // loading everything into memory first, for large batches.
    for (const video of videos) {
      const response = await fetch(storage.getSignedDownloadUrl(video.storageKey));
      // A refusal (e.g. Backblaze's daily download cap) still has a body,
      // which used to be zipped up as though it were the file.
      if (!response.ok) throw new Error(`storage replied ${response.status} for ${video.id}`);
      const file = Buffer.from(await response.arrayBuffer());
      if (!started) {
        res.attachment(`${slug || 'capture'}.zip`);
        archive.pipe(res);
        started = true;
      }
      archive.append(file, { name: `${video.tagger}_${video.timestamp}.${video.type === 'video' ? 'mp4' : 'jpg'}` });
    }
    archive.finalize();
  } catch (err) {
    console.error('Zip download failed:', err.message);
    archive.abort();
    if (!started) res.status(502).json({ error: 'Storage error' });
    else res.destroy(); // cut the connection, so the browser reports a failure rather than saving a short zip
  }
}

// Download all "starred" (mark='save') videos in an album as a single .zip.
// NOTE: reads whatever's currently saved here, not what the browser shows
// on screen - a star click's own PATCH could in theory still be in flight
// when this is requested right after it.
router.get('/albums/:albumId/download-starred-zip', async (req, res) => {
  const data = db.load();
  const videos = data.videos.filter(v => v.albumId === req.params.albumId && v.mark === 'save' && !v.deleted);
  if (videos.length === 0) return res.status(400).json({ error: 'No starred videos' });
  await sendZip(res, data.albums.find(a => a.id === req.params.albumId), videos);
});

// Download every (non-deleted) video in an album as a single .zip,
// regardless of mark - the "Download All" button.
router.get('/albums/:albumId/download-all-zip', async (req, res) => {
  const data = db.load();
  const videos = data.videos.filter(v => v.albumId === req.params.albumId && !v.deleted);
  if (videos.length === 0) return res.status(400).json({ error: 'No videos' });
  await sendZip(res, data.albums.find(a => a.id === req.params.albumId), videos);
});

// Clears every video's mark back to null for a capture - the "Reset
// starred items" action in Capture Settings. A deliberate, separate step
// (behind its own confirmation) rather than something a stray click on
// the main grid could ever do by accident.
router.post('/albums/:albumId/reset-marks', (req, res) => {
  const data = db.load();
  const videos = data.videos.filter(v => v.albumId === req.params.albumId && !v.deleted);
  videos.forEach(v => { v.mark = null; });
  db.save(data);
  res.json({ count: videos.length });
});

// Every deleted video for a client, across all its albums (deleted or
// not) - the frontend groups these by album name for the Deleted Files
// screen. This covers both individually-deleted videos and ones that went
// with a whole deleted album.
router.get('/clients/:clientId/deleted-videos', (req, res) => {
  const data = db.load();
  const videos = data.videos.filter(v => v.clientId === req.params.clientId && v.deleted);
  const withAlbumNames = videos.map(v => {
    const album = data.albums.find(a => a.id === v.albumId);
    return {
      ...v,
      albumName: album ? album.name : 'Deleted capture',
      albumDeleted: album ? album.deleted : true,
      albumStatus: album ? album.status : null,
      albumStart: album ? album.start : null,
      albumEnd: album ? album.end : null,
      // Same idea as the main grid: a real preview picture instead of a
      // placeholder, via the same reusable temporary link.
      previewUrl: storage.getViewUrl(v.storageKey),
    };
  });
  res.json(withAlbumNames);
});

module.exports = router;
