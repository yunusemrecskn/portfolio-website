import './style.css';
import { initScene } from './scene.js';
import { renderNav, renderFooter } from './layout.js';
import {
  profile, stats, education, experience, achievements, certificates,
  skillGroups, techCloud, projects, projectCats,
} from './data.js';

const page = document.body.dataset.page;
const app = document.getElementById('app');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const chips = (arr, cls = '') => `<div class="chips ${cls}">${arr.map((t) => `<span>${esc(t)}</span>`).join('')}</div>`;

/* ---------- Proje kapak görselleri (CSS/görsel) ---------- */
function cover(p) {
  const c = p.cover;
  if (c === 'cover-engine')
    return `<div class="cover cover-engine"><img class="bg" src="/img/engine/level_bg.png" alt="" loading="lazy"><img class="logo" src="/img/engine/title.png" alt="Mini Platformer" loading="lazy"><span class="badge mono">C++ · ECS · OpenGL</span></div>`;
  if (c === 'cover-procx')
    return `<div class="cover cover-procx"><img class="shot" src="/img/procx/procx-1.png" alt="PROCX terminal ekran görüntüsü" loading="lazy"></div>`;
  if (c === 'cover-space')
    return `<div class="cover cover-space"><img class="bg" src="/img/space/dnm4.jpg" alt="" loading="lazy">
      <img class="s ship" src="/img/space/spaceship.png" alt="" loading="lazy">
      <img class="s a1" src="/img/space/alien1.png" alt="" loading="lazy"><img class="s a2" src="/img/space/alien2.png" alt="" loading="lazy">
      <img class="s a3" src="/img/space/alien3.png" alt="" loading="lazy"><img class="s a4" src="/img/space/alien4.png" alt="" loading="lazy">
      <img class="s bul" src="/img/space/bullet.png" alt="" loading="lazy"></div>`;
  if (c === 'cover-cache') {
    let cells = '';
    for (let i = 0; i < 96; i++) cells += `<i class="${Math.random() < 0.68 ? 'hit' : 'miss'}" style="animation-delay:${(i % 12) * 0.12 + Math.floor(i / 12) * 0.06}s"></i>`;
    return `<div class="cover cover-cache"><div class="cells">${cells}</div><span class="badge mono">L1 · L2 · RAM</span></div>`;
  }
  if (c === 'cover-pes')
    return `<div class="cover cover-pes"><img class="shot" src="/img/pestoptan/katalog.jpg" alt="Pes Toptan ürün kataloğu ekran görüntüsü" loading="lazy"><span class="badge mono live">● canlıda · pestoptan.com.tr</span></div>`;
  if (c === 'cover-cpu')
    return `<div class="cover cover-cpu mono"><div class="rom">0000 0600 0804 2100<br>1A25 3A84 06C1 0001<br>1281 3812 2B0A</div><div class="dp"><b>PC</b><b>ROM</b><b>REG</b><b>ALU</b><b>RAM</b></div><span class="badge mono">tek çevrimli · Logisim</span></div>`;
  if (c === 'cover-chess') return `<div class="cover cover-chess"><div class="board"></div><span class="piece">♞</span><span class="piece p2">♛</span></div>`;
  if (c === 'cover-comcont')
    return `<div class="cover cover-comcont"><div class="bubble l">Merhaba! 👋</div><div class="bubble r">Merhaba, seni anlıyorum.</div><div class="bubble l">İletişim artık çift yönlü.</div><span class="badge mono">TEKNOFEST 2023 · 6.</span></div>`;
  if (c === 'cover-crypto')
    return `<div class="cover cover-crypto mono"><div>AES · DES · RSA<br>ECDSA · ECDH · DSA<br>ElGamal · Paillier · SHA-1<br>Hill · Playfair · Vigenère</div><span class="key">🔐</span></div>`;
  if (c === 'cover-country') return `<div class="cover cover-country"><span class="globe">🌍</span><div class="fake-search mono">ülke ara…</div></div>`;
  if (c === 'cover-green') return `<div class="cover cover-green"><span class="leaf">🌱</span><div class="bars"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>`;
  if (c === 'cover-web') return `<div class="cover cover-web"><div class="win"><b></b><b></b><b></b><div class="l1"></div><div class="l2"></div><div class="l3"></div></div></div>`;
  if (c === 'cover-pacman') {
    let dots = '';
    for (let i = 0; i < 7; i++) dots += `<i style="animation-delay:${i * 0.18}s"></i>`;
    return `<div class="cover cover-pacman"><span class="pac"></span><div class="pdots">${dots}</div><span class="ghost">👻</span><span class="badge mono">insan vs. yapay zekâ</span></div>`;
  }
  if (c === 'cover-gen')
    return `<div class="cover cover-gen ${p.tone || 't1'}"><span class="gi">${p.icon || '💡'}</span>${p.badge ? `<span class="badge mono">${esc(p.badge)}</span>` : ''}</div>`;
  return `<div class="cover cover-site mono"><span>&lt;YE/&gt;</span></div>`;
}

function projectCard(p) {
  return `
  <a class="proj glass tilt reveal" href="/proje.html?id=${p.id}" data-cats="${p.cat.join('|')}">
    ${cover(p)}
    <div class="proj-body">
      <div class="tag mono">${p.cat.join(' · ')}${p.year ? ' · ' + esc(p.year) : ''}</div>
      <h3>${esc(p.title)}</h3>
      <p class="sub">${esc(p.subtitle)}</p>
      <p>${esc(p.summary)}</p>
      ${chips(p.stack.slice(0, 5), 'mini')}
      <span class="link">Detayları gör →</span>
    </div>
  </a>`;
}

const pageHead = (kicker, title, lead = '') => `
  <section class="page-hero">
    <p class="eyebrow mono">${kicker}</p>
    <h1>${title}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
  </section>`;

const timeline = (items) => `
  <ol class="timeline">
    ${items.map((e) => `
      <li class="reveal">
        <span class="dot"></span>
        <div class="glass t-card">
          <div class="t-top"><h3>${esc(e.company)}</h3><span class="period mono">${esc(e.period)}</span></div>
          <p class="role">${esc(e.role)}${e.place ? ` <span class="muted">· ${esc(e.place)}</span>` : ''}</p>
          ${e.points?.length ? `<ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
          ${chips(e.tags, 'mini')}
        </div>
      </li>`).join('')}
  </ol>`;

const achievementCards = (items) => `
  <div class="ach-grid">
    ${items.map((a) => `
      <article class="glass ach reveal">
        <div class="ach-top"><span class="mono year">${a.year}</span><span class="pill">${esc(a.badge)}</span></div>
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.text)}</p>
      </article>`).join('')}
  </div>`;

const certGrid = () => `
  <div class="cert-grid">
    ${certificates.map((c) => `<div class="glass cert reveal"><span class="mono">✓</span><div><b>${esc(c.name)}</b><small>${esc(c.by)}</small></div></div>`).join('')}
  </div>`;

/* ---------- Sayfalar ---------- */
const views = {
  home() {
    const featured = projects.filter((p) => p.featured);
    return `
    <section class="section hero" id="hero">
      <p class="eyebrow mono">// merhaba dünya</p>
      <h1>Ben <span class="grad">${profile.name}</span></h1>
      <p class="typed mono"><span id="typed"></span><span class="caret">▍</span></p>
      <p class="lead">${profile.intro}</p>
      <div class="status"><span class="pulse"></span> Junior Backend / .NET / Java rolleri için aktif iş arıyorum</div>
      <div class="cta">
        <a class="btn primary" href="/projeler.html">Projelerimi Gör</a>
        <a class="btn" href="${profile.cv}" target="_blank" rel="noopener">CV İndir</a>
        <a class="btn" href="/iletisim.html">İletişime Geç</a>
      </div>
      <div class="socials mono"><a href="${profile.github}" target="_blank" rel="noopener">GitHub</a><a href="${profile.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a href="${profile.instagram}" target="_blank" rel="noopener">Instagram</a></div>
      <div class="scroll-hint mono">aşağı kaydır ↓</div>
    </section>

    <section class="section band">
      <div class="stats-grid">
        ${stats.map((s) => `<div class="glass stat reveal"><b data-count="${s.value}" data-suffix="${s.suffix}">0</b><small>${esc(s.label)}</small></div>`).join('')}
      </div>
    </section>

    <section class="section right">
      <div class="card glass reveal">
        <h2><span class="mono num">01</span> Kısaca ben</h2>
        <p>${profile.about[0]}</p>
        <p>${profile.about[2]}</p>
        <a class="btn" href="/hakkimda.html">Devamını oku</a>
      </div>
    </section>

    <section class="section left">
      <div class="card glass reveal">
        <h2><span class="mono num">02</span> Ne yapıyorum?</h2>
        <ul class="do-list">
          <li><b>Backend &amp; API</b> C# / .NET, ASP.NET Core ve Java ile temiz, test edilebilir servisler.</li>
          <li><b>Veritabanı</b> MS SQL ve PostgreSQL ile tasarım, sorgu ve veri akışı optimizasyonu.</li>
          <li><b>Sistem &amp; Oyun</b> C++ ile ECS mimarili 2D oyun motoru, POSIX süreç yönetimi.</li>
          <li><b>Yapay Zeka &amp; Veri</b> Python, scikit-learn ve PyTorch ile makine öğrenmesi ve arama algoritmaları.</li>
          <li><b>Girişimcilik</b> COMCONT ile TEKNOFEST Türkiye 6.’sı; ekip yönetimi.</li>
        </ul>
        ${chips(techCloud.slice(0, 12))}
      </div>
    </section>

    <section class="section wide overview">
      <div class="ov-grid">
        <div class="ov-text reveal">
          <h2 class="sec-title"><span class="mono num">//</span> Genel bakış</h2>
          <p>Bilgisayar Mühendisliği son sınıf öğrencisi olarak <b>backend geliştirme</b>, veritabanı ve sistem programlamaya odaklanıyorum. Bankacılık, havacılık ve toplu taşıma stajlarımda C# / .NET ile API geliştirdim, Turkcell programında Java ile çalıştım; oyun motoru ve işletim sistemi projeleriyle donanıma yakın katmanları, COMCONT ile de bir ürünü sıfırdan girişime çevirmeyi öğrendim.</p>
          <p>Kullanıcıyı düşünen, sürdürülebilir ve ölçülebilir çözümler kurmayı seviyorum.</p>
        </div>
        <div class="ov-cards">
          <article class="ov-card tilt reveal c1"><div class="gem g1"><i></i><i></i><i></i><i></i><i></i><i></i></div><h3>Backend Geliştirici</h3><small>C# · .NET · Java · SQL</small></article>
          <article class="ov-card tilt reveal c2"><div class="gem g2"><i></i><i></i><i></i><i></i><i></i><i></i></div><h3>Sistem &amp; Oyun</h3><small>C++ · ECS · OpenGL · POSIX</small></article>
          <article class="ov-card tilt reveal c3"><div class="gem g3"><i></i><i></i><i></i><i></i><i></i><i></i></div><h3>Girişimci</h3><small>COMCONT · TEKNOFEST 6.</small></article>
        </div>
      </div>
      <p class="mini-kicker mono reveal">ne yaptım şimdiye kadar</p>
      <h2 class="sec-title reveal">Eğitim<span class="grad">.</span></h2>
      ${timeline(education.map((e) => ({ company: e.school, role: e.degree, period: e.period, place: '', points: [e.note], tags: [] })))}
    </section>

    <section class="section wide">
      <h2 class="sec-title reveal"><span class="mono num">03</span> Öne çıkan projeler</h2>
      <div class="grid">${featured.map(projectCard).join('')}</div>
      <div class="center-cta reveal"><a class="btn primary" href="/projeler.html">Tüm projeler (${projects.length})</a></div>
    </section>

    <section class="section wide">
      <h2 class="sec-title reveal"><span class="mono num">04</span> Başarılar</h2>
      ${achievementCards(achievements.slice(0, 4))}
      <div class="center-cta reveal"><a class="btn" href="/basarilar.html">Hepsini gör</a></div>
    </section>

    <section class="section center">
      <div class="card glass reveal">
        <h2>Birlikte bir şey yapalım</h2>
        <p>Staj, iş fırsatı, proje ya da sadece sohbet için yaz.</p>
        <a class="btn primary big" href="mailto:${profile.email}">${profile.email}</a>
        <p class="muted">${profile.location}</p>
        <div class="socials mono"><a href="${profile.github}" target="_blank" rel="noopener">GitHub</a><a href="${profile.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a href="${profile.instagram}" target="_blank" rel="noopener">Instagram</a><a href="/iletisim.html">İletişim</a></div>
      </div>
    </section>`;
  },

  about() {
    return `
    ${pageHead('// hakkımda', `Merhaba, ben <span class="grad">${profile.short}</span>`, profile.headline)}
    <section class="wrap about">
      <div class="glass photo-card reveal">
        <div class="ring"><img src="${profile.photo}" alt="${profile.name}" width="400" height="400"></div>
        <h3>${profile.name}</h3>
        <p class="muted">${profile.location}</p>
        <div class="facts">
          <div><small>Okul</small><span>FSMVÜ · Bilgisayar Müh.</span></div>
          <div><small>Mezuniyet</small><span>Ocak 2027</span></div>
          <div><small>Durum</small><span class="ok">Aktif iş arıyor</span></div>
        </div>
        <div class="cta col">
          <a class="btn primary" href="${profile.cv}" target="_blank" rel="noopener">CV İndir (PDF)</a>
          <a class="btn" href="${profile.github}" target="_blank" rel="noopener">GitHub</a>
          <a class="btn" href="${profile.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
          <a class="btn" href="${profile.instagram}" target="_blank" rel="noopener">Instagram</a>
        </div>
      </div>
      <div class="about-text">
        ${profile.about.map((p) => `<p class="reveal">${p}</p>`).join('')}
        <h2 class="reveal">Eğitim</h2>
        ${education.map((e) => `
          <div class="glass edu reveal"><div class="t-top"><h3>${esc(e.school)}</h3><span class="period mono">${esc(e.period)}</span></div>
          <p class="role">${esc(e.degree)}</p><p class="muted">${esc(e.note)}</p></div>`).join('')}
        <h2 class="reveal">Diller</h2>
        <div class="glass edu reveal">
          ${profile.languages.map((l) => `<div class="bar-row"><div class="bar-top"><span>${l.name}</span><small class="muted">${l.level}</small></div><div class="bar"><i data-w="${l.pct}"></i></div></div>`).join('')}
        </div>
      </div>
    </section>`;
  },

  experience() {
    return `
    ${pageHead('// deneyim', 'İş &amp; <span class="grad">staj yolculuğum</span>', 'Bankacılıktan havacılığa, toplu taşımadan girişimciliğe farklı sektörlerde staj yaptım, programlara seçildim ve gerçek projelerde görev aldım.')}
    <section class="wrap">${timeline(experience)}</section>`;
  },

  projects() {
    return `
    ${pageHead('// projeler', 'Yaptığım <span class="grad">işler</span>', 'Bitirme projesinden canlıdaki web sitelerine, yapay zekâ ödevlerinden girişime kadar. Kaynak kodların çoğu GitHub’da açık.')}
    <section class="wrap">
      <div class="filters" id="filters">
        ${projectCats.map((c, i) => `<button class="chip-btn ${i === 0 ? 'on' : ''}" data-cat="${c}">${c}</button>`).join('')}
      </div>
      <div class="grid" id="proj-grid">${projects.map(projectCard).join('')}</div>
      <p class="muted center-text" id="empty" hidden>Bu kategoride proje yok.</p>
      <div class="center-cta reveal"><a class="btn primary" href="${profile.github}?tab=repositories" target="_blank" rel="noopener">Tüm kaynak kodlar GitHub’da ↗</a></div>
    </section>`;
  },

  project() {
    const id = new URLSearchParams(location.search).get('id');
    const i = projects.findIndex((p) => p.id === id);
    if (i < 0) return `${pageHead('// 404', 'Proje bulunamadı')}<section class="wrap"><a class="btn primary" href="/projeler.html">Projelere dön</a></section>`;
    const p = projects[i];
    document.title = `${p.title} — ${profile.name}`;
    const prev = projects[(i - 1 + projects.length) % projects.length];
    const next = projects[(i + 1) % projects.length];
    return `
    <section class="page-hero proj-hero">
      <a class="back mono" href="/projeler.html">← tüm projeler</a>
      <p class="eyebrow mono">${p.cat.join(' · ')}${p.year ? ' · ' + esc(p.year) : ''}</p>
      <h1>${esc(p.title)}</h1>
      <p class="lead">${esc(p.subtitle)}</p>
      ${chips(p.stack)}
      <div class="cta">
        ${p.link ? `<a class="btn primary live-btn" href="${p.link.url}" target="_blank" rel="noopener">${esc(p.link.label)} ↗</a>` : ''}
        ${p.github ? `<a class="btn ${p.link ? '' : 'primary'} live-btn" href="${p.github}" target="_blank" rel="noopener">GitHub’da incele ↗</a>` : ''}
      </div>
    </section>
    <section class="wrap detail">
      <div class="detail-cover glass reveal">${cover(p)}</div>
      <div class="detail-main">
        <p class="big-sum reveal">${esc(p.summary)}</p>
        <div class="two reveal">
          <div class="glass box"><h3>Problem</h3><p>${esc(p.problem)}</p></div>
          <div class="glass box"><h3>Çözüm</h3><p>${esc(p.solution)}</p></div>
        </div>
        <h2 class="reveal">Öne çıkan özellikler</h2>
        <ul class="feat reveal">${p.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
        ${p.images.length ? `<h2 class="reveal">Görseller</h2><div class="gallery reveal">${p.images.map((s) => `<button class="shot-btn" data-src="${s}"><img src="${s}" alt="${esc(p.title)} görseli" loading="lazy"></button>`).join('')}</div>` : ''}
      </div>
      ${p.facts.length ? `<aside class="glass facts-side reveal"><h3>Bilgiler</h3>${p.facts.map(([k, v]) => `<div><small>${esc(k)}</small><span>${esc(v)}</span></div>`).join('')}</aside>` : ''}
    </section>
    <section class="wrap pn">
      <a class="glass pn-card" href="/proje.html?id=${prev.id}"><small class="mono">← önceki</small><b>${esc(prev.title)}</b></a>
      <a class="glass pn-card r" href="/proje.html?id=${next.id}"><small class="mono">sonraki →</small><b>${esc(next.title)}</b></a>
    </section>
    <div class="lightbox" id="lightbox" hidden><img alt=""></div>`;
  },

  skills() {
    return `
    ${pageHead('// yetenekler', 'Teknik <span class="grad">yetkinlikler</span>', 'Yüzdeler kendi değerlendirmemdir; asıl kanıt projeler ve deneyim sayfalarındadır.')}
    <section class="wrap">
      <div class="skills-grid">
        ${skillGroups.map((g) => `
          <div class="glass skill-group reveal">
            <h3>${g.title}</h3>
            ${g.items.map(([n, v]) => `<div class="bar-row"><div class="bar-top"><span>${n}</span><small class="mono">${v}%</small></div><div class="bar"><i data-w="${v}"></i></div></div>`).join('')}
          </div>`).join('')}
      </div>
      <h2 class="sec-title reveal">Kullandığım teknolojiler</h2>
      <div class="glass reveal cloud">${chips(techCloud, 'big')}</div>
      <h2 class="sec-title reveal">Sertifikalar &amp; eğitimler</h2>
      ${certGrid()}
    </section>`;
  },

  achievements() {
    return `
    ${pageHead('// başarılar', 'Program &amp; <span class="grad">yarışmalar</span>', 'Seçilerek katıldığım programlar, yarışma dereceleri ve topluluk çalışmaları.')}
    <section class="wrap">
      ${achievementCards(achievements)}
      <h2 class="sec-title reveal">Sertifikalar</h2>
      ${certGrid()}
    </section>`;
  },

  contact() {
    return `
    ${pageHead('// iletişim', 'Birlikte <span class="grad">çalışalım</span>', 'İş fırsatı, staj, proje ya da sohbet için yazabilirsin.')}
    <section class="wrap contact">
      <div class="glass reveal c-card">
        <h3>Doğrudan ulaş</h3>
        <a class="c-row" href="mailto:${profile.email}"><span class="mono">E-posta</span><b>${profile.email}</b></a>
        <a class="c-row" href="${profile.github}" target="_blank" rel="noopener"><span class="mono">GitHub</span><b>github.com/yunusemrecskn</b></a>
        <a class="c-row" href="${profile.linkedin}" target="_blank" rel="noopener"><span class="mono">LinkedIn</span><b>/in/yunussemreecoskunn</b></a>
        <a class="c-row" href="${profile.instagram}" target="_blank" rel="noopener"><span class="mono">Instagram</span><b>@ynsemre.csknn</b></a>
        <div class="c-row"><span class="mono">Konum</span><b>${profile.location}</b></div>
        <a class="btn primary" href="${profile.cv}" target="_blank" rel="noopener">CV İndir (PDF)</a>
      </div>
      <form class="glass reveal c-form" id="cform">
        <h3>Mesaj gönder</h3>
        <label>Adın<input name="name" required autocomplete="name"></label>
        <label>Konu<input name="subject" required></label>
        <label>Mesajın<textarea name="msg" rows="5" required></textarea></label>
        <button class="btn primary" type="submit">E-posta uygulamasında aç</button>
        <p class="muted small">Gönder’e basınca e-posta uygulaman hazır bir taslakla açılır.</p>
      </form>
    </section>`;
  },
};

/* ---------- Sayfayı kur ---------- */
document.getElementById('nav').innerHTML = renderNav(page);
document.getElementById('footer').innerHTML = renderFooter();
app.innerHTML = (views[page] || views.home)();

initScene(page === 'home' ? 'desk' : 'ambient');

/* Mobil menü */
const burger = document.getElementById('burger');
burger?.addEventListener('click', () => {
  const open = document.getElementById('menu').classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});

/* Yükleme ekranı */
const hideLoader = () => document.getElementById('loader')?.classList.add('done');
addEventListener('load', () => setTimeout(hideLoader, 400));
setTimeout(hideLoader, 2200);

/* Daktilo (ana sayfa) */
const typedEl = document.getElementById('typed');
if (typedEl) {
  let ri = 0, ci = 0, del = false;
  (function type() {
    const word = profile.roles[ri];
    typedEl.textContent = word.slice(0, ci);
    if (!del && ci === word.length) { del = true; return setTimeout(type, 1500); }
    if (del && ci === 0) { del = false; ri = (ri + 1) % profile.roles.length; }
    ci += del ? -1 : 1;
    setTimeout(type, del ? 30 : 65);
  })();
}

/* Görünme animasyonu, sayaç, çubuklar */
function countUp(el) {
  const target = +el.dataset.count, suffix = el.dataset.suffix || '';
  const start = performance.now(), dur = 1400;
  (function step(now) {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString('tr-TR') + suffix;
    if (p < 1) requestAnimationFrame(step);
  })(start);
}
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add('in');
    el.querySelectorAll('[data-count]').forEach(countUp);
    el.querySelectorAll('.bar i').forEach((b) => (b.style.width = b.dataset.w + '%'));
    io.unobserve(el);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 3) * 0.08}s`;
  io.observe(el);
});

/* Kart eğilmesi */
document.querySelectorAll('.tilt').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateZ(6px)`;
  });
  card.addEventListener('pointerleave', () => (card.style.transform = ''));
});

/* Proje filtreleri */
const filters = document.getElementById('filters');
if (filters) {
  filters.querySelectorAll('.chip-btn').forEach((b) => {
    if (b.dataset.cat !== 'Tümü' && !projects.some((p) => p.cat.includes(b.dataset.cat))) b.remove();
  });
  filters.addEventListener('click', (e) => {
    const b = e.target.closest('.chip-btn');
    if (!b) return;
    filters.querySelectorAll('.chip-btn').forEach((x) => x.classList.toggle('on', x === b));
    const cat = b.dataset.cat;
    let shown = 0;
    document.querySelectorAll('#proj-grid .proj').forEach((c) => {
      const ok = cat === 'Tümü' || c.dataset.cats.split('|').includes(cat);
      c.hidden = !ok;
      if (ok) { shown++; c.classList.add('in'); }
    });
    document.getElementById('empty').hidden = shown > 0;
  });
}

/* Lightbox */
const lb = document.getElementById('lightbox');
if (lb) {
  document.querySelectorAll('.shot-btn').forEach((b) => b.addEventListener('click', () => {
    lb.querySelector('img').src = b.dataset.src;
    lb.hidden = false;
  }));
  lb.addEventListener('click', () => (lb.hidden = true));
  addEventListener('keydown', (e) => e.key === 'Escape' && (lb.hidden = true));
}

/* İletişim formu → mailto */
document.getElementById('cform')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `${f.get('msg')}\n\n— ${f.get('name')}`;
  location.href = `mailto:${profile.email}?subject=${encodeURIComponent(f.get('subject'))}&body=${encodeURIComponent(body)}`;
});

/* Özel imleç */
const cursor = document.getElementById('cursor');
addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch') return;
  cursor.classList.add('on');
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});
document.addEventListener('pointerover', (e) => cursor.classList.toggle('hover', !!e.target.closest('a, button, .chips span, .proj')));
