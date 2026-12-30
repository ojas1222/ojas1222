(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e={name:`Ojas Rastogi`,role:`Computer Science & Engineering Undergraduate @ VIT Chennai`,location:`Chennai / Noida, India`,availability:`Always building · Open to connect`,bio:`Computer Science and Engineering undergraduate driven by a deep curiosity for algorithms, distributed systems, cloud computing, and neural networks, alongside a keen interest in research in cybersecurity. Passionate about continuous learning and building resilient, intelligent software, I’m always interested in intriguing technical puzzles or fun and challenging opportunities.`,email:`ojas.rastogi2025@vitstudent.ac.in`,github:`https://github.com/ojas1222`,linkedin:`https://www.linkedin.com/in/ojas-rastogi-996691390/`,education:{degree:`B.Tech in Computer Science and Engineering`,institution:`VIT Chennai`,period:`2025 — Present`,cgpa:`9.13 / 10.0`,coursework:[`Data Structures & Algorithms`,`Operating Systems`,`Database Management Systems`,`Computer Networks`,`Object Oriented Programming`,`Theory of Computation`,`Computation Structures`,`AI & Machine Learning`,`Cloud Infrastructure & Architecture`]},experience:[{role:`Organising Committee`,org:`Fraternity of Young Innovators`,location:`Chennai, India`,period:`Jul 2026 — Present`,highlights:[`Curated and executed 4+ speaker sessions, innovation workshops, and campus events engaging 500+ students.`,`Pitched and secured 5+ corporate sponsorships, raising over ₹75,000+ in direct funding and in-kind support.`]}],achievements:[{title:`Top 10 Finalist — Innovation Unbound (CodeChef)`,detail:`Placed among the top 10 out of 250+ competing teams.`},{title:`9.13 / 10.0 CGPA — First Class with Distinction`,detail:`Consistently in the 9.0+ merit tier within a 1,800+ student CSE cohort at VIT Chennai.`}]},t=[{label:`Languages`,items:[`Java`,`C`,`C++`,`Python`,`JavaScript`,`TypeScript`,`SQL`,`HTML5`,`R`,`MATLAB`]},{label:`Cloud & Databases`,items:[`PostgreSQL`,`Supabase`,`MongoDB`,`Neo4j`,`Docker`,`Kubernetes`,`GitHub Actions`]},{label:`Tools & Frameworks`,items:[`Git`,`Linux`,`Node.js`,`React`,`Pandas`,`NumPy`,`Jupyter`]},{label:`Core CS`,items:[`Data Structures & Algorithms`,`Operating Systems`,`DBMS`,`Computer Networks`,`OOP`,`Cloud Architecture`]}],n=`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/></svg>`,r=[{id:`market-data-broker`,title:`Quantitative Market-Data Message Broker`,date:`Oct 2026`,category:`systems`,summary:`A Kafka-inspired distributed message broker built from scratch in Java for reliable producer-consumer communication under real-time market-data workloads.`,tech:[`Java 17`,`Apache ZooKeeper`,`Maven`,`Distributed Systems`],details:[`Built a Kafka-inspired distributed message broker with a custom binary protocol supporting 4 request types and concurrent request handling via a 10-thread worker pool, achieving up to 1500 messages/sec single-broker throughput.`,`Implemented leader-follower replication with offset validation, synchronous replication acknowledgments, and automatic replica catch-up, sustaining up to 1,000 messages/sec at 15-20 ms average produce latency.`,`Developed persistent partition storage using 1 MB log segments, 16-byte offset index entries, and restart-time offset recovery.`,`Integrated ZooKeeper-based broker discovery and controller election with a Yahoo Finance market-data pipeline, fetching stock prices every second and calculating returns.`],repoUrl:`https://github.com/ojas1222/Quanta`},{id:`credilink`,title:`CrediLink – Financial Trust Intelligence Platform`,date:`Sep 2026`,category:`fullstack`,summary:`A financial trust intelligence platform that evaluates business credibility through transaction history, payment behaviour, and cash-flow insights.Enables businesses to showcase financial reliability through data-driven trust assessments.`,tech:[`React.js`,`JavaScript`,`CSS`,`Supabase`,`PostgreSQL`],details:[`Spearheaded frontend development of 3 out of 6 core modules, independently building the main dashboard, transaction management form, and counterparty profile, including the application navigation and sidebar.`,`Designed and implemented the platforms Supabase backend architecture using PostgreSQL, creating a relational database with 9+ tables to structure business, transaction, and counterparty data.`,`Integrated frontend components with Supabase to enable dynamic data retrieval and transaction management, testing succesfully over a database of 100–500 transaction records and establishing the data foundation for financial monitoring and trust analytics.`],repoUrl:`https://github.com/riyagumaste/CrediLink`},{id:`fluxflow`,title:`FluxFlow — Energy-Sharing Platform`,date:`Jul 2026 (Ongoing)`,category:`fullstack`,summary:`End-to-end software platform for an intelligent energy-sharing system featuring real-time energy monitoring, digital token accounting, and automated transaction workflows.`,tech:[`Vanilla JS`,`Vite`,`PostgreSQL`,`Supabase`,`REST API`],details:[`Designed the relational database schema, authentication flows, and RESTful APIs to support secure peer-to-peer energy transactions.`,`Integrated real-time energy monitoring and data synchronization between client dashboards and backend state.`,`Managed version control and collaborative workflows through GitHub.`],repoUrl:`https://github.com/ojas1222/FluxFlow`},{id:`network`,title:`Network Intrusion Detection using Machine Learning`,date:`Dec 2026 (Ongoing)`,category:`fullstack`,summary:`A financial trust intelligence platform that evaluates business credibility through transaction history, payment behaviour, and cash-flow insights.Enables businesses to showcase financial reliability through data-driven trust assessments.`,tech:[`Python`,`Scikit-learn`,`Pandas`,`XGBoost`,`Imbalanced-learn`,`Matplotlib`],details:[`Developed a machine learning-based intrusion detection system using the NSL-KDD dataset, processing 41 network traffic features to identify malicious and legitimate connections.`,`Implemented 2 classification approaches (Binary and Multi-class) and evaluated 5 ML algorithms: Logistic Regression, Decision Tree, Random Forest, Gradient Boosting, and XGBoost.`,`Engineered a preprocessing pipeline using One-Hot Encoding, Standard Scaling, and ColumnTransformer, followed by class imbalance handling through class weighting and Random OverSampling.`,`Conducted comparative model evaluation using Precision, Recall, F1-score, and Confusion Matrices, including failure analysis to investigate false positives and false negatives across attack categories.`],repoUrl:`https://github.com/ojas1222/Explainable-ML-Network-Intrusion-Detection`}],i=document.getElementById(`app`);i&&(i.innerHTML=`
    
    <header class="site-header">
      <div class="container header-inner">
        <a href="#" class="brand">Ojas<span>.build</span></a>
        <div class="nav-group">
          <nav class="nav-links" aria-label="Primary">
            <a href="#me">Me!</a>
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
          <button
            id="menu-toggle"
            class="menu-toggle"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded="false"
          >
            ${n}
          </button>
        </div>
      </div>
      <nav id="mobile-nav" class="mobile-nav" aria-label="Mobile navigation">
        <div class="container mobile-nav-inner">
          <a href="#me">Me!</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
        </div>
      </nav>
    </header>
  
    <main class="container">
      
    <section id="me" class="hero">
      <div class="hero-layout">
        <div class="hero-content">
          <div class="status-pill">
            <span class="status-dot"></span>
            <span>${e.availability}</span>
          </div>
          <h1>${e.name}</h1>
          <p class="hero-role">${e.role}</p>
          <p class="hero-bio">${e.bio}</p>
          <p class="hero-typed-line">
            <span id="typed-word" class="typed-word"></span><span id="typed-dots" class="typed-dots"></span><span class="typed-cursor" aria-hidden="true">|</span>
          </p>
          <div class="hero-actions">
            <a class="btn" href="${e.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a class="btn" href="${e.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <button
              id="copy-email-btn"
              class="btn"
              type="button"
              data-email="${e.email}"
            >
              Copy Email
            </button>
          </div>
        </div>
        <img
          src="./pic1.png"
          alt="${e.name}"
          class="hero-photo"
        />
      </div>
    </section>
  
      
    <section id="projects" class="section">
      <div class="section-header">
        <h2 class="section-title">Selected Projects</h2>
      </div>
      <div class="project-list" id="project-list">
        ${r.map(function(e){let t=e.tech.map(e=>`<span class="tag">${e}</span>`).join(``),n=e.details.map(e=>`<li>${e}</li>`).join(``),r=e.repoUrl?`<a href="${e.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`:``;return`
    <article class="project-card">
      <div class="project-top">
        <h3 class="project-title">${e.title}</h3>
        <span class="project-date">${e.date}</span>
      </div>
      <p class="project-summary">${e.summary}</p>
      <div class="tag-row">${t}</div>
      <div class="project-footer">
        <button
          class="details-toggle"
          type="button"
          data-target="details-${e.id}"
          aria-expanded="false"
        >
          + More details
        </button>
        <div class="project-links">${r}</div>
      </div>
      <div id="details-${e.id}" class="details-panel">
        <ul>${n}</ul>
      </div>
    </article>
  `}).join(``)}
      </div>
    </section>
  
      
    <section id="experience" class="section">
      <div class="section-header">
        <h2 class="section-title">Experience</h2>
      </div>
      ${e.experience.map(e=>`
      <div class="entry">
        <div class="entry-meta">${e.period}<br/>${e.location}</div>
        <div>
          <h3 class="entry-title">${e.role}</h3>
          <p class="entry-sub">${e.org}</p>
          <ul>${e.highlights.map(e=>`<li>${e}</li>`).join(``)}</ul>
        </div>
      </div>
    `).join(``)}
    </section>
  
      
    <section id="skills" class="section">
      <div class="section-header">
        <h2 class="section-title">Technical Skills</h2>
      </div>
      <div class="skills-grid">${t.map(e=>`
      <div class="skill-row">
        <div class="skill-label">${e.label}</div>
        <div class="skill-items">${e.items.join(` · `)}</div>
      </div>
    `).join(``)}</div>
    </section>
  
      ${function(){let t=e.education,n=e.achievements.map(e=>`
      <div>
        <div class="achievement-title">${e.title}</div>
        <div class="achievement-detail">${e.detail}</div>
      </div>
    `).join(``);return`
    <section id="education" class="section">
      <div class="section-header">
        <h2 class="section-title">Education & Recognition</h2>
      </div>
      <div class="entry">
        <div class="entry-meta">${t.period}<br/>CGPA: ${t.cgpa}</div>
        <div>
          <h3 class="entry-title">${t.degree}</h3>
          <p class="entry-sub">${t.institution}</p>
          <p class="achievement-detail">Coursework: ${t.coursework.join(`, `)}</p>
        </div>
      </div>
      <div class="entry">
        <div class="entry-meta">Highlights</div>
        <div class="achievement-list">${n}</div>
      </div>
    </section>
  `}()}
    </main>
    
    <footer class="container site-footer">
      <span>© ${new Date().getFullYear()} ${e.name} · Updated Dec 2026</span>
      <div class="footer-links">
        <a href="mailto:${e.email}">Email</a>
        <a href="${e.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="${e.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </footer>
  
  `,function(){let e=document.getElementById(`theme-toggle`);if(!e)return;let t=t=>{e.innerHTML=t===`dark`?`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`:`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`};t(document.documentElement.getAttribute(`data-theme`)??`dark`),e.addEventListener(`click`,()=>{let e=(document.documentElement.getAttribute(`data-theme`)??`dark`)===`dark`?`light`:`dark`;document.documentElement.setAttribute(`data-theme`,e),localStorage.setItem(`theme`,e),t(e)})}(),function(){let e=document.getElementById(`menu-toggle`),t=document.getElementById(`mobile-nav`);if(!e||!t)return;let r=r=>{t.classList.toggle(`open`,r),e.setAttribute(`aria-expanded`,String(r)),e.innerHTML=r?`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`:n};e.addEventListener(`click`,()=>{r(!t.classList.contains(`open`))}),t.querySelectorAll(`a`).forEach(e=>{e.addEventListener(`click`,()=>r(!1))})}(),document.querySelectorAll(`.details-toggle`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.target;if(!t)return;let n=document.getElementById(t);if(!n)return;let r=n.classList.toggle(`open`);e.setAttribute(`aria-expanded`,String(r)),e.textContent=r?`− Hide details`:`+ More details`})}),function(){let e=document.getElementById(`copy-email-btn`);e&&e.addEventListener(`click`,async()=>{let t=e.getAttribute(`data-email`);if(t)try{await navigator.clipboard.writeText(t),e.textContent=`Address Copied ✓`,e.classList.add(`copied`),setTimeout(()=>{e.textContent=`Email`,e.classList.remove(`copied`)},2e3)}catch{window.location.href=`mailto:${t}`}})}(),function(){let e=document.getElementById(`typed-word`),t=document.getElementById(`typed-dots`);if(!e||!t)return;let n=[`Learning`,`Building`,`Breaking things`,`Exploring`,`Researching`];if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){e.textContent=n[0],t.textContent=`...`;return}let r=0,i=0,a=!1,o=(n,r)=>{e.textContent=n.slice(0,r),t.textContent=n.slice(r)},s=()=>{let e=n[r],t=e+`...`;if(a){if(i--,o(t.slice(0,i),e.length),i===0){a=!1,r=(r+1)%n.length,setTimeout(s,350);return}setTimeout(s,40)}else{if(i++,o(t.slice(0,i),e.length),i===t.length){a=!0,setTimeout(s,1400);return}setTimeout(s,75)}};s()}(),function(){let e=document.querySelectorAll(`main section[id]`),t=document.querySelectorAll(`.nav-links a, .mobile-nav-inner a`);if(!e.length||!t.length)return;let n=e=>{t.forEach(t=>{t.classList.toggle(`active`,t.getAttribute(`href`)===`#${e}`)})},r=()=>{if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-20){n(e[e.length-1].id);return}let t=window.scrollY+window.innerHeight*.3,r=e[0].id;e.forEach(e=>{e.offsetTop<=t&&(r=e.id)}),n(r)};window.addEventListener(`scroll`,r,{passive:!0}),r()}(),function(){let e=document.querySelectorAll(`main .section`);if(!e.length||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;e.forEach(e=>e.classList.add(`reveal`));let t=new IntersectionObserver((e,t)=>{e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`visible`),t.unobserve(e.target))})},{threshold:.12});e.forEach(e=>t.observe(e))}());