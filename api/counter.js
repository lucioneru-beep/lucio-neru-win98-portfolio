module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');

  const UPSTASH_URL = 'https://light-dinosaur-200329.upstash.io';
  const UPSTASH_TOKEN = 'gQAAAAAAAw6JAQIgcDFlYzNiZjI2MzdkMTE0YTEyOWViNDczNDE4MzgyYWViNw';

  try {
    const response = await fetch(UPSTASH_URL, {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + UPSTASH_TOKEN,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(['INCR', 'visits'])
    });
    const data = await response.json();
    const count = (data && typeof data.result === 'number') ? data.result : null;
    res.status(200).json({ count });
  } catch (e) {
    res.status(500).json({ count: null, error: e && e.message });
  }
};
