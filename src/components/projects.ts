import { projects, type Project } from '../data/projects';

// Helper to render one project card
function renderProjectCard(project: Project): string {
  const tagsHtml = project.tech
    .map((item) => `<span class="tag">${item}</span>`)
    .join('');

  const detailsHtml = project.details
    .map((point) => `<li>${point}</li>`)
    .join('');

  const repoLink = project.repoUrl
    ? `<a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
    : '';

  return `
    <article class="project-card">
      <div class="project-top">
        <h3 class="project-title">${project.title}</h3>
        <span class="project-date">${project.date}</span>
      </div>
      <p class="project-summary">${project.summary}</p>
      <div class="tag-row">${tagsHtml}</div>
      <div class="project-footer">
        <button
          class="details-toggle"
          type="button"
          data-target="details-${project.id}"
          aria-expanded="false"
        >
          + More details
        </button>
        <div class="project-links">${repoLink}</div>
      </div>
      <div id="details-${project.id}" class="details-panel">
        <ul>${detailsHtml}</ul>
      </div>
    </article>
  `;
}

export function renderProjectsSection(): string {
  const cardsHtml = projects.map(renderProjectCard).join('');

  return `
    <section id="projects" class="section">
      <div class="section-header">
        <h2 class="section-title">Selected Projects</h2>
      </div>
      <div class="project-list" id="project-list">
        ${cardsHtml}
      </div>
    </section>
  `;
}

// Wires up the expandable architecture notes inside each card
export function setupProjectInteractions(): void {
  const detailToggles = document.querySelectorAll<HTMLButtonElement>('.details-toggle');

  detailToggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target;
      if (!targetId) return;

      const panel = document.getElementById(targetId);
      if (!panel) return;

      const isOpen = panel.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
      btn.textContent = isOpen ? '− Hide details' : '+ More details';
    });
  });
}