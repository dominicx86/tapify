/* Serves the public card with link-preview tags, which chat apps read without running JavaScript. */
const { read, getCard, origin } = require('./_card');

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

module.exports = async (req, res) => {
  const slug = String(req.query.slug || '');
  let card = null;
  try { card = await getCard(slug); } catch { /* fall back to the generic preview */ }
  const base = origin(req);
  const title = card?.name ? card.name + ' | Tapify' : 'Tapify digital business card';
  const text = [card?.title, card?.description].filter(Boolean).join('. ').slice(0, 160) || 'Tap to view contact details and save them to your phone.';
  const tags = `<title>${esc(title)}</title>
<meta name="description" content="${esc(text)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Tapify">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(text)}">
<meta property="og:url" content="${esc(base + '/card/' + encodeURIComponent(slug))}">
<meta property="og:image" content="${esc(base + '/og-image.png')}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">`;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=30');
  res.status(200).send(read('public.html').replace('<title>Tapify</title>', () => tags));
};
