/* Shared by the server functions. Files starting with "_" are not public routes. */
const fs = require('fs');
const path = require('path');

const read = name => fs.readFileSync(path.join(process.cwd(), name), 'utf8');

function settings() {
  const config = read('config.js');
  const pick = key => (config.match(new RegExp(key + "\\s*=\\s*'([^']*)'")) || [])[1] || '';
  return { url: process.env.SUPABASE_URL || pick('TAPIFY_URL'), key: pick('TAPIFY_KEY') };
}

async function getCard(slug) {
  if (!/^[a-z0-9-]{3,50}$/.test(slug || '')) return null;
  const { url, key } = settings();
  const r = await fetch(url + '/rest/v1/rpc/get_public_card', {
    method: 'POST',
    headers: { apikey: key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ requested_slug: slug })
  });
  if (!r.ok) throw Error('Card lookup failed');
  return r.json();
}

const origin = req => {
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '');
  return /^[a-z0-9.-]+(:\d+)?$/i.test(host) ? 'https://' + host : '';
};

module.exports = { read, settings, getCard, origin };
