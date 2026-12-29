export function renderHeader(): string {
  return `
    <header class="site-header">
      <div class="container header-inner">
        <a href="#" class="brand">ojas<span>.dev</span></a>
        <div class="nav-group">
          <nav class="nav-links" aria-label="Primary">
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#education">Education</a>
          </nav>
          <button
            id="theme-toggle"
            class="theme-toggle"
            type="button"
            aria-label="Toggle color theme"
            title="Toggle theme"
          ></button>
        </div>
      </div>
    </header>
  `;
}