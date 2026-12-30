import { profile } from '../data/profile';

export function renderFooter(): string {
  const year = new Date().getFullYear();

  return `
    <footer class="container site-footer">
      <span>© ${year} ${profile.name} · Updated ${__LAST_UPDATED__}</span>
      <div class="footer-links">
        <a href="mailto:${profile.email}">Email</a>
        <a href="${profile.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="${profile.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </footer>
  `;
}