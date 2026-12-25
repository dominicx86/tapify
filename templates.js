/* Tapify templates. Loaded after card.js, which provides s, esc, url, days, paymentImage, paymentPage and classicPage. */
const BRAND_PATHS = {"Facebook":"M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z","Instagram":"M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077","TikTok":"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z","Messenger":"M.001 11.639C.001 4.949 5.241 0 12.001 0S24 4.95 24 11.639c0 6.689-5.24 11.638-12 11.638-1.21 0-2.38-.16-3.47-.46a.96.96 0 00-.64.05l-2.39 1.05a.96.96 0 01-1.35-.85l-.07-2.14a.97.97 0 00-.32-.68A11.39 11.389 0 01.002 11.64zm8.32-2.19l-3.52 5.6c-.35.53.32 1.139.82.75l3.79-2.87c.26-.2.6-.2.87 0l2.8 2.1c.84.63 2.04.4 2.6-.48l3.52-5.6c.35-.53-.32-1.13-.82-.75l-3.79 2.87c-.25.2-.6.2-.86 0l-2.8-2.1a1.8 1.8 0 00-2.61.48z","WhatsApp":"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z","LinkedIn":"M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z","YouTube":"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"};

const TEMPLATES = {
  personal:   { label: 'Classic',     group: 'Personal', cover: false, palette: { bg: '#faf4f2', fg: '#111111', accent: '#111111', surface: '#faf4f2' } },
  portrait:   { label: 'Portrait',    group: 'Personal', cover: false, palette: { bg: '#f7f5f2', fg: '#201c1a', accent: '#8a3b2e', surface: '#ffffff' }, fonts: ['Fraunces', 'Figtree'] },
  bloom:      { label: 'Bloom',       group: 'Personal', cover: false, palette: { bg: '#f8e9ea', fg: '#43222f', accent: '#9c4a66', surface: '#fffafa' }, fonts: ['Cormorant Garamond', 'Nunito Sans'] },
  poster:     { label: 'Poster',      group: 'Personal', cover: false, palette: { bg: '#2438e8', fg: '#ffffff', accent: '#ffd43b', surface: '#1a2bc4' }, fonts: ['Bricolage Grotesque', 'Bricolage Grotesque'] },
  tiles:      { label: 'Tiles',       group: 'Personal', cover: false, palette: { bg: '#e4eae6', fg: '#14261f', accent: '#1f5c46', surface: '#ffffff' }, fonts: ['Outfit', 'Outfit'] },
  business:   { label: 'Classic',     group: 'Business', cover: true,  palette: { bg: '#000000', fg: '#ffffff', accent: '#e8bb35', surface: '#444444' } },
  executive:  { label: 'Executive',   group: 'Business', cover: true,  palette: { bg: '#f4f5f7', fg: '#142139', accent: '#142139', surface: '#ffffff' }, fonts: ['Libre Caslon Text', 'Source Sans 3'] },
  storefront: { label: 'Storefront',  group: 'Business', cover: true,  palette: { bg: '#fff8ec', fg: '#2a1c12', accent: '#c8401f', surface: '#ffffff' }, fonts: ['DM Serif Display', 'DM Sans'] },
  practice:   { label: 'Practice',    group: 'Business', cover: false, palette: { bg: '#ffffff', fg: '#10302f', accent: '#0f766e', surface: '#eef6f5' }, fonts: ['Manrope', 'Manrope'] },
  noir:       { label: 'Noir',        group: 'Business', cover: false, palette: { bg: '#121110', fg: '#f1ebdd', accent: '#c9a45c', surface: '#1c1a17' }, fonts: ['Marcellus', 'Jost'] }
};

const LINE_ICONS = {
  Phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  SMS: '<path d="M4 4h16v12H9l-5 4z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/>',
  Email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  Maps: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  Contact: '<circle cx="10" cy="8" r="4"/><path d="M3 21a7 7 0 0 1 14 0M19 8v6M16 11h6"/>',
  Share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.600 10.500 6.800-4M8.600 13.500l6.800 4"/>',
  Website: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  Custom: '<path d="M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-5.700-5.700l-1.5 1.500M14 10a4 4 0 0 0-6-.5l-3 3a4 4 0 0 0 5.700 5.700l1.5-1.5"/>'
};

function tIcon(type) {
  if (BRAND_PATHS[type]) return `<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${BRAND_PATHS[type]}"/></svg>`;
  return `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LINE_ICONS[type] || LINE_ICONS.Custom}</svg>`;
}

const hex = (v, d) => /^#[0-9a-f]{6}$/i.test(v) ? v : d;
/* Black or white, whichever reads better on the given colour. */
const inkOn = c => {
  const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(c.slice(i, i + 2), 16) / 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
  return .2126 * r + .7152 * g + .0722 * b > .18 ? '#111111' : '#ffffff';
};

function vcard() {
  const e = v => String(v || '').replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/;/g, '\\;').replace(/,/g, '\\,');
  const parts = String(s.name || '').trim().split(/\s+/);
  const isPerson = ['personal', 'portrait', 'bloom', 'poster', 'tiles'].includes(s.template) && parts.length > 1;
  const n = isPerson ? e(parts.at(-1)) + ';' + e(parts.slice(0, -1).join(' ')) : ';' + e(s.name);
  const lines = ['BEGIN:VCARD', 'VERSION:3.0', 'FN:' + e(s.name), 'N:' + n + ';;;', 'TITLE:' + e(s.title)];
  if (s.phone) lines.push('TEL;TYPE=CELL:' + e(s.phone));
  if (s.email) lines.push('EMAIL:' + e(s.email));
  if (s.address) lines.push('ADR:;;' + e(s.address) + ';;;;');
  if (/^https:/.test(s.photo)) lines.push('PHOTO;VALUE=URI:' + s.photo);
  (s.links || []).forEach(b => { const u = b.type !== 'Payment' && url(b.type, b.url); if (u && /^http/.test(u)) lines.push('URL:' + u); });
  if (!['personal', 'portrait', 'bloom', 'poster', 'tiles'].includes(s.template)) lines.push('ORG:' + e(s.name));
  lines.push('END:VCARD');
  return lines.join('\r\n');
}

/* Behaviour that runs inside the card itself. */
function cardScript() {
  const vc = JSON.stringify(vcard()).replace(/</g, '\\u003c');
  return `<script>
const $$=q=>document.querySelectorAll(q);
$$('[data-save]').forEach(b=>b.onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([${vc}],{type:'text/vcard'}));a.download='contact.vcf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)});
$$('[data-share]').forEach(b=>b.onclick=()=>parent.postMessage({tapify:'share'},'*'));
$$('[data-qr-open]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.qrOpen).showModal());
$$('[data-qr-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$$('.payment-dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
const hours=document.querySelector('[data-hours]');
if(hours){const list=JSON.parse(hours.dataset.hours),now=new Date(),i=(now.getDay()+6)%7,row=$$('.hour')[i];if(row)row.classList.add('today');
const badge=document.querySelector('[data-status]');
const m=t=>{const x=/^\\s*(\\d{1,2})(?::(\\d\\d))?\\s*([ap])\\.?m\\.?\\s*$/i.exec(t);return x?(x[1]%12+(x[3].toLowerCase()==='p'?12:0))*60+(+x[2]||0):null};
const span=v=>{const p=String(v).split(/\\s*(?:-|–|—|to)\\s*/i);if(p.length!==2)return null;const a=m(p[0]),b=m(p[1]);return a===null||b===null?null:[a,b<=a?b+1440:b]};
if(badge){const t=now.getHours()*60+now.getMinutes(),today=span(list[i]),prev=span(list[(i+6)%7]);let state=null;
if(prev&&t+1440<prev[1])state=true;else if(today)state=t>=today[0]&&t<today[1];else if(/closed/i.test(list[i]))state=false;
if(state!==null){badge.textContent=state?'Open now':'Closed now';badge.classList.add(state?'open':'shut');badge.hidden=false}}}
<\/script>`;
}

function parts() {
  const href = u => `href="${esc(u)}"${/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ''}`;
  const mapsUrl = s.maps ? (/^https?:\/\//i.test(s.maps) ? s.maps : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.maps)) : '';
  const contacts = [
    ['Phone', 'Call', s.phone, url('Phone', s.phone)],
    ['SMS', 'Text', s.phone, url('SMS', s.phone)],
    ['Email', 'Email', s.email, url('Email', s.email)],
    ['Maps', 'Directions', /^https?:/.test(s.maps) ? 'Open in Maps' : s.maps, url('Maps', mapsUrl)]
  ].filter(c => c[2] && c[3]);
  const links = (s.links || []).filter(b => b.type !== 'Payment' && url(b.type, b.url));
  const photo = s.photo
    ? `<img src="${esc(s.photo)}" alt="${esc(s.name)}" style="object-position:${Number(s.x)}% ${Number(s.y)}%;transform:scale(${Number(s.zoom) || 1})">`
    : `<span class="initials" aria-hidden="true">${esc(String(s.name || '?').trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase())}</span>`;
  const services = String(s.services || '').split('\n').map(l => l.split('|').map(x => x.trim())).filter(l => l[0]);
  return {
    photo,
    cover: s.cover ? `<img src="${esc(s.cover)}" alt="">` : '',
    contacts: cls => contacts.length ? `<nav class="${cls}" aria-label="Contact">${contacts.map(([t, l, v, u]) => `<a class="btn" ${href(u)}>${tIcon(t)}<span><b>${l}</b><small>${esc(v)}</small></span></a>`).join('')}</nav>` : '',
    save: `<div class="cta"><button type="button" class="btn primary" data-save>${tIcon('Contact')}<b>Save contact</b></button><button type="button" class="btn round" data-share aria-label="Share this card">${tIcon('Share')}</button></div>`,
    actions: () => { const a = links.filter(b => b.placement === 'action'); return a.length ? `<div class="links">${a.map(b => `<a class="btn wide" ${href(url(b.type, b.url))}>${tIcon(b.type)}<b>${esc(b.label || b.type)}</b></a>`).join('')}</div>` : ''; },
    socials: title => { const a = links.filter(b => b.placement === 'social'); return a.length ? `<section><h2>${title}</h2><div class="socialrow">${a.map(b => `<a class="btn soc" ${href(url(b.type, b.url))}>${tIcon(b.type)}<small>${esc(b.label || b.type)}</small></a>`).join('')}</div></section>` : ''; },
    services: title => services.length ? `<section><h2>${title}</h2><ul class="services">${services.map(([n, p]) => `<li><span>${esc(n)}</span>${p ? `<em>${esc(p)}</em>` : ''}</li>`).join('')}</ul></section>` : '',
    hours: title => s.showHours === 'no' ? '' : `<section data-hours="${esc(JSON.stringify(s.hours))}"><h2>${title}</h2><div class="hours">${days.map((d, i) => `<div class="hour"><span>${d}</span><span>${esc(s.hours[i])}</span></div>`).join('')}</div></section>`,
    pay: paymentPage(),
    name: `<h1>${esc(s.name)}</h1>`,
    role: s.title ? `<p class="role">${esc(s.title)}</p>` : '',
    desc: s.description ? `<p class="desc">${esc(s.description)}</p>` : ''
  };
}

const LAYOUTS = {
  portrait: p => `<header class="hero">${p.photo}<div class="over">${p.name}${p.role}</div></header><main>${p.desc}${p.save}${p.contacts('list')}${p.actions()}${p.socials('Find me online')}${p.services('What I offer')}${p.pay}${p.hours('When I work')}</main>`,
  bloom: p => `<main><div class="arch">${p.photo}</div>${p.name}${p.role}${p.desc}${p.save}${p.contacts('dots')}${p.actions()}${p.socials('Follow along')}${p.services('Services')}${p.pay}${p.hours('Studio hours')}</main>`,
  poster: p => `<main><div class="top"><div class="avatar">${p.photo}</div>${p.role}</div>${p.name}${p.desc}${p.save}${p.contacts('grid')}${p.actions()}${p.socials('Socials')}${p.services('Hire me for')}${p.pay}${p.hours('Hours')}</main>`,
  tiles: p => `<main><div class="idtile"><div class="avatar">${p.photo}</div><div>${p.name}${p.role}</div></div>${p.desc}${p.save}${p.contacts('grid')}${p.actions()}${p.socials('Elsewhere')}${p.services('What I do')}${p.pay}${p.hours('Availability')}</main>`,
  executive: p => `<div class="cover">${p.cover}</div><main><div class="letterhead"><div class="avatar">${p.photo}</div>${p.name}${p.role}</div>${p.desc}${p.save}${p.contacts('list')}${p.actions()}${p.services('Services')}${p.socials('Connect')}${p.pay}${p.hours('Office hours')}</main>`,
  storefront: p => `<div class="cover">${p.cover}</div><div class="awning" aria-hidden="true"></div><main><div class="avatar">${p.photo}</div>${p.name}${p.role}<p class="status" data-status hidden></p>${p.desc}${p.contacts('grid')}${p.actions()}${p.services('Menu and prices')}${p.pay}${p.hours('Opening hours')}${p.socials('Follow us')}${p.save}</main>`,
  practice: p => `<main><div class="head"><div>${p.name}${p.role}<p class="status" data-status hidden></p></div><div class="avatar">${p.photo}</div></div>${p.desc}${p.save}${p.contacts('grid')}${p.services('Services')}${p.actions()}${p.hours('Clinic and office hours')}${p.pay}${p.socials('Follow')}</main>`,
  noir: p => `<main><div class="frame"><div class="avatar">${p.photo}</div>${p.name}${p.role}${p.desc}</div>${p.save}${p.contacts('list')}${p.actions()}${p.services('Our services')}${p.socials('Follow')}${p.pay}${p.hours('Hours')}</main>`
};

const BASE_CSS = `
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font:400 15px/1.55 var(--body),system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow-wrap:anywhere}
main,.hero,.cover,.awning{max-width:520px;margin-inline:auto}
main{padding:24px 22px 28px}
img{display:block}
h1{font-family:var(--display),serif;font-size:calc(38px * var(--ns));line-height:1.05;margin:0}
h2{font-family:var(--display),serif;font-size:20px;font-weight:600;margin:34px 0 12px}
p{margin:8px 0}
.role{font-size:15px;opacity:.85}
.desc{white-space:pre-wrap;margin:16px 0}
.ic{width:21px;height:21px;flex:none}
.btn{display:flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:11px 16px;background:var(--sf);color:inherit;border:1px solid var(--line);border-radius:var(--r);text-decoration:none;font:inherit;cursor:pointer;transition:transform .18s,box-shadow .18s}
.btn b{font-weight:600}
.btn small{display:block;font-size:12px;opacity:.72;line-height:1.35}
.btn:focus-visible,button:focus-visible{outline:3px solid var(--ac);outline-offset:2px}
.btn>span{min-width:0;text-align:left}
.primary{background:var(--ac);color:var(--onac);border-color:var(--ac);flex:1}
.cta{display:flex;gap:10px;margin:20px 0 12px}
.round{width:50px;padding:0;flex:none}
.list,.links{display:grid;gap:9px;margin-top:10px}
.list .btn{justify-content:flex-start}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.grid .btn{flex-direction:column;align-items:flex-start;justify-content:space-between;min-height:96px}
.grid .btn:last-child:nth-child(odd){grid-column:1/-1}
.socialrow{display:flex;flex-wrap:wrap;gap:10px}
.soc{flex:1 1 84px;flex-direction:column;gap:5px;padding:13px 6px}
.soc small{opacity:.85}
.services{list-style:none;padding:0;margin:0}
.services li{display:flex;justify-content:space-between;gap:16px;padding:11px 0;border-bottom:1px solid var(--line)}
.services em{font-style:normal;font-weight:600;white-space:nowrap}
.hour{display:flex;justify-content:space-between;gap:12px;padding:6px 10px;font-size:14px;border-radius:8px}
.hour.today{background:var(--ac);color:var(--onac);font-weight:600}
.status{display:inline-block;padding:3px 12px;border-radius:99px;font-size:13px;font-weight:700}
.status[hidden]{display:none}
.status.open{background:#d9f5e0;color:#11602a}.status.shut{background:#fbe0dd;color:#8c1d13}
.initials{font-family:var(--display),serif;font-size:1em}
.avatar,.arch{overflow:hidden;display:grid;place-items:center;background:var(--sf)}
.avatar img,.arch img,.hero img,.cover img{width:100%;height:100%;object-fit:cover}
.socials.payment-socials{display:flex;flex-wrap:wrap;gap:10px}
.payment-logo{width:76px;height:64px;display:grid;place-items:center;background:#fff;color:#111;border:1px solid var(--line);border-radius:min(var(--r),18px);padding:8px;cursor:pointer;font:700 11px var(--body),sans-serif}
.payment-logo img{width:100%;height:46px;object-fit:contain}
.payment-dialog{width:min(90vw,360px);max-height:90dvh;border:0;border-radius:20px;padding:24px;text-align:center;background:#fff;color:#111}
.payment-dialog::backdrop{background:#000a}
.payment-dialog .qr{width:100%;height:auto;margin:12px auto}
.qr-close{position:absolute;right:8px;top:4px;border:0;background:none;font-size:28px;cursor:pointer;color:#111}
.qr-close-bottom{border:0;border-radius:10px;background:#111;color:#fff;padding:11px 26px;cursor:pointer}
footer{text-align:center;font-size:11px;opacity:.6;margin-top:34px}
.lift:hover,.lift:active{transform:translateY(-3px)}
.glow:hover,.glow:active{box-shadow:0 0 18px var(--ac)}
.pulse:active{transform:scale(.96)}
.bounce:active{animation:bounce .4s}
@keyframes bounce{50%{transform:translateY(-7px)}}
@media(max-width:360px){.grid{grid-template-columns:1fr}h1{font-size:calc(32px * var(--ns))}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;

const SKINS = {
  portrait: `.hero{position:relative;height:min(120vw,540px);background:var(--ac);color:#fff;overflow:hidden}
.hero .initials{position:absolute;inset:0;display:grid;place-items:center;font-size:110px;color:var(--onac);padding-bottom:60px}
.over{position:absolute;inset:auto 0 0;padding:90px 22px 20px;background:linear-gradient(transparent,#000c)}
.over h1{font-size:calc(46px * var(--ns));font-weight:500}.over .role{margin:6px 0 0}
main{padding-top:6px}.desc{font-size:16px}`,
  bloom: `main{text-align:center}.arch{width:210px;height:264px;margin:14px auto 22px;border-radius:999px 999px 18px 18px;outline:1px solid var(--ac);outline-offset:9px;font-size:64px;color:var(--ac)}
h1{font-size:calc(46px * var(--ns));font-weight:600}h2{font-style:italic;font-size:24px}.role{color:var(--ac);font-weight:600}
.dots{display:flex;justify-content:center;gap:16px;margin:18px 0 6px}.dots .btn{width:58px;height:58px;padding:0;border-radius:50%}.dots .btn>span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.soc{border-radius:99px}.services{text-align:left}`,
  poster: `.top{display:flex;align-items:center;gap:14px;margin-bottom:26px}.avatar{width:84px;height:84px;border-radius:50%;border:3px solid var(--ac);font-size:30px;flex:none}
.role{font-weight:600;color:var(--ac);font-size:17px;line-height:1.3}
h1{font-size:calc(66px * var(--ns));font-weight:800;line-height:.92;letter-spacing:-.03em;text-wrap:balance}h2{font-weight:800;font-size:24px}
.desc{font-size:17px}.btn{border:2px solid var(--fg)}.primary{border-color:var(--ac)}
.grid .btn:first-child{background:var(--fg);color:var(--bg)}`,
  tiles: `.idtile{display:flex;align-items:center;gap:16px;background:var(--ac);color:var(--onac);border-radius:var(--r);padding:20px}
.avatar{width:92px;height:92px;border-radius:calc(var(--r) * .7);flex:none;font-size:32px;color:var(--fg)}h1{font-size:calc(28px * var(--ns));font-weight:700}
.idtile .role{margin:4px 0 0}.btn{border:0}.grid .ic{width:28px;height:28px;color:var(--ac)}h2{font-size:17px}
.services{background:var(--sf);border-radius:var(--r);padding:4px 16px}.services li:last-child{border:0}.hours{background:var(--sf);border-radius:var(--r);padding:8px}`,
  executive: `.cover{height:170px;background:var(--ac)}main{padding-top:0}
.letterhead{position:relative;margin-top:-48px;background:var(--sf);border:1px solid var(--line);border-top:4px solid var(--ac);border-radius:6px;padding:20px}
.avatar{width:86px;height:86px;border-radius:6px;margin-bottom:14px;font-size:28px;border:1px solid var(--line)}
h1{font-size:calc(30px * var(--ns));font-weight:700}.role{margin-bottom:0}
.list{gap:0;background:var(--sf);border:1px solid var(--line);border-radius:6px}.list .btn{border:0;border-bottom:1px solid var(--line);border-radius:0;background:none;padding:14px 16px}.list .btn:last-child{border:0}.list .ic{color:var(--ac)}`,
  storefront: `.cover{height:200px;background:var(--ac)}
.awning{height:22px;background:radial-gradient(circle at 50% 0,var(--ac) 21px,transparent 22px) 0 0/44px 22px}
main{text-align:center;padding-top:6px}.avatar{width:96px;height:96px;border-radius:50%;margin:6px auto 14px;font-size:32px;border:3px solid var(--ac)}
h1{font-size:calc(40px * var(--ns));font-weight:400}h2{font-weight:400;font-size:26px}
.grid .btn{align-items:center;text-align:center}.grid .btn>span{text-align:center}.grid .ic{width:26px;height:26px;color:var(--ac)}
.services{text-align:left}.services li{border-bottom:2px dotted var(--line)}.hours{text-align:left}`,
  practice: `.head{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-top:8px}
.avatar{width:108px;height:108px;border-radius:50%;flex:none;font-size:34px;color:var(--ac)}
h1{font-size:calc(31px * var(--ns));font-weight:800;letter-spacing:-.02em}.role{color:var(--ac);font-weight:700;opacity:1}
.btn{border:0}.grid .ic{width:25px;height:25px;color:var(--ac)}h2{font-weight:800;font-size:17px}
.services{display:grid;gap:8px}.services li{background:var(--sf);border:0;border-radius:min(var(--r),14px);padding:14px 16px}`,
  noir: `main{text-align:center}.frame{border:1px solid var(--ac);outline:1px solid var(--ac);outline-offset:5px;margin:8px 5px 30px;padding:34px 18px 24px}
.avatar{width:118px;height:118px;border-radius:50%;margin:0 auto 20px;border:1px solid var(--ac);font-size:36px;color:var(--ac)}
h1{font-weight:400;letter-spacing:.02em}h2{font-weight:400;color:var(--ac);font-size:22px}.role{color:var(--ac);opacity:1}
.btn{background:transparent;border-color:var(--ac)}.primary{background:var(--ac)}.ic{color:var(--ac)}.primary .ic{color:var(--onac)}.list .btn{justify-content:flex-start}.services{text-align:left}.hours{text-align:left}`
};

function templatePage(id) {
  const t = TEMPLATES[id], pal = t.palette;
  const bg = hex(s.bg, pal.bg), fg = hex(s.fg, pal.fg), ac = hex(s.accent, pal.accent), sf = hex(s.surface, pal.surface);
  const custom = ['Arial', 'Georgia', 'Verdana', 'Trebuchet MS', 'Courier New', 'system-ui'].includes(s.font) ? s.font : '';
  const [display, body] = custom ? [custom, custom] : t.fonts;
  const fontUrl = custom ? '' : 'https://fonts.googleapis.com/css2?' + [...new Set(t.fonts)].map(f => 'family=' + f.replace(/ /g, '+') + (['DM Serif Display', 'Marcellus'].includes(f) ? '' : ':wght@400;600;700')).join('&') + '&display=swap';
  const radius = Math.max(0, Math.min(40, Number(s.radius) || 0));
  const anim = ['lift', 'pulse', 'glow', 'bounce'].includes(s.animation) ? s.animation : '';
  const vars = `:root{--bg:${bg};--fg:${fg};--ac:${ac};--onac:${inkOn(ac)};--sf:${sf};--line:color-mix(in srgb,${fg} 18%,transparent);--r:${radius}px;--ns:${(Number(s.nameSize) || 32) / 32};--display:'${display}';--body:'${body}'}`;
  let inner = LAYOUTS[id](parts());
  if (anim) inner = inner.replace(/class="btn/g, `class="${anim} btn`);
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(s.name)} | Tapify</title>${fontUrl ? `<link rel="stylesheet" href="${fontUrl}">` : ''}<style>${vars}${BASE_CSS}${SKINS[id]}</style></head><body class="t-${id}">${inner}<footer>Powered by <b>Tapify</b></footer><div style="height:20px"></div>${cardScript()}</body></html>`;
}

/* Cards saved as "personal" or "business" keep their original design. */
function page() {
  return LAYOUTS[s.template] ? templatePage(s.template) : classicPage();
}
