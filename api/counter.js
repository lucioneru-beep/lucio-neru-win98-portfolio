const { list, put } = require('@vercel/blob');

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.setHeader('Access-Control-Allow-Origin', '*');

  let count = 0;
  try {
    const { blobs } = await list({ prefix: 'visitor-counter' });
    if (blobs && blobs.length > 0) {
      const r = await fetch(blobs[0].url);
      if (r.ok) count = parseInt(await r.text()) || 0;
    }
  } catch (e) {
    // ignore read errors; start from 0
  }

  count += 1;

  try {
    await put('visitor-counter.txt', String(count), {
      access: 'public',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'text/plain'
    });
  } catch (e) {
    // ignore write errors; still return the incremented count
  }

  res.status(200).json({ count });
};
