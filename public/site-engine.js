/* site-engine.js v4 — قراءة من API + XSS protection */
(async function() {
  'use strict';
  const root = document.documentElement;
  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));

  let D;
  try {
    const res = await fetch('/api/content');
    D = (await res.json()).content || {};
  } catch (e) {
    console.warn('content load failed', e);
    return;
  }

  safe(() => applyDesign(D.design));
  safe(() => applyTypography(D.typography));
  safe(() => applyLayout(D.layout));
  safe(() => applyResponsive(D.responsive));
  safe(() => applyPerformance(D.performance));
  safe(() => applySEO(D.seo));
  safe(() => renderHero(D.hero, D.buttons?.buttons));
  safe(() => renderAbout(D.about));
  safe(() => renderEducation(D.education));
  safe(() => renderDevelopment(D.development));
  safe(() => renderSocial(D.social));
  safe(() => renderContact(D.contact));
  safe(() => renderCustom(D.custom?.sections));
  safe(() => applyVisibility(D.visibility));
  safe(() => applyOrder(D.order?.order));
  safe(() => trackAnalytics());
  safe(() => bindContactForm());

  function safe(fn) {
    try { fn(); } catch (e) { console.warn('site-engine:', e); }
  }

  function applyDesign(d) {
    if (!d) return;
    const map = {
      primary: '--primary', primary2: '--primary-2', accent: '--accent',
      bg: '--bg', surface: '--surface', text: '--text',
      muted: '--muted', border: '--border'
    };
    for (const [k, v] of Object.entries(map)) {
      if (d[k]) root.style.setProperty(v, d[k]);
    }
    if (d.primary && d.primary2 && d.accent) {
      root.style.setProperty('--grad',
        `linear-gradient(135deg,${d.primary} 0%,${d.primary2} 55%,${d.accent} 100%)`);
    }
  }

  function applyTypography(t) {
    if (!t) return;
    if (t.fontBody) {
      root.style.setProperty('--font-body', `'${t.fontBody}', sans-serif`);
      document.body.style.fontFamily = `'${t.fontBody}', sans-serif`;
    }
    if (t.fontHeading) root.style.setProperty('--font-heading', `'${t.fontHeading}', sans-serif`);
    ['fs_base', 'fs_h1', 'fs_h2', 'fs_h3'].forEach(k => {
      if (t[k]) root.style.setProperty('--' + k.replace('_', '-'), t[k] + 'px');
    });
    if (t.lh) root.style.setProperty('--line-height', t.lh);
    if (t.fw) root.style.setProperty('--fw-heading', t.fw);
  }

  function applyLayout(l) {
    if (!l) return;
    if (l.container) root.style.setProperty('--container', l.container + 'px');
    if (l.radius) root.style.setProperty('--radius', l.radius + 'px');
    if (l.section_pad) root.style.setProperty('--section-pad', l.section_pad + 'px');
    if (l.nav_h) root.style.setProperty('--nav-h', l.nav_h + 'px');
  }

  function applyResponsive(r) {
    if (!r) return;
    const style = document.createElement('style');
    style.textContent = `
      @media (max-width: 767px) {
        .container { padding-inline: ${r.mobile_padding || 16}px; }
        body { font-size: calc(var(--fs-base, 16px) * ${r.mobile_fs_scale || 1}); }
      }
      @media (max-width: 1023px) {
        body { font-size: calc(var(--fs-base, 16px) * ${r.tablet_fs_scale || 1}); }
      }
      .dev-grid, .about-grid, .social-grid { gap: ${r.grid_gap || 18}px !important; }
    `;
    document.head.appendChild(style);
  }

  function applyPerformance(p) {
    if (!p) return;
    if (p.lazy_images) {
      $$('img').forEach(img => {
        if (!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy');
      });
    }
  }

  function applySEO(s) {
    if (!s) return;
    if (s.title) document.title = s.title;
    const setMeta = (name, content) => {
      if (!content) return;
      let m = document.querySelector(`meta[name="${name}"]`);
      if (!m) { m = document.createElement('meta'); m.name = name; document.head.appendChild(m); }
      m.content = content;
    };
    setMeta('description', s.description);
    setMeta('keywords', s.keywords);
  }

  function renderHero(h, btnCfg) {
    if (!h) return;
    const badge = $('.hero-badge');
    if (badge && h.badge) badge.innerHTML = '<span class="pulse"></span>' + esc(h.badge);
    const h1 = $('.hero h1');
    if (h1 && h.name) {
      h1.innerHTML = esc(h.greeting || 'مرحباً، أنا') +
        ' <span class="grad">' + esc(h.name) + '</span>';
    }
    const role = $('.hero .role');
    if (role && h.role) {
      role.innerHTML = esc(h.role).replace(/هندسة برمجيات/, '<b>هندسة برمجيات</b>');
    }
    const lead = $('.hero p.lead');
    if (lead && h.bio) lead.textContent = h.bio;
    const avatar = $('.avatar img');
    if (avatar && h.image) {
      avatar.src = h.image;
      avatar.onerror = function() { this.style.display = 'none'; };
    }
    const chips = $$('.chip');
    [1, 2, 3].forEach((n, i) => {
      const chip = chips[i]; if (!chip) return;
      const inner = chip.querySelector('div'); if (!inner) return;
      const t = h['chip' + n + '_t'], s = h['chip' + n + '_s'];
      if (t) inner.innerHTML = esc(t) + '<small>' + esc(s || '') + '</small>';
    });
    const cta = $('.hero-cta');
    if (cta && Array.isArray(btnCfg)) {
      cta.innerHTML = btnCfg.filter(b => b.show !== false).map(b =>
        `<a href="${esc(b.link || '#')}" class="btn btn-${b.style === 'ghost' ? 'ghost' : 'primary'}">${esc(b.text || '')}</a>`
      ).join('');
    }
  }

  function renderAbout(a) {
    if (!a) return;
    const h2 = $('#about .section-head h2');
    if (h2 && a.title) h2.innerHTML = esc(a.title) + ' <em>' + esc(a.title_accent || '') + '</em>';
    let p = $('#about .section-head p');
    if (a.desc && !p) {
      p = document.createElement('p');
      $('#about .section-head').appendChild(p);
    }
    if (p && a.desc) p.textContent = a.desc;
    const grid = $('#about .about-grid');
    if (grid && Array.isArray(a.cards)) {
      grid.innerHTML = a.cards.filter(c => c.show !== false).map(c => `
        <div class="info-card reveal in">
          <div class="info-icon">${esc(c.icon || '⭐')}</div>
          <h4>${esc(c.label || '')}</h4>
          <p>${esc(c.value || '')}</p>
        </div>
      `).join('');
    }
  }

  function renderEducation(e) {
    if (!e) return;
    const h2 = $('#education .section-head h2');
    if (h2 && e.title) h2.innerHTML = esc(e.title) + ' <em>' + esc(e.title_accent || '') + '</em>';
    const p = $('#education .section-head p');
    if (p && e.desc) p.textContent = e.desc;
    const tl = $('#education .timeline');
    if (tl && Array.isArray(e.items)) {
      tl.innerHTML = e.items.filter(it => it.show !== false).map(it => {
        const clickAttr = it.modalKey
          ? `onclick="window.openModal && window.openModal('${esc(it.modalKey)}')" style="cursor:pointer"`
          : '';
        return `
          <div class="tl-item reveal in">
            <div class="tl-dot">${esc(it.icon || '🎓')}</div>
            <div class="tl-card" ${clickAttr}>
              <div class="tl-body">
                <span class="yr">${esc(it.year || '')}</span>
                <h3>${esc(it.title || '')}</h3>
                <div class="place">📍 ${esc(it.place || '')}</div>
                <p>${esc(it.desc || '')}</p>
              </div>
            </div>
          </div>`;
      }).join('');
    }
  }

  function renderDevelopment(d) {
    if (!d) return;
    const h2 = $('#development .section-head h2');
    if (h2 && d.title) h2.innerHTML = esc(d.title) + ' <em>' + esc(d.title_accent || '') + '</em>';
    const grid = $('#development .dev-panel.active .dev-grid');
    if (grid && Array.isArray(d.cards)) {
      grid.innerHTML = d.cards.filter(c => c.show !== false).map(c => {
        const hasLink = c.link && c.link !== '#';
        const clickAttr = c.modalKey
          ? `onclick="window.openModal && window.openModal('${esc(c.modalKey)}')" style="cursor:pointer"`
          : '';
        return `<div class="dev-card" ${clickAttr}>
          <div class="dev-card-icon">${esc(c.icon || '⭐')}</div>
          <h4>${esc(c.title || '')}</h4>
          <p>${esc(c.desc || '')}</p>
          ${hasLink ? `<a href="${esc(c.link)}" class="dev-card-link">${esc(c.linkText || 'فتح')} ←</a>` : `<span class="dev-card-link">${esc(c.linkText || 'قريباً')}</span>`}
        </div>`;
      }).join('');
    }
  }

  function renderSocial(s) {
    if (!s || !Array.isArray(s.items)) return;
    const grid = $('#social .social-grid');
    if (!grid) return;
    grid.innerHTML = s.items.filter(it => it.show !== false).map(it => `
      <a class="soc-card ${esc(it.key)}" href="${esc(it.url)}" target="_blank" rel="noopener">
        <div class="soc-ico">${esc((it.key || '•').charAt(0))}</div>
        <div class="soc-txt">
          <h3>${esc(it.name || '')}</h3>
          <span>${esc(it.handle || '')}</span>
        </div>
      </a>
    `).join('');
  }

  function renderContact(c) {
    if (!c) return;
    const items = $$('#contact .ci-item');
    if (items[0]) {
      const b = items[0].querySelector('b');
      if (b && c.email) b.textContent = c.email;
    }
    if (items[1]) {
      const b = items[1].querySelector('b');
      if (b && c.whatsapp) b.textContent = c.whatsapp;
    }
    if (items[2]) {
      const b = items[2].querySelector('b');
      if (b && c.location) b.textContent = c.location;
    }
  }

  function renderCustom(sections) {
    if (!Array.isArray(sections) || !sections.length) return;
    const anchor = $('#social') || $('#contact');
    if (!anchor || !anchor.parentNode) return;
    sections.forEach((sec, si) => {
      if (!sec.title || sec.show === false) return;
      const el = document.createElement('section');
      el.id = 'custom-' + si;
      el.innerHTML = `
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">قسم مخصص</span>
            <h2>${esc(sec.icon || '⭐')} ${esc(sec.title)}</h2>
            <p>${esc(sec.desc || '')}</p>
          </div>
          <div class="dev-grid">
            ${(sec.cards || []).map(c => {
              const hasLink = c.link && c.link !== '#';
              return `<div class="dev-card">
                <div class="dev-card-icon">${esc(c.icon || '⭐')}</div>
                <h4>${esc(c.title || '')}</h4>
                <p>${esc(c.desc || '')}</p>
                ${hasLink ? `<a href="${esc(c.link)}" class="dev-card-link">${esc(c.linkText || 'عرض')} ←</a>` : `<span class="dev-card-link">${esc(c.linkText || 'قريباً')}</span>`}
              </div>`;
            }).join('')}
          </div>
        </div>
      `;
      anchor.parentNode.insertBefore(el, anchor.nextSibling);
    });
  }

  function applyVisibility(v) {
    if (!v) return;
    Object.keys(v).forEach(k => {
      const sec = document.getElementById(k);
      if (sec) sec.style.display = v[k] === false ? 'none' : '';
    });
  }

  function applyOrder(order) {
    if (!Array.isArray(order) || !order.length) return;
    const main = document.querySelector('main');
    if (!main) return;
    order.forEach(k => {
      const sec = document.getElementById(k);
      if (sec) main.appendChild(sec);
    });
    $$('section[id^="custom-"]').forEach(s => main.appendChild(s));
  }

  function trackAnalytics() {
    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        event: 'pageview',
        path: location.pathname,
        referrer: document.referrer || null
      })
    }).catch(() => {});
  }

  function bindContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('name')?.value.trim();
      const email = document.getElementById('email')?.value.trim();
      const msg = document.getElementById('msg')?.value.trim();
      if (!name || !email || !msg) return alert('الرجاء تعبئة الحقول');
      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ name, email, body: msg })
        });
        const data = await res.json();
        if (res.ok) {
          alert('✅ ' + (data.message || 'تم الإرسال'));
          form.reset();
        } else {
          alert('❌ ' + (data.message || 'فشل الإرسال'));
        }
      } catch (err) {
        alert('❌ فشل الاتصال');
      }
    });
  }
})();
