/* A real .vcf download works on far more phones than a file generated inside the page. */
const { settings, getCard, origin } = require('./_card');

const clean = v => String(v || '').replace(/\\/g, '\\\\').replace(/\r\n|\r|\n/g, '\\n').replace(/;/g, '\\;').replace(/,/g, '\\,');
const fold = line => line.match(/.{1,74}/g).join('\r\n ');

/* Embed the photo, because many phones ignore photo links. Only our own storage is fetched. */
async function photoLine(src) {
  try {
    let type, base64;
    const inline = /^data:image\/(jpeg|png);base64,([a-z0-9+/=]+)$/i.exec(src || '');
    if (inline) [, type, base64] = inline;
    else if (String(src).startsWith(settings().url + '/storage/v1/object/public/')) {
      const r = await fetch(src);
      type = /^image\/(jpeg|png)/.exec(r.headers.get('content-type') || '')?.[1];
      if (!r.ok || !type) return '';
      base64 = Buffer.from(await r.arrayBuffer()).toString('base64');
    } else return '';
    return base64.length > 1500000 ? '' : fold(`PHOTO;ENCODING=b;TYPE=${type.toUpperCase()}:${base64}`);
  } catch { return ''; }
}

async function build(card, cardUrl) {
  const business = ['business', 'executive', 'storefront', 'practice', 'noir'].includes(card.template);
  const words = String(card.name || '').trim().split(/\s+/);
  const n = !business && words.length > 1 ? clean(words.at(-1)) + ';' + clean(words.slice(0, -1).join(' ')) : ';' + clean(card.name);
  const lines = ['BEGIN:VCARD', 'VERSION:3.0', 'N:' + n + ';;;', 'FN:' + clean(card.name)];
  if (business) lines.push('ORG:' + clean(card.name));
  if (card.title) lines.push('TITLE:' + clean(card.title));
  if (card.phone) lines.push('TEL;TYPE=CELL:' + clean(card.phone));
  if (card.email) lines.push('EMAIL;TYPE=INTERNET:' + clean(card.email));
  if (card.address) lines.push('ADR;TYPE=WORK:;;' + clean(card.address) + ';;;;');
  if (cardUrl) lines.push('URL:' + cardUrl);
  for (const link of card.links || []) {
    const u = String(link.url || '').trim();
    if (link.type !== 'Payment' && u && !/\s/.test(u) && u.includes('.')) lines.push('URL:' + (/^https?:\/\//i.test(u) ? u : 'https://' + u));
  }
  const photo = await photoLine(card.photo);
  if (photo) lines.push(photo);
  lines.push('END:VCARD');
  return lines.join('\r\n') + '\r\n';
}

module.exports = async (req, res) => {
  const slug = String(req.query.slug || '');
  try {
    const card = await getCard(slug);
    if (!card) return res.status(404).send('This card is not available.');
    const base = origin(req);
    const body = await build(card, base && base + '/card/' + slug);
    /* iPhones open an inline vCard straight into the "add contact" sheet. */
    const ios = /iPhone|iPad|iPod/.test(req.headers['user-agent'] || '');
    res.setHeader('Content-Type', 'text/vcard; charset=utf-8');
    res.setHeader('Content-Disposition', `${ios ? 'inline' : 'attachment'}; filename="${slug}.vcf"`);
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).send(body);
  } catch { res.status(500).send('Could not create the contact file. Please try again.'); }
};
