/* ============================================================
   almotassem-site — Worker v5 (ImageKit بدل R2)
============================================================ */

const DEFAULT_CONTENT = {
  hero: {
    badge: 'متاح للتعاون والمشاريع البرمجية',
    greeting: 'مرحباً، أنا',
    name: 'المعتصم بالله الرميلي',
    role: 'طالب هندسة برمجيات — كلية تقنية المعلومات، جامعة المرقب',
    bio: 'شغوف بعالم البرمجة وتطوير الويب، أسعى دائماً لتطوير مهاراتي وبناء حلول تقنية عملية وأنيقة.',
    image: '',
    chip1_t: 'هندسة البرمجيات', chip1_s: 'جامعة المرقب',
    chip2_t: 'ليبيا', chip2_s: 'مدينة الخمس',
    chip3_t: 'B+', chip3_s: 'فصيلة الدم'
  },
  buttons: {
    buttons: [
      { text: 'تواصل معي', link: '#contact', style: 'primary', show: true },
      { text: 'تعرّف عليّ أكثر', link: '#about', style: 'ghost', show: true }
    ]
  },
  about: {
    title: 'معلوماتي', title_accent: 'الشخصية', desc: 'لمحة سريعة عن هويتي.',
    cards: [
      { icon: '👤', label: 'الاسم الكامل', value: 'المعتصم بالله محمد عبد السلام الرميلي', show: true },
      { icon: '📅', label: 'تاريخ الميلاد', value: '30 أكتوبر 2002', show: true },
      { icon: '📍', label: 'مكان الميلاد', value: 'مدينة الخمس — ليبيا', show: true },
      { icon: '🏠', label: 'الأصل', value: 'قصر الأخيار — العلوص', show: true },
      { icon: '🇱🇾', label: 'الجنسية', value: 'ليبي', show: true },
      { icon: '♂️', label: 'الجنس', value: 'ذكر', show: true },
      { icon: '🕌', label: 'الديانة', value: 'الإسلام', show: true },
      { icon: '💍', label: 'الحالة الاجتماعية', value: 'أعزب', show: true },
      { icon: '🩸', label: 'فصيلة الدم', value: 'B+', show: true }
    ]
  },
  education: {
    title: 'رحلتي', title_accent: 'الدراسية', desc: 'اضغط على أي مرحلة لعرض التفاصيل.',
    items: [
      { icon: '🎓', year: 'حالياً', title: 'جامعة المرقب — كلية تقنية المعلومات', place: 'الخمس — ليبيا', desc: 'التخصص: هندسة البرمجيات', modalKey: 'university', show: true },
      { icon: '🏫', year: '2021 — التخرج', title: 'مدرسة العلوص الثانوية', place: 'العلوص — قصر الأخيار', desc: 'إتمام المرحلة الثانوية سنة 2021.', modalKey: 'highschool', show: true },
      { icon: '📚', year: 'المرحلة الابتدائية', title: 'مدرسة شهداء الواجب', place: 'اينوت', desc: 'التحصيل الدراسي للمرحلة الابتدائية.', modalKey: 'primary', show: true }
    ]
  },
  development: {
    title: 'مشاريعي و', title_accent: 'تطويراتي', desc: 'مجموعة من المشاريع والأدوات.',
    cards: [
      { icon: '🇱🇾', title: 'دليل الخدمات الليبية', desc: 'دليل شامل يجمع الروابط الرسمية للجهات الحكومية.', link: '#', linkText: 'قريباً', modalKey: 'libya', show: true }
    ]
  },
  social: {
    items: [
      { key: 'fb', name: 'فيسبوك', handle: 'facebook.com/AlRumaili', url: 'https://www.facebook.com/AlRumaili', show: true },
      { key: 'wa', name: 'واتساب', handle: '+218 93 015 1086', url: 'https://wa.me/218930151086', show: true },
      { key: 'tg', name: 'تيليجرام', handle: 't.me/MUOTASIM_02', url: 'https://t.me/MUOTASIM_02', show: true },
      { key: 'ig', name: 'انستغرام', handle: '@__almotassem_billah__', url: 'https://www.instagram.com/__almotassem_billah__', show: true },
      { key: 'li', name: 'لينكد إن', handle: 'Almo Tassem Billah', url: 'https://www.linkedin.com/in/almo-tassem-billah-676270324', show: true },
      { key: 'em', name: 'البريد', handle: 'almotassem.billah67@gmail.com', url: 'mailto:almotassem.billah67@gmail.com', show: true },
      { key: 'vb', name: 'فايبر', handle: '+218 93 015 1086', url: 'viber://chat?number=%2B218930151086', show: true }
    ]
  },
  contact: {
    email: 'almotassem.billah67@gmail.com',
    phone: '0930151086',
    whatsapp: '+218930151086',
    location: 'الخمس — ليبيا'
  },
  design: {
    primary: '#0ea5a5', primary2: '#4f7cf7', accent: '#7c5cff',
    bg: '#f4f7fb', surface: '#ffffff', text: '#16233a',
    muted: '#5f7089', border: '#e2e8f0'
  },
  typography: {
    fontBody: 'Cairo', fontHeading: 'Cairo',
    fs_base: 16, fs_h1: 56, fs_h2: 40, fs_h3: 18,
    lh: 1.85, fw: 800
  },
  layout: { container: 1160, radius: 22, section_pad: 96, nav_h: 72, shadow: 30 },
  responsive: { mobile_fs_scale: 0.9, tablet_fs_scale: 0.95, mobile_padding: 16, grid_gap: 18 },
  visibility: { home: true, about: true, education: true, development: true, social: true, contact: true },
  order: { order: ['home', 'about', 'education', 'development', 'social', 'contact'] },
  custom: { sections: [] },
  seo: {
    title: 'المعتصم بالله الرميلي | موقع شخصي',
    description: 'الموقع الشخصي للمعتصم بالله الرميلي — طالب هندسة برمجيات',
    keywords: 'المعتصم بالله, الرميلي, هندسة برمجيات, جامعة المرقب',
    og_image: '', canonical: '', site_url: ''
  },
  performance: { lazy_images: 1, lazy_videos: 1, cache_ttl: 86400, preload_images: 1 }
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      try {
        return await handleAPI(request, env, url);
      } catch (e) {
        console.error('API error:', e);
        return json({ error: 'server_error', message: e.message }, 500);
      }
    }
    return env.ASSETS.fetch(request);
  }
};

const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', ...headers }
  });

const getCookie = (req, name) => {
  const c = req.headers.get('cookie') || '';
  for (const p of c.split(';')) {
    const [k, ...v] = p.trim().split('=');
    if (k === name) return v.join('=');
  }
  return null;
};

const setCookie = (token, maxAge) =>
  `session=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${maxAge}`;
const clearCookie = () => 'session=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0';

const toHex = (b) => Array.from(b).map(x => x.toString(16).padStart(2, '0')).join('');
const fromHex = (h) => {
  const a = new Uint8Array(h.length / 2);
  for (let i = 0; i < h.length; i += 2) a[i / 2] = parseInt(h.substr(i, 2), 16);
  return a;
};

async function hashPassword(password, saltHex) {
  const enc = new TextEncoder();
  const salt = saltHex ? fromHex(saltHex) : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey(
    'raw', enc.encode(password), { name: 'PBKDF2' }, false, ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' }, key, 256
  );
  return { hash: toHex(new Uint8Array(bits)), salt: toHex(salt) };
}

async function verifyPassword(password, hashHex, saltHex) {
  const { hash } = await hashPassword(password, saltHex);
  if (hash.length !== hashHex.length) return false;
  let d = 0;
  for (let i = 0; i < hash.length; i++) d |= hash.charCodeAt(i) ^ hashHex.charCodeAt(i);
  return d === 0;
}

async function createSession(env, userId, req) {
  const token = toHex(crypto.getRandomValues(new Uint8Array(32)));
  const ttl = parseInt(env.SESSION_TTL_HOURS || '168', 10);
  const exp = Math.floor(Date.now() / 1000) + ttl * 3600;
  await env.DB.prepare(
    `INSERT INTO sessions (token, user_id, expires_at, ip, user_agent) VALUES (?, ?, ?, ?, ?)`
  ).bind(
    token, userId, exp,
    req.headers.get('cf-connecting-ip') || '',
    req.headers.get('user-agent') || ''
  ).run();
  return { token, ttl };
}

async function getSession(req, env) {
  const token = getCookie(req, 'session');
  if (!token) return null;
  return await env.DB.prepare(
    `SELECT s.*, u.email, u.role, u.active
     FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token = ? AND s.expires_at > unixepoch() AND u.active = 1`
  ).bind(token).first();
}

async function requireAuth(req, env) {
  const s = await getSession(req, env);
  if (!s) throw new Error('unauthorized');
  return s;
}

async function logAudit(env, userId, action, entity, entityId, details, req) {
  try {
    await env.DB.prepare(
      `INSERT INTO audit_log (user_id, action, entity, entity_id, details, ip)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).bind(
      userId, action, entity, entityId, details || null,
      req?.headers?.get('cf-connecting-ip') || ''
    ).run();
  } catch (e) {}
}

async function seedContent(env, userId) {
  const stmts = [];
  for (const [section, data] of Object.entries(DEFAULT_CONTENT)) {
    stmts.push(
      env.DB.prepare(
        `INSERT OR IGNORE INTO content (section, data, updated_by) VALUES (?, ?, ?)`
      ).bind(section, JSON.stringify(data), userId)
    );
  }
  await env.DB.batch(stmts);
}

/* ============ ImageKit ============ */
async function uploadToImageKit(env, file, filename) {
  const privateKey = env.IMAGEKIT_PRIVATE_KEY;
  if (!privateKey) {
    throw new Error('IMAGEKIT_PRIVATE_KEY غير مضبوط');
  }

  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
  }
  const base64 = btoa(binary);

  const formData = new FormData();
  formData.append('file', base64);
  formData.append('fileName', filename || 'file');

  const res = await fetch('https://upload.imagekit.io/api/v1/files/upload', {
    method: 'POST',
    headers: { 'Authorization': 'Basic ' + btoa(privateKey + ':') },
    body: formData
  });

  const text = await res.text();
  if (!res.ok) {
    throw new Error('ImageKit upload failed (' + res.status + '): ' + text);
  }

  const data = JSON.parse(text);
  if (!data.url || !data.fileId) {
    throw new Error('ImageKit: استجابة غير متوقعة');
  }
  return data;
}

async function deleteFromImageKit(env, fileId) {
  const privateKey = env.IMAGEKIT_PRIVATE_KEY;
  if (!privateKey || !fileId) return false;
  try {
    const res = await fetch(
      'https://api.imagekit.io/v1/files/' + encodeURIComponent(fileId),
      {
        method: 'DELETE',
        headers: { 'Authorization': 'Basic ' + btoa(privateKey + ':') }
      }
    );
    return res.ok;
  } catch (e) {
    return false;
  }
}

/* ============ Router ============ */
async function handleAPI(request, env, url) {
  const path = url.pathname.replace(/^\/api/, '');
  const method = request.method;

  if (path === '/health') {
    return json({ ok: true, ts: Date.now(), imagekit: !!env.IMAGEKIT_PRIVATE_KEY });
  }

  if (path === '/auth/status' && method === 'GET') {
    const c = await env.DB.prepare('SELECT COUNT(*) as c FROM users').first();
    const s = await getSession(request, env);
    return json({
      ok: true,
      needs_setup: c.c === 0,
      authenticated: !!s,
      user: s ? { id: s.user_id, email: s.email, role: s.role } : null
    });
  }

  if (path === '/auth/setup' && method === 'POST') {
    const c = await env.DB.prepare('SELECT COUNT(*) as c FROM users').first();
    if (c.c > 0) return json({ error: 'already_setup', message: 'تم الإعداد مسبقاً' }, 400);
    const { email, password } = await request.json();
    if (!email || !password || password.length < 8)
      return json({ error: 'invalid', message: 'البريد مطلوب وكلمة المرور 8 أحرف على الأقل' }, 400);
    const { hash, salt } = await hashPassword(password);
    const r = await env.DB.prepare(
      `INSERT INTO users (email, password_hash, password_salt, role) VALUES (?, ?, ?, 'admin')`
    ).bind(email, hash, salt).run();
    const userId = r.meta.last_row_id;
    await seedContent(env, userId);
    await logAudit(env, userId, 'setup', 'system', null, email, request);
    return json({ ok: true, message: 'تم إنشاء المدير والمحتوى الافتراضي' });
  }

  if (path === '/auth/login' && method === 'POST') {
    const { email, password } = await request.json();
    const user = await env.DB.prepare(
      'SELECT * FROM users WHERE email = ? AND active = 1'
    ).bind(email).first();
    if (!user) return json({ error: 'invalid_credentials' }, 401);
    const ok = await verifyPassword(password, user.password_hash, user.password_salt);
    if (!ok) return json({ error: 'invalid_credentials' }, 401);
    const { token, ttl } = await createSession(env, user.id, request);
    await env.DB.prepare('UPDATE users SET last_login = unixepoch() WHERE id = ?')
      .bind(user.id).run();
    await logAudit(env, user.id, 'login', 'user', String(user.id), null, request);
    return json(
      { ok: true, user: { id: user.id, email: user.email, role: user.role } },
      200,
      { 'set-cookie': setCookie(token, ttl * 3600) }
    );
  }

  if (path === '/auth/logout' && method === 'POST') {
    const t = getCookie(request, 'session');
    if (t) await env.DB.prepare('DELETE FROM sessions WHERE token = ?').bind(t).run();
    return json({ ok: true }, 200, { 'set-cookie': clearCookie() });
  }

  if (path === '/auth/me' && method === 'GET') {
    const s = await getSession(request, env);
    return json({
      authenticated: !!s,
      user: s ? { id: s.user_id, email: s.email, role: s.role } : null
    });
  }

  if (path === '/content' && method === 'GET') {
    const rows = await env.DB.prepare('SELECT section, data FROM content').all();
    const result = {};
    for (const r of rows.results) {
      try { result[r.section] = JSON.parse(r.data); } catch (e) {}
    }
    for (const [k, v] of Object.entries(DEFAULT_CONTENT)) {
      if (!result[k]) result[k] = v;
    }
    return json({ ok: true, content: result });
  }

  if (path.startsWith('/content/') && method === 'GET') {
    const section = path.split('/')[2];
    const r = await env.DB.prepare('SELECT data FROM content WHERE section = ?')
      .bind(section).first();
    const fallback = DEFAULT_CONTENT[section] || null;
    return json({ ok: true, content: r ? JSON.parse(r.data) : fallback });
  }

  if (path.startsWith('/media/') && method === 'GET') {
    const id = path.split('/')[2];
    const row = await env.DB.prepare('SELECT external_url FROM media WHERE id = ?')
      .bind(id).first();
    if (!row || !row.external_url) return json({ error: 'not_found' }, 404);
    return new Response(null, {
      status: 302,
      headers: { 'Location': row.external_url, 'Cache-Control': 'public, max-age=86400' }
    });
  }

  if (path === '/contact' && method === 'POST') {
    const { name, email, subject, body } = await request.json();
    if (!name || !email || !body)
      return json({ error: 'invalid', message: 'الحقول مطلوبة' }, 400);
    await env.DB.prepare(
      `INSERT INTO messages (name, email, subject, body, ip) VALUES (?, ?, ?, ?, ?)`
    ).bind(name, email, subject || '', body, request.headers.get('cf-connecting-ip') || '').run();
    return json({ ok: true, message: 'تم إرسال الرسالة' });
  }

  if (path === '/analytics/track' && method === 'POST') {
    const { event, path: p, target, referrer } = await request.json();
    const cf = request.cf || {};
    await env.DB.prepare(
      `INSERT INTO analytics (event, path, target, referrer, country, device) VALUES (?, ?, ?, ?, ?, ?)`
    ).bind(
      event || 'pageview', p || '/', target || null, referrer || null,
      cf.country || null,
      /Mobi|Android/i.test(request.headers.get('user-agent') || '') ? 'mobile' : 'desktop'
    ).run();
    return json({ ok: true });
  }

  let session;
  try { session = await requireAuth(request, env); }
  catch (e) { return json({ error: 'unauthorized' }, 401); }

  if (path.startsWith('/content/') && method === 'PUT') {
    const section = path.split('/')[2];
    const data = await request.json();
    await env.DB.prepare(
      `INSERT INTO content (section, data, updated_at, updated_by)
       VALUES (?, ?, unixepoch(), ?)
       ON CONFLICT(section) DO UPDATE SET
         data = excluded.data, updated_at = unixepoch(), updated_by = excluded.updated_by`
    ).bind(section, JSON.stringify(data), session.user_id).run();
    await logAudit(env, session.user_id, 'update', 'content', section, null, request);
    return json({ ok: true });
  }

  if (path === '/media' && method === 'GET') {
    const rows = await env.DB.prepare(
      'SELECT * FROM media ORDER BY created_at DESC LIMIT 300'
    ).all();
    return json({ ok: true, media: rows.results });
  }

  if (path === '/media/upload' && method === 'POST') {
    const fd = await request.formData();
    const file = fd.get('file');
    if (!file) return json({ error: 'no_file' }, 400);

    const maxMB = parseInt(env.MAX_UPLOAD_MB || '50', 10);
    if (file.size > maxMB * 1024 * 1024)
      return json({ error: 'too_large', message: `الحد الأقصى ${maxMB}MB` }, 400);

    const isVideo = file.type.startsWith('video/');
    const isImage = file.type.startsWith('image/');
    const kind = isVideo ? 'video' : isImage ? 'image' : 'file';

    let ikResult;
    try {
      ikResult = await uploadToImageKit(env, file, file.name);
    } catch (e) {
      console.error('ImageKit upload error:', e);
      return json({
        error: 'upload_failed',
        message: 'فشل الرفع: ' + e.message
      }, 500);
    }

    const id = crypto.randomUUID();
    await env.DB.prepare(
      `INSERT INTO media (id, filename, original_name, mime, kind, size, file_id, external_url, uploaded_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      id, ikResult.name || file.name, file.name, file.type, kind,
      file.size, ikResult.fileId, ikResult.url, session.user_id
    ).run();

    await logAudit(env, session.user_id, 'upload', 'media', id, file.name, request);
    return json({
      ok: true, id, url: `/api/media/${id}`,
      external_url: ikResult.url, kind, size: file.size
    });
  }

  if (path.startsWith('/media/') && method === 'DELETE') {
    const id = path.split('/')[2];
    const row = await env.DB.prepare('SELECT file_id FROM media WHERE id = ?')
      .bind(id).first();
    if (row) {
      if (row.file_id) await deleteFromImageKit(env, row.file_id);
      await env.DB.prepare('DELETE FROM media WHERE id = ?').bind(id).run();
      await logAudit(env, session.user_id, 'delete', 'media', id, null, request);
    }
    return json({ ok: true });
  }

  if (path.startsWith('/media/') && method === 'PUT') {
    const id = path.split('/')[2];
    const { alt, title } = await request.json();
    await env.DB.prepare('UPDATE media SET alt = ?, title = ? WHERE id = ?')
      .bind(alt || null, title || null, id).run();
    return json({ ok: true });
  }

  if (path === '/users' && method === 'GET' && session.role === 'admin') {
    const r = await env.DB.prepare(
      'SELECT id, email, role, active, created_at, last_login FROM users'
    ).all();
    return json({ ok: true, users: r.results });
  }

  if (path === '/users' && method === 'POST' && session.role === 'admin') {
    const { email, password, role } = await request.json();
    if (!email || !password || password.length < 8)
      return json({ error: 'invalid', message: 'البريد + كلمة مرور 8+' }, 400);
    const { hash, salt } = await hashPassword(password);
    try {
      const r = await env.DB.prepare(
        `INSERT INTO users (email, password_hash, password_salt, role) VALUES (?, ?, ?, ?)`
      ).bind(email, hash, salt, role || 'editor').run();
      await logAudit(env, session.user_id, 'create_user', 'user', email, null, request);
      return json({ ok: true, id: r.meta.last_row_id });
    } catch (e) {
      return json({ error: 'duplicate', message: 'البريد موجود' }, 400);
    }
  }

  if (path.startsWith('/users/') && method === 'DELETE' && session.role === 'admin') {
    const id = parseInt(path.split('/')[2], 10);
    if (id === session.user_id) return json({ error: 'cannot_delete_self' }, 400);
    await env.DB.prepare('UPDATE users SET active = 0 WHERE id = ?').bind(id).run();
    await logAudit(env, session.user_id, 'disable_user', 'user', String(id), null, request);
    return json({ ok: true });
  }

  if (path === '/backups' && method === 'GET') {
    const r = await env.DB.prepare(
      'SELECT id, filename, size, note, created_at, created_by FROM backups ORDER BY created_at DESC LIMIT 50'
    ).all();
    return json({ ok: true, backups: r.results });
  }

  if (path === '/backups' && method === 'POST') {
    const { note } = await request.json().catch(() => ({}));
    const snapshot = {};
    const content = await env.DB.prepare('SELECT section, data FROM content').all();
    for (const row of content.results) {
      try { snapshot[row.section] = JSON.parse(row.data); } catch (e) {}
    }
    const id = crypto.randomUUID();
    const ts = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `backup-${ts}.json`;
    const dataStr = JSON.stringify({ snapshot, meta: { created_at: Date.now(), note } }, null, 2);
    const bytes = new TextEncoder().encode(dataStr).length;

    await env.DB.prepare(
      `INSERT INTO backups (id, filename, size, note, data, created_by) VALUES (?, ?, ?, ?, ?, ?)`
    ).bind(id, filename, bytes, note || null, dataStr, session.user_id).run();

    await logAudit(env, session.user_id, 'backup_create', 'backup', id, null, request);
    return json({ ok: true, id, filename, size: bytes });
  }

  if (path.startsWith('/backups/') && method === 'GET' && path.endsWith('/download')) {
    const id = path.split('/')[2];
    const row = await env.DB.prepare('SELECT filename, data FROM backups WHERE id = ?')
      .bind(id).first();
    if (!row) return json({ error: 'not_found' }, 404);
    return new Response(row.data || '{}', {
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'content-disposition': `attachment; filename="${row.filename}"`
      }
    });
  }

  if (path.startsWith('/backups/') && method === 'POST') {
    const id = path.split('/')[2];
    const row = await env.DB.prepare('SELECT data FROM backups WHERE id = ?')
      .bind(id).first();
    if (!row || !row.data) return json({ error: 'not_found' }, 404);
    const parsed = JSON.parse(row.data);
    const snapshot = parsed.snapshot || parsed;
    const stmts = [];
    for (const [section, data] of Object.entries(snapshot)) {
      stmts.push(
        env.DB.prepare(
          `INSERT INTO content (section, data, updated_at, updated_by)
           VALUES (?, ?, unixepoch(), ?)
           ON CONFLICT(section) DO UPDATE SET data = excluded.data, updated_at = unixepoch()`
        ).bind(section, JSON.stringify(data), session.user_id)
      );
    }
    if (stmts.length) await env.DB.batch(stmts);
    await logAudit(env, session.user_id, 'backup_restore', 'backup', id, null, request);
    return json({ ok: true, restored: Object.keys(snapshot).length });
  }

  if (path === '/audit' && method === 'GET') {
    const limit = Math.min(parseInt(url.searchParams.get('limit') || '100', 10), 300);
    const r = await env.DB.prepare(
      `SELECT a.*, u.email FROM audit_log a LEFT JOIN users u ON u.id = a.user_id
       ORDER BY a.created_at DESC LIMIT ?`
    ).bind(limit).all();
    return json({ ok: true, log: r.results });
  }

  if (path === '/analytics/stats' && method === 'GET') {
    const days = parseInt(url.searchParams.get('days') || '7', 10);
    const since = Math.floor(Date.now() / 1000) - days * 86400;
    const total = await env.DB.prepare(
      "SELECT COUNT(*) as c FROM analytics WHERE ts > ? AND event = 'pageview'"
    ).bind(since).first();
    const top = await env.DB.prepare(
      `SELECT path, COUNT(*) as c FROM analytics WHERE ts > ? AND event = 'pageview'
       GROUP BY path ORDER BY c DESC LIMIT 10`
    ).bind(since).all();
    const daily = await env.DB.prepare(
      `SELECT date(ts, 'unixepoch') as day, COUNT(*) as c FROM analytics
       WHERE ts > ? AND event = 'pageview' GROUP BY day ORDER BY day`
    ).bind(since).all();
    return json({ ok: true, total: total.c, top: top.results, daily: daily.results });
  }

  if (path === '/messages' && method === 'GET') {
    const r = await env.DB.prepare(
      'SELECT * FROM messages ORDER BY created_at DESC LIMIT 100'
    ).all();
    return json({ ok: true, messages: r.results });
  }

  if (path.startsWith('/messages/') && method === 'PUT') {
    const id = parseInt(path.split('/')[2], 10);
    const { status } = await request.json();
    await env.DB.prepare('UPDATE messages SET status = ? WHERE id = ?')
      .bind(status || 'read', id).run();
    return json({ ok: true });
  }

  return json({ error: 'not_found', path }, 404);
}
