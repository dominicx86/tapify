/* Tapify Studio: sign in, manage cards, edit, preview and publish. */
const db = supabase.createClient(TAPIFY_URL, TAPIFY_KEY);
let active = null, user = null, tab = 'Design', timer, toastTimer, previewY = 0, uploads = 0;

const TABS = ['Design', 'Profile', 'Contact', 'Links', 'Payments', 'Hours'];
const NEW_TEMPLATE_IDS = Object.keys(LAYOUTS);

/* ---------- helpers ---------- */
function msg(text, isError) {
  const t = $('message');
  clearTimeout(toastTimer);
  t.hidden = !text;
  t.textContent = text || '';
  t.classList.toggle('error', !!isError);
  /* An open <dialog> sits above the page, so keep the toast inside it. */
  (document.querySelector('dialog[open]') || document.body).append(t);
  if (text) toastTimer = setTimeout(() => t.hidden = true, 5000);
}
function check(r) { if (r.error) throw r.error; return r.data; }
function run(fn) { return async e => { e?.preventDefault?.(); try { await fn(e); } catch (err) { msg(err.message, true); } }; }
function show(view) {
  for (const id of ['auth', 'manage', 'app']) $(id).hidden = id !== view;
  document.body.classList.toggle('editing', view === 'app');
}
function ask({ title, label, type = 'text', value = '', ok = 'Save' }) {
  return new Promise(resolve => {
    const d = $('askDialog'), i = $('askInput');
    $('askTitle').textContent = title; $('askLabel').textContent = label; $('askOk').textContent = ok;
    i.type = type; i.value = value; d.returnValue = '';
    d.onclose = () => resolve(d.returnValue === 'ok' ? i.value : null);
    d.showModal(); i.focus();
  });
}
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const publicUrl = slug => location.origin + '/card/' + encodeURIComponent(slug);
const draftKey = () => 'tapify-draft-' + user.id + '-' + active.id;
function setStatus(text, pending) { $('status').textContent = text; $('status').classList.toggle('pending', !!pending); }

/* ---------- live preview ---------- */
function render() {
  const keepScroll = `<script>scrollTo(0,${Number(previewY) || 0});addEventListener('scroll',()=>parent.postMessage({tapify:'scroll',y:scrollY},'*'))<\/script>`;
  $('preview').srcdoc = page().replace('</body>', () => keepScroll + '</body>');
}
addEventListener('message', e => {
  if (e.source !== $('preview').contentWindow) return;
  if (e.data?.tapify === 'scroll') previewY = e.data.y;
  if (e.data?.tapify === 'share') openShare();
});
function update() {
  try {
    localStorage.setItem(draftKey(), JSON.stringify(s));
    setStatus('Unpublished changes, saved on this device', true);
  } catch { setStatus('Device storage is full. Publish to keep your changes.', true); }
  clearTimeout(timer);
  timer = setTimeout(render, 150);
}

/* ---------- editor ---------- */
const field = (k, l, t = 'text', hint = '', ph = '') => `<label for="f-${k}">${l}</label><input id="f-${k}" data-key="${k}" type="${t}" placeholder="${esc(ph)}" value="${esc(s[k])}">${hint ? `<p class="hint">${hint}</p>` : ''}`;
const area = (k, l, ph = '') => `<label for="f-${k}">${l}</label><textarea id="f-${k}" data-key="${k}" placeholder="${esc(ph)}">${esc(s[k])}</textarea>`;
const range = (k, l, min, max, step = 1) => `<label for="f-${k}">${l}</label><input id="f-${k}" data-key="${k}" type="range" min="${min}" max="${max}" step="${step}" value="${Number(s[k])}">`;
const select = (k, l, a, names = {}) => `<label for="f-${k}">${l}</label><select id="f-${k}" data-key="${k}">${a.map(v => `<option value="${esc(v)}" ${v === s[k] ? 'selected' : ''}>${esc(names[v] || v)}</option>`).join('')}</select>`;
const imageField = (k, l) => `<label for="f-${k}">${l}</label><input id="f-${k}" type="file" accept="image/*" data-image="${k}">${s[k] ? `<img class="thumbimg" src="${esc(s[k])}" alt=""><button type="button" data-clear="${k}">Remove</button>` : ''}`;

const isBusiness = () => TEMPLATES[s.template]?.group === 'Business';

const PANELS = {
  Design: () => ['Personal', 'Business'].map(group => `<h3>${group} templates</h3><div class="gallery">${Object.entries(TEMPLATES).filter(([, t]) => t.group === group).map(([id, t]) => `<button type="button" class="tpl" data-template="${id}" aria-pressed="${s.template === id}"><span class="thumb"><iframe data-thumb="${id}" tabindex="-1" sandbox="" title="" loading="lazy"></iframe></span>${t.label}</button>`).join('')}</div>`).join('') +
    `<h3>Colors</h3><div class="colors">${[['bg', 'Background'], ['fg', 'Text'], ['accent', 'Accent'], ['surface', 'Buttons']].map(([k, l]) => `<label><input type="color" data-key="${k}" value="${esc(s[k])}">${l}</label>`).join('')}</div>
    <p class="hint">Choosing a template applies its colors. Adjust them afterwards.</p>` +
    select('font', 'Font', ['Reference style', 'Arial', 'Georgia', 'Verdana', 'Trebuchet MS', 'Courier New', 'system-ui'], { 'Reference style': 'Template default' }) +
    select('animation', 'Button effect', ['none', 'lift', 'pulse', 'glow', 'bounce']) +
    range('radius', 'Corner roundness', 0, 40) + range('nameSize', 'Name size', 16, 64) +
    '<p><button type="button" id="reset" class="danger">Reset the whole card</button></p>',
  Profile: () => field('name', isBusiness() ? 'Business name' : 'Your name') + field('title', isBusiness() ? 'Tagline or category' : 'Job title') +
    area('description', 'Short introduction') + imageField('photo', isBusiness() ? 'Logo or profile picture' : 'Profile picture') +
    range('zoom', 'Photo zoom', 1, 3, .05) + (TEMPLATES[s.template]?.cover ? imageField('cover', 'Cover photo') : '') +
    (NEW_TEMPLATE_IDS.includes(s.template) ? area('services', 'Services or price list', 'One per line, for example:\nHaircut | ₱250\nHair color | ₱900') : '<p class="hint">Services and price lists are available on the newer templates.</p>'),
  Contact: () => field('phone', 'Mobile number', 'tel', 'Include the country code, for example +63 917 123 4567.') + field('email', 'Email', 'email') +
    field('maps', 'Location', 'text', 'An address, place name or Google Maps link.') + field('address', 'Address saved to the visitor’s contacts (optional)'),
  Links: () => s.links.map((b, i) => `<div class="item"><div class="row2"><div><label>Platform</label><select data-i="${i}" data-prop="type">${opts(types.includes(b.type) ? types : [...types, b.type], b.type)}</select></div><div><label>Show as</label><select data-i="${i}" data-prop="placement"><option value="social" ${b.placement === 'social' ? 'selected' : ''}>Social icon</option><option value="action" ${b.placement === 'action' ? 'selected' : ''}>Large button</option></select></div></div>
    <label>Label</label><input data-i="${i}" data-prop="label" value="${esc(b.label)}" placeholder="${esc(b.type)}"><label>Link</label><input data-i="${i}" data-prop="url" value="${esc(b.url)}" inputmode="url" placeholder="https://">
    <div class="tools"><button type="button" data-move="${i}" data-dir="-1" aria-label="Move up">↑</button><button type="button" data-move="${i}" data-dir="1" aria-label="Move down">↓</button><button type="button" class="danger" data-delete="${i}">Remove</button></div></div>`).join('') +
    (s.links.length ? '' : '<p class="hint">No links yet. Add your socials, website or booking page.</p>') + '<button type="button" class="primary" id="add">Add link</button>',
  Payments: () => '<p class="hint">Upload the original QR image from your bank or e-wallet. It is shown uncropped. Uploaded images are public.</p>' + providers.map((n, i) => `<details data-provider="${i}"><summary>${n}${s['qr' + i] ? '<em>QR added</em>' : ''}</summary>${field('payname' + i, 'Account name (optional)')}
    <label>QR code image</label><input type="file" accept="image/png,image/jpeg,image/webp" data-image="qr${i}"><div data-payment-status="qr${i}" role="status">${paymentImage(s['qr' + i]) ? `<img class="thumbimg" src="${esc(paymentImage(s['qr' + i]))}" alt="${esc(n)} QR"><button type="button" data-clear="qr${i}">Remove QR</button>` : ''}</div>
    <label>Provider logo (optional)</label><input type="file" accept="image/png,image/jpeg,image/webp" data-image="logo${i}"><div data-payment-status="logo${i}" role="status">${paymentImage(s['logo' + i]) ? `<img class="thumbimg" src="${esc(paymentImage(s['logo' + i]))}" alt="${esc(n)} logo"><button type="button" data-clear="logo${i}">Remove logo</button>` : ''}</div></details>`).join(''),
  Hours: () => select('showHours', 'Show hours on the card', ['yes', 'no']) + '<p class="hint">Use this format to get the “Open now” badge: 9:00 AM - 6:00 PM, or Closed.</p>' +
    days.map((d, i) => `<div class="hourrow"><label for="h${i}">${d}</label><input id="h${i}" data-hour="${i}" value="${esc(s.hours[i])}"></div>`).join('') +
    '<button type="button" id="copyHours">Copy Monday to Tuesday–Friday</button>'
};

function thumbnails() {
  const current = s;
  const sample = s.name === defaults.name ? { name: 'Alex Reyes', title: 'Designer', phone: '+639170000000', email: 'alex@example.com' } : {};
  document.querySelectorAll('[data-thumb]').forEach(frame => {
    const id = frame.dataset.thumb;
    s = { ...current, ...sample, template: id, ...(id === current.template ? {} : { ...TEMPLATES[id].palette, font: 'Reference style' }) };
    frame.srcdoc = page().replace(/<script[\s\S]*?<\/script>/g, '');
    frame.style.transform = `scale(${frame.parentElement.clientWidth / 390})`;
  });
  s = current;
}

function editor(keepScroll) {
  const box = $('editor'), y = box.scrollTop;
  const open = [...box.querySelectorAll('details[open]')].map(d => d.dataset.provider);
  $('tabs').replaceChildren(...TABS.map(t => el('button', { type: 'button', role: 'tab', textContent: t, onclick: () => { tab = t; editor(); }, ariaSelected: String(t === tab) })));
  box.innerHTML = PANELS[tab]();
  open.forEach(i => box.querySelector(`[data-provider="${i}"]`)?.setAttribute('open', ''));
  box.scrollTop = keepScroll ? y : 0;
  if (tab === 'Design') thumbnails();
}

$('editor').addEventListener('input', e => {
  const d = e.target.dataset, v = e.target.value;
  if (d.key) s[d.key] = v;
  else if (d.hour !== undefined) s.hours[d.hour] = v;
  else if (d.i !== undefined) s.links[d.i][d.prop] = v;
  else return;
  update();
});
$('editor').addEventListener('change', e => {
  const k = e.target.dataset.image, f = e.target.files?.[0];
  if (!k || !f) return;
  if (uploads) { e.target.value = ''; return msg('Wait for the current upload to finish.'); }
  if (k.startsWith('qr') || k.startsWith('logo')) uploadPayment(k, f); else crop(k, f);
});
$('editor').addEventListener('click', e => {
  const button = e.target.closest('button');
  if (!button) return;
  const d = button.dataset;
  if (d.template) {
    if (d.template === s.template) return;
    s.template = d.template; Object.assign(s, TEMPLATES[d.template].palette); previewY = 0;
  } else if (button.id === 'add') s.links.push({ type: 'Facebook', label: '', url: '', placement: 'social' });
  else if (d.delete !== undefined) s.links.splice(+d.delete, 1);
  else if (d.move !== undefined) {
    const i = +d.move, j = i + Number(d.dir);
    if (j < 0 || j >= s.links.length) return;
    [s.links[i], s.links[j]] = [s.links[j], s.links[i]];
  } else if (d.clear) s[d.clear] = '';
  else if (button.id === 'copyHours') for (let i = 1; i < 5; i++) s.hours[i] = s.hours[0];
  else if (button.id === 'reset') {
    if (!confirm('Reset this card to a blank one? The live card changes only when you publish.')) return;
    s = structuredClone(defaults);
  } else return;
  editor(true); update();
});

/* ---------- photos ---------- */
async function uploadPhoto(k, canvas) {
  const id = active.id;
  uploads++; $('publish').disabled = true; msg('Uploading photo…');
  try {
    const blob = await new Promise(r => canvas.toBlob(r, 'image/jpeg', .85));
    const path = user.id + '/' + id + '/' + crypto.randomUUID() + '.jpg';
    check(await db.storage.from('card-images').upload(path, blob, { contentType: 'image/jpeg' }));
    if (active?.id !== id) return;
    s[k] = db.storage.from('card-images').getPublicUrl(path).data.publicUrl;
    editor(true); update(); msg('Photo added. Publish to make it live.');
  } catch (e) { msg('Upload failed: ' + e.message, true); }
  finally { uploads--; $('publish').disabled = uploads > 0; }
}

function crop(k, file) {
  const im = new Image(), blobUrl = URL.createObjectURL(file), canvas = $('cropCanvas'), ctx = canvas.getContext('2d'), zoom = $('cropZoom');
  let x = 0, y = 0, last = null;
  const draw = () => {
    const z = Math.max(canvas.width / im.width, canvas.height / im.height) * Number(zoom.value), w = im.width * z, h = im.height * z;
    const mx = (w - canvas.width) / 2, my = (h - canvas.height) / 2;
    x = Math.max(-mx, Math.min(mx, x)); y = Math.max(-my, Math.min(my, y));
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(im, x - mx, y - my, w, h);
  };
  canvas.onpointerdown = e => { last = e; canvas.setPointerCapture(e.pointerId); };
  canvas.onpointermove = e => {
    if (!last) return;
    const ratio = canvas.width / canvas.getBoundingClientRect().width;
    x += (e.clientX - last.clientX) * ratio; y += (e.clientY - last.clientY) * ratio; last = e; draw();
  };
  canvas.onpointerup = canvas.onpointercancel = () => last = null;
  im.onload = () => {
    URL.revokeObjectURL(blobUrl);
    canvas.width = k === 'cover' ? 1200 : 900; canvas.height = k === 'cover' ? 450 : 900;
    zoom.value = 1; zoom.oninput = draw;
    $('cropSave').onclick = () => { if (k === 'photo') Object.assign(s, { x: 50, y: 50, zoom: 1 }); $('cropDialog').close(); uploadPhoto(k, canvas); };
    $('cropCancel').onclick = () => $('cropDialog').close();
    draw(); $('cropDialog').showModal();
  };
  im.onerror = () => { URL.revokeObjectURL(blobUrl); msg('That file is not a readable image.', true); };
  im.src = blobUrl;
}

async function uploadPayment(k, f) {
  const card = active?.id, state = s;
  const current = () => active?.id === card && s === state;
  const report = t => { const n = $('editor').querySelector(`[data-payment-status="${k}"]`); if (current() && n) n.textContent = t; };
  uploads++; $('publish').disabled = true;
  try {
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(f.type) || f.size > 5000000) throw Error('Choose a PNG, JPEG or WebP under 5 MB');
    report('Reading image…');
    const data = await new Promise((resolve, reject) => { const r = new FileReader(); r.onload = () => resolve(r.result); r.onerror = () => reject(Error('Cannot read image')); r.readAsDataURL(f); });
    const load = src => new Promise((resolve, reject) => { const im = new Image(); im.onload = resolve; im.onerror = () => reject(Error('Image could not be loaded')); im.src = src; });
    await load(data);
    if (!current()) return;
    report('Uploading image…');
    let value = data;
    try {
      const path = user.id + '/' + card + '/' + crypto.randomUUID() + '.' + ({ 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' }[f.type]);
      check(await db.storage.from('card-images').upload(path, f, { contentType: f.type }));
      const remote = db.storage.from('card-images').getPublicUrl(path).data.publicUrl;
      await load(remote);
      value = remote;
    } catch (e) { if (f.size > 750000) throw Error(e.message + '. Try an image under 750 KB.'); }
    if (!current()) return;
    s[k] = value; update(); editor(true); msg('Image added. Publish to make it live.');
  } catch (e) { report('Upload failed: ' + e.message); }
  finally { uploads--; $('publish').disabled = uploads > 0; }
}

/* ---------- share and QR ---------- */
function makeQr() { const q = qrcode(0, 'M'); q.addData(publicUrl(active.slug)); q.make(); return q; }
function download(name, href) { el('a', { href, download: name }).click(); }
function openShare() {
  if (!active) return;
  const q = makeQr(), n = q.getModuleCount(), c = $('qrCanvas'), ctx = c.getContext('2d'), cell = Math.floor(c.width / (n + 8)), off = Math.floor((c.width - cell * n) / 2);
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.fillStyle = '#000';
  for (let r = 0; r < n; r++) for (let col = 0; col < n; col++) if (q.isDark(r, col)) ctx.fillRect(off + col * cell, off + r * cell, cell, cell);
  $('shareUrl').value = publicUrl(active.slug);
  $('shareHint').textContent = active.published ? 'Write this link to the NFC chip, and print the QR code for phones without NFC.' : 'This card is not published yet. Publish it before you share the link.';
  $('shareDialog').showModal();
}
$('shareBtn').onclick = run(openShare);
$('copyUrl').onclick = run(async () => { await navigator.clipboard.writeText($('shareUrl').value); msg('Link copied.'); });
$('qrPng').onclick = () => download(active.slug + '-qr.png', $('qrCanvas').toDataURL('image/png'));
$('qrSvg').onclick = () => download(active.slug + '-qr.svg', 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(makeQr().createSvgTag({ cellSize: 10, margin: 40, scalable: true })));

/* ---------- account and cards ---------- */
async function refresh() {
  user = (await db.auth.getUser()).data.user;
  active = null;
  $('adminList').hidden = true; $('adminList').replaceChildren();
  if (!user) return show('auth');
  const rows = check(await db.from('cards').select('id,slug,published,suspended').eq('owner', user.id));
  const isAdmin = check(await db.rpc('is_admin'));
  $('cardList').replaceChildren(...rows.map(r => el('button', { type: 'button', className: 'cardtile', onclick: run(() => openCard(r.id)) },
    el('b', { textContent: r.slug }), el('small', { textContent: (r.suspended ? 'Suspended' : r.published ? 'Live' : 'Draft') + '. Select to edit.' }))));
  $('createForm').hidden = !isAdmin && rows.length >= 1;
  $('admin').hidden = !isAdmin;
  show('manage');
}

async function openCard(id) {
  active = check(await db.from('cards').select('*').eq('id', id).single());
  s = { ...structuredClone(defaults), ...active.data };
  let restored = false;
  try {
    const draft = localStorage.getItem(draftKey());
    if (draft && draft !== JSON.stringify(s)) {
      if (confirm('You have unpublished changes saved on this device. Restore them?')) { s = { ...s, ...JSON.parse(draft) }; restored = true; }
      else localStorage.removeItem(draftKey());
    }
  } catch {}
  tab = 'Design'; previewY = 0;
  $('slugName').textContent = '/card/' + active.slug;
  setStatus(restored ? 'Unpublished changes restored' : active.published ? 'Live card is up to date' : 'Not published yet', restored);
  show('app'); setView('edit'); editor(); render();
}

function setView(v) {
  $('studio').dataset.view = v;
  document.querySelectorAll('[data-view]').forEach(b => b.tagName === 'BUTTON' && b.setAttribute('aria-pressed', String(b.dataset.view === v)));
}
document.querySelector('.viewswitch').onclick = e => { const b = e.target.closest('button'); if (b) setView(b.dataset.view); };

$('publish').onclick = run(async () => {
  if (!active) return;
  $('publish').disabled = true;
  try {
    const sent = JSON.stringify(s);
    check(await db.from('cards').update({ data: s, published: true }).eq('id', active.id).select('id').single());
    active.published = true;
    if (sent === JSON.stringify(s)) { localStorage.removeItem(draftKey()); setStatus('Live card is up to date'); }
    msg('Published. Your NFC link stays the same.');
  } finally { $('publish').disabled = uploads > 0; }
});
$('publicLink').onclick = () => { if (active) window.open('/card/' + active.slug, '_blank', 'noopener'); };
$('back').onclick = run(refresh);
$('rename').onclick = run(async () => {
  let value = await ask({ title: 'Change card link', label: 'New link name. The old link keeps working.', value: active.slug });
  if (value === null) return;
  value = value.trim().toLowerCase();
  if (!/^[a-z0-9-]{3,50}$/.test(value)) throw Error('Use 3–50 lowercase letters, numbers or hyphens');
  if (value === active.slug) return;
  check(await db.rpc('rename_card', { card_id: active.id, new_slug: value }));
  active.slug = value; $('slugName').textContent = '/card/' + value;
  msg('Link changed. The previous link still works.');
});

$('authForm').onsubmit = run(async () => {
  if (!$('resetPassword').hidden) return $('resetPassword').click();
  $('signin').disabled = true; $('signin').textContent = 'Signing in…';
  try {
    check(await db.auth.signInWithPassword({ email: $('loginEmail').value, password: $('password').value }));
    $('password').value = ''; await refresh(); msg('');
  } finally { $('signin').disabled = false; $('signin').textContent = 'Sign in'; }
});
$('manageLogout').onclick = run(async () => { check(await db.auth.signOut()); await refresh(); });
$('createForm').onsubmit = run(async () => {
  const admin = check(await db.rpc('is_admin'));
  const mine = check(await db.from('cards').select('id').eq('owner', user.id));
  if (!admin && mine.length >= 1) throw Error('Each account can have only one card. Contact the administrator if you need another.');
  const slug = $('slug').value.trim().toLowerCase();
  if (!/^[a-z0-9-]{3,50}$/.test(slug)) throw Error('Use 3–50 lowercase letters, numbers or hyphens');
  check(await db.from('cards').insert({ slug, owner: user.id, data: defaults }));
  $('slug').value = ''; await refresh(); msg('Card created. Select it to start editing.');
});
$('changePw').onclick = run(async () => {
  const p = await ask({ title: 'Change password', label: 'New password (at least 8 characters)', type: 'password' });
  if (p === null) return;
  if (p.length < 8) throw Error('Use at least 8 characters');
  check(await db.auth.updateUser({ password: p }));
  msg('Password changed.');
});
$('report').onclick = () => location.href = 'mailto:' + SUPPORT_EMAIL + '?subject=' + encodeURIComponent('Tapify - Report a Problem');
$('eye').onclick = () => {
  const p = $('password'), hidden = p.type === 'password';
  p.type = hidden ? 'text' : 'password';
  $('eye').textContent = hidden ? 'Hide' : 'Show';
  $('eye').setAttribute('aria-label', hidden ? 'Hide password' : 'Show password');
};
$('terms').onclick = () => $('termsDialog').showModal();
$('about').onclick = () => $('aboutDialog').showModal();
document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close());
$('forgot').onclick = run(async () => {
  if (!$('loginEmail').value) { $('loginEmail').focus(); throw Error('Enter your email first.'); }
  check(await db.auth.resetPasswordForEmail($('loginEmail').value, { redirectTo: location.origin + '/' }));
  msg('If that account exists, a reset link is on its way to your email.');
});
db.auth.onAuthStateChange(event => {
  if (event !== 'PASSWORD_RECOVERY') return;
  setTimeout(() => {
    show('auth');
    $('authTitle').textContent = 'Set a new password';
    for (const id of ['signin', 'forgot', 'restricted', 'loginEmail', 'emailLabel']) $(id).hidden = true;
    $('loginEmail').required = false;
    $('passwordLabel').textContent = 'New password';
    $('resetPassword').hidden = false;
  }, 100);
});
$('resetPassword').onclick = run(async () => { check(await db.auth.updateUser({ password: $('password').value })); location.href = '/'; });

/* ---------- admin ---------- */
async function adminDashboard() {
  if (!check(await db.rpc('is_admin'))) throw Error('Administrator access required');
  const rows = check(await db.from('cards').select('id,slug,owner,published,suspended'));
  const root = $('adminList');
  const list = el('div');
  const search = el('input', { type: 'search', placeholder: 'Search by link or owner ID', ariaLabel: 'Search cards' });
  search.oninput = () => [...list.children].forEach(n => n.hidden = !n.textContent.toLowerCase().includes(search.value.toLowerCase()));
  for (const r of rows) {
    const info = el('div', { className: 'info' }, el('b', { textContent: r.slug }), el('div', { className: 'hint', textContent: (r.suspended ? 'Suspended' : r.published ? 'Published' : 'Draft') + '. Owner ' + r.owner }));
    const line = el('div', { className: 'adminrow' }, info);
    if (r.published) line.append(
      el('button', { textContent: 'View', onclick: () => window.open(publicUrl(r.slug), '_blank', 'noopener') }),
      el('button', { textContent: 'Copy link', onclick: run(async () => { await navigator.clipboard.writeText(publicUrl(r.slug)); msg('Link copied.'); }) }));
    line.append(
      el('button', { textContent: 'Edit', onclick: run(() => openCard(r.id)) }),
      el('button', { textContent: r.suspended ? 'Reactivate' : 'Suspend', onclick: run(async () => { check(await db.rpc('set_suspended', { card_id: r.id, value: !r.suspended })); await adminDashboard(); }) }),
      el('button', { textContent: 'Delete', className: 'danger', onclick: run(async () => {
        if (!confirm(`Permanently delete "${r.slug}"? This cannot be undone.`)) return;
        check(await db.rpc('admin_delete_card', { card_id: r.id })); await adminDashboard();
      }) }));
    list.append(line);
  }
  const name = el('input', { placeholder: 'Template name', ariaLabel: 'Template name' });
  const file = el('input', { type: 'file', accept: '.html,text/html', ariaLabel: 'Template HTML file' });
  const upload = el('button', { textContent: 'Upload template', onclick: run(async () => {
    const f = file.files[0];
    if (!f || !name.value.trim()) throw Error('Enter a template name and choose an HTML file');
    if (f.size > 1000000) throw Error('Template must be under 1 MB');
    check(await db.storage.from('card-templates').upload('templates/' + crypto.randomUUID() + '.html', f, { contentType: 'text/html' }));
    msg('Template uploaded: ' + name.value.trim());
  }) });
  const accounts = el('div');
  root.replaceChildren(el('h2', { textContent: `Cards (${rows.length})` }), search, el('br'), list,
    el('h2', { textContent: 'Upload card template' }), el('p', { className: 'hint', textContent: 'Uploaded files are stored only. They do not appear in the template gallery yet.' }),
    el('div', { className: 'adminrow' }, name, file, upload), accounts);
  root.hidden = false;
  await showUsers(accounts);
}
async function showUsers(root) {
  root.append(el('h2', { textContent: 'Registered accounts' }));
  for (const u of check(await db.rpc('admin_users'))) {
    const email = el('input', { type: 'email', value: u.email || '', ariaLabel: 'Email' });
    const password = el('input', { type: 'password', placeholder: 'New password (optional)', ariaLabel: 'New password' });
    const toggle = el('button', { textContent: 'Show / hide', onclick: () => password.type = password.type === 'password' ? 'text' : 'password' });
    const save = el('button', { textContent: 'Update account', onclick: run(async () => {
      if (!confirm('Change the sign-in details for this account?')) return;
      const session = check(await db.auth.getSession()).session;
      const response = await fetch('/api/account', { method: 'POST', headers: { Authorization: 'Bearer ' + session.access_token, 'Content-Type': 'application/json' }, body: JSON.stringify({ id: u.id, email: email.value === u.email ? undefined : email.value, password: password.value || undefined }) });
      let result;
      try { result = await response.json(); } catch { throw Error(`Account API returned HTTP ${response.status}. Check the Vercel function logs.`); }
      if (!response.ok) throw Error(result.error || 'Update failed');
      password.value = ''; msg('Account updated.');
    }) });
    root.append(el('div', { className: 'adminrow' }, el('div', { className: 'info', textContent: u.email || u.id }), email, password, toggle, save));
  }
}
$('admin').onclick = run(adminDashboard);

refresh().catch(e => { show('auth'); msg(e.message, true); });
