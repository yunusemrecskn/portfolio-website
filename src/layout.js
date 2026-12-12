import { profile } from './data.js';

export const pages = [
  ['index.html', 'Ana Sayfa', 'home'],
  ['hakkimda.html', 'Hakkımda', 'about'],
  ['deneyim.html', 'Deneyim', 'experience'],
  ['projeler.html', 'Projeler', 'projects'],
  ['yetenekler.html', 'Yetenekler', 'skills'],
  ['basarilar.html', 'Başarılar', 'achievements'],
  ['iletisim.html', 'İletişim', 'contact'],
];

export function renderNav(active) {
  const links = pages
    .map(([href, label, id]) => `<a href="/${href === 'index.html' ? '' : href}" class="${id === active || (active === 'project' && id === 'projects') ? 'active' : ''}">${label}</a>`)
    .join('');
  return `
  <header class="nav">
    <a href="/" class="logo" aria-label="Ana sayfa">&lt;YE/&gt;<span class="logo-name">${profile.name}</span></a>
    <button class="burger" id="burger" aria-label="Menüyü aç" aria-expanded="false"><span></span><span></span><span></span></button>
    <nav id="menu">
      ${links}
      <a class="btn small primary" href="${profile.cv}" target="_blank" rel="noopener">CV</a>
    </nav>
  </header>`;
}

export function renderFooter() {
  return `
  <footer class="footer">
    <div class="footer-in">
      <div>
        <div class="logo">&lt;YE/&gt;</div>
        <p class="muted">${profile.name} · Bilgisayar Mühendisi<br>${profile.location}</p>
      </div>
      <div class="footer-links mono">
        ${pages.map(([h, l]) => `<a href="/${h === 'index.html' ? '' : h}">${l}</a>`).join('')}
      </div>
      <div class="footer-links mono">
        <a href="mailto:${profile.email}">E-posta</a>
        <a href="${profile.github}" target="_blank" rel="noopener">GitHub</a>
        <a href="${profile.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
        <a href="${profile.instagram}" target="_blank" rel="noopener">Instagram</a>
        <a href="${profile.cv}" target="_blank" rel="noopener">CV (PDF)</a>
      </div>
    </div>
    <p class="copy mono">© ${new Date().getFullYear()} ${profile.name} · Three.js ile kodlandı</p>
  </footer>`;
}
