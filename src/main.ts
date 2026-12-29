import './styles/theme.css';
import './styles/main.css';

import { profile } from './data/profile';
import { skillGroups } from './data/skills';
import { renderHeader } from './components/header';
import { renderProjectsSection, setupProjectInteractions } from './components/projects';
import { renderFooter } from './components/footer';

// Small inline icons for the theme toggle button
const sunIcon = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
const moonIcon = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;

function renderHero(): string {
  return `
    <section class="hero">
      <div class="hero-layout">
        <div class="hero-content">
          <div class="status-pill">
            <span class="status-dot"></span>
            <span>${profile.availability}</span>
          </div>
          <h1>${profile.name}</h1>
          <p class="hero-role">${profile.role}</p>
          <p class="hero-bio">${profile.bio}</p>
          <div class="hero-actions">
            <a class="btn" href="${profile.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a class="btn" href="${profile.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a class="btn" href="mailto:${profile.email}">Email</a>
          </div>
        </div>
        <img
          src="./pic1.png"
          alt="${profile.name}"
          class="hero-photo"
        />
      </div>
    </section>
  `;
}

function renderExperience(): string {
  const entriesHtml = profile.experience
    .map(
      (item) => `
      <div class="entry">
        <div class="entry-meta">${item.period}<br/>${item.location}</div>
        <div>
          <h3 class="entry-title">${item.role}</h3>
          <p class="entry-sub">${item.org}</p>
          <ul>${item.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>
        </div>
      </div>
    `
    )
    .join('');

  return `
    <section id="experience" class="section">
      <div class="section-header">
        <h2 class="section-title">Experience</h2>
      </div>
      ${entriesHtml}
    </section>
  `;
}

function renderSkills(): string {
  const rowsHtml = skillGroups
    .map(
      (group) => `
      <div class="skill-row">
        <div class="skill-label">${group.label}</div>
        <div class="skill-items">${group.items.join(' · ')}</div>
      </div>
    `
    )
    .join('');

  return `
    <section id="skills" class="section">
      <div class="section-header">
        <h2 class="section-title">Technical Skills</h2>
      </div>
      <div class="skills-grid">${rowsHtml}</div>
    </section>
  `;
}

function renderEducation(): string {
  const edu = profile.education;
  const achievementsHtml = profile.achievements
    .map(
      (a) => `
      <div>
        <div class="achievement-title">${a.title}</div>
        <div class="achievement-detail">${a.detail}</div>
      </div>
    `
    )
    .join('');

  return `
    <section id="education" class="section">
      <div class="section-header">
        <h2 class="section-title">Education & Recognition</h2>
      </div>
      <div class="entry">
        <div class="entry-meta">${edu.period}<br/>CGPA: ${edu.cgpa}</div>
        <div>
          <h3 class="entry-title">${edu.degree}</h3>
          <p class="entry-sub">${edu.institution}</p>
          <p class="achievement-detail">Coursework: ${edu.coursework.join(', ')}</p>
        </div>
      </div>
      <div class="entry">
        <div class="entry-meta">Highlights</div>
        <div class="achievement-list">${achievementsHtml}</div>
      </div>
    </section>
  `;
}

function setupThemeToggle(): void {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  const updateIcon = (theme: string) => {
    toggleBtn.innerHTML = theme === 'dark' ? sunIcon : moonIcon;
  };

  const currentTheme = document.documentElement.getAttribute('data-theme') ?? 'dark';
  updateIcon(currentTheme);

  toggleBtn.addEventListener('click', () => {
    const active = document.documentElement.getAttribute('data-theme') ?? 'dark';
    const next = active === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateIcon(next);
  });
}

// Mount the app
const app = document.getElementById('app');
if (app) {
  app.innerHTML = `
    ${renderHeader()}
    <main class="container">
      ${renderHero()}
      ${renderProjectsSection()}
      ${renderExperience()}
      ${renderSkills()}
      ${renderEducation()}
    </main>
    ${renderFooter()}
  `;

  setupThemeToggle();
  setupProjectInteractions();
}