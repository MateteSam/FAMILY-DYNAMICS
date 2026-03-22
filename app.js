/* ============================================================
   Family Dynamics Institute — SPA Application
   ============================================================ */

// ---- SVG Icon Library ----
const IC = {
  ring: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3.5"/><path d="M12 5V2M14.5 5.5l1.5-2M9.5 5.5L8 3.5"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1h-4v-6H8v6H4a1 1 0 01-1-1V9.5z"/></svg>`,
  target: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
  grad: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>`,
  cert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="14" rx="2"/><path d="M3 7h18M7 11h4M7 14h2"/><circle cx="17" cy="17" r="4" fill="none"/><path d="M17 15v2l1.5 1"/></svg>`,
  chat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>`,
  x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>`,
  book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>`,
  pencil: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  video: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="4" width="15" height="16" rx="2"/><path d="M17 8l5-3v14l-5-3"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M15 4.5l-4 7.5H5L3 14l5.5 5.5L10.5 17v-6l7.5-4"/><path d="M2 22l5.5-5.5"/></svg>`,
  megaphone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 10c0 6-9 9-9 9H6a2 2 0 01-2-2v-4a2 2 0 012-2h6s9-1 9-7"/><path d="M8 19v3M12 19v2"/><circle cx="21" cy="10" r="1"/></svg>`,
  books: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/><path d="M8 6h8M8 10h6M8 14h4"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>`,
  logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>`,
  warn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>`,
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>`,
  play: `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
  wave: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 11V7a5 5 0 0110 0v4"/><path d="M4 14a9 9 0 008 8 9 9 0 008-8"/><path d="M12 18v4"/></svg>`,
  file: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
};
function icon(name, cls='') { return `<span class="svg-icon ${cls}">${IC[name]||''}</span>`; }

// ---- State ----
const state = {
  currentPage: 'home',
  isLoggedIn: false,
  user: null,
  mobileMenuOpen: false
};

// ---- Router ----
function navigateTo(page) {
  state.currentPage = page;
  window.location.hash = page;
  renderPage();
  closeMobileMenu();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderPage() {
  const app = document.getElementById('app');
  const pages = {
    home: renderHome, about: renderAbout, programmes: renderProgrammes,
    flagship: renderFlagship, calendar: renderCalendar, resources: renderResources,
    verify: renderVerify, contact: renderContact,
    dashboard: renderDashboard, course: renderCourse, cohortroom: renderCohortRoom,
    certificates: renderCertificates, account: renderAccount
  };
  const renderer = pages[state.currentPage] || renderHome;
  app.innerHTML = `<div class="page-enter">${renderer()}</div>`;
  updateNav();
  initRevealAnimations();
  initFaqAccordion();
  document.getElementById('mainFooter').style.display =
    ['course','cohortroom'].includes(state.currentPage) ? 'none' : '';
}

// ---- Navigation ----
function updateNav() {
  document.querySelectorAll('.nav__link').forEach(l => l.classList.remove('nav__link--active'));
  const link = document.querySelector(`.nav__link[href="#${state.currentPage}"]`);
  if (link) link.classList.add('nav__link--active');
  document.getElementById('navAuthBtn').style.display = state.isLoggedIn ? 'none' : '';
  document.getElementById('navCampusBtn').style.display = state.isLoggedIn ? '' : 'none';
}

function toggleMobileMenu() {
  state.mobileMenuOpen = !state.mobileMenuOpen;
  document.getElementById('hamburger').classList.toggle('nav__hamburger--open', state.mobileMenuOpen);
  document.getElementById('navLinks').classList.toggle('nav__links--open', state.mobileMenuOpen);
}

function closeMobileMenu() {
  state.mobileMenuOpen = false;
  document.getElementById('hamburger').classList.remove('nav__hamburger--open');
  document.getElementById('navLinks').classList.remove('nav__links--open');
}

// ---- Modal ----
function openModal(type) {
  const modal = document.getElementById('authModal');
  const content = document.getElementById('authModalContent');
  if (type === 'login') {
    content.innerHTML = `
      <h3 class="modal__title">Welcome Back</h3>
      <p class="modal__subtitle">Sign in to your FDI Campus</p>
      <div class="form-group">
        <label class="form-label">Email Address</label>
        <input class="form-input" type="email" id="loginEmail" placeholder="you@example.com" value="student@fdi.co.za">
      </div>
      <div class="form-group">
        <label class="form-label">Password</label>
        <input class="form-input" type="password" id="loginPass" placeholder="••••••••" value="demo1234">
      </div>
      <button class="btn btn--primary btn--lg" style="width:100%" onclick="doLogin()">Sign In</button>
      <div class="form-divider">or</div>
      <button class="btn btn--outline-dark btn--lg" style="width:100%" onclick="showRegister()">Create Account</button>
      <p class="form-hint" style="text-align:center;margin-top:12px">Demo: credentials are pre-filled</p>`;
  } else {
    content.innerHTML = `
      <h3 class="modal__title">Join FDI</h3>
      <p class="modal__subtitle">Create your student account</p>
      <div class="form-group">
        <label class="form-label">Full Name</label>
        <input class="form-input" type="text" placeholder="Your full name">
      </div>
      <div class="form-group">
        <label class="form-label">Email Address</label>
        <input class="form-input" type="email" placeholder="you@example.com">
      </div>
      <div class="form-group">
        <label class="form-label">Password</label>
        <input class="form-input" type="password" placeholder="Create a password">
      </div>
      <button class="btn btn--primary btn--lg" style="width:100%" onclick="doLogin()">Create Account</button>
      <div class="form-divider">or</div>
      <button class="btn btn--outline-dark btn--lg" style="width:100%" onclick="openModal('login')">Already have an account</button>`;
  }
  modal.classList.add('modal-overlay--active');
  closeMobileMenu();
}

function showRegister() { openModal('register'); }

function closeModal(id) {
  document.getElementById(id).classList.remove('modal-overlay--active');
}

function doLogin() {
  state.isLoggedIn = true;
  state.user = { name: 'Rudzani', email: 'student@fdi.co.za' };
  closeModal('authModal');
  navigateTo('dashboard');
}

function doLogout() {
  state.isLoggedIn = false;
  state.user = null;
  navigateTo('home');
}

// ---- Notification Dismiss ----
function dismissNotif() {
  document.getElementById('notifBar').classList.add('notification-bar--hidden');
  document.body.classList.add('notif-hidden');
}

// ---- Scroll Animations ----
function initRevealAnimations() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('reveal--visible'); obs.unobserve(e.target); }});
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

// ---- FAQ ----
function initFaqAccordion() {
  document.querySelectorAll('.faq-item__question').forEach(btn => {
    btn.onclick = () => {
      const item = btn.closest('.faq-item');
      const wasOpen = item.classList.contains('faq-item--open');
      document.querySelectorAll('.faq-item--open').forEach(i => i.classList.remove('faq-item--open'));
      if (!wasOpen) item.classList.add('faq-item--open');
    };
  });
}

// ---- Certificate Verify ----
function verifyCert() {
  const id = document.getElementById('certIdInput').value.trim();
  const box = document.getElementById('verifyResult');
  if (!id) { box.innerHTML = ''; return; }
  const valid = ['FDI-2026-MF-00142','FDI-2026-MF-00087','FDI-2026-ME-00031'].includes(id.toUpperCase());
  box.innerHTML = valid
    ? `<div class="verify-result verify-result--valid">
        <div class="verify-result__icon" style="color:var(--success)">${icon('check','svg-icon--2xl')}</div>
        <div class="verify-result__title" style="color:var(--success)">Certificate Verified</div>
        <div class="verify-result__detail"><strong>Programme:</strong> Marriage Fitness: Premarital School<br><strong>Completed:</strong> 15 March 2026<br><strong>Reference:</strong> ${id.toUpperCase()}</div>
       </div>`
    : `<div class="verify-result verify-result--invalid">
        <div class="verify-result__icon" style="color:var(--error)">${icon('x','svg-icon--2xl')}</div>
        <div class="verify-result__title" style="color:var(--error)">Certificate Not Found</div>
        <div class="verify-result__detail">This certificate ID could not be verified. It may be invalid, altered, or unissued. Please contact support if you believe this is an error.</div>
       </div>`;
}

// ============================================================
// PAGE RENDERERS
// ============================================================

function renderHome() {
  return `
  <section class="hero hero--img" style="background-image:url('hero-home.png')">
    <div class="hero__orb hero__orb--1"></div>
    <div class="hero__orb hero__orb--2"></div>
    <div class="hero__orb hero__orb--3"></div>
    <div class="hero__content">
      <div class="hero__badge"><span class="hero__badge-dot"></span> Now Enrolling — 2026 Cohort</div>
      <h1>Family <em>Dynamics</em> Institute</h1>
      <p class="hero__tagline">Love is a beautiful beginning. Wisdom is what helps it endure.</p>
      <div class="hero__actions">
        <button class="btn btn--gold btn--lg" onclick="navigateTo('flagship')">Explore Marriage Fitness</button>
        <button class="btn btn--outline btn--lg" onclick="navigateTo('programmes')">View Programmes</button>
      </div>
    </div>
    <div class="hero__scroll"><span>Scroll</span><div class="hero__scroll-line"></div></div>
  </section>

  <section class="section">
    <div class="container">
      <div class="reveal" style="max-width:800px;margin:0 auto;text-align:center">
        <span class="section-label">Welcome to FDI</span>
        <h2>Training That Invites <em class="text-burgundy">Formation</em></h2>
        <div class="ornament"><div class="ornament__line"></div><div class="ornament__diamond"></div><div class="ornament__line"></div></div>
        <p style="font-size:1.05rem;color:var(--gray-600);line-height:1.8">There is a particular tenderness in the season before marriage. It is full of dreams and plans, excitement and anticipation, and a quiet hope that love will always feel the way it feels today. Yet the strongest love still needs shaping, and the most sincere commitment still needs skill.</p>
        <p style="margin-top:var(--space-md);font-size:1.05rem;color:var(--gray-600);line-height:1.8">FDI exists because marriage is sacred, and what is sacred deserves preparation. Our training does not merely offer information — it invites formation.</p>
      </div>
    </div>
  </section>

  <section class="section section--gradient">
    <div class="container">
      <div class="text-center reveal" style="margin-bottom:var(--space-3xl)">
        <span class="section-label">Why Choose FDI</span>
        <h2 style="color:var(--cream)">An Institute, Not a Content Library</h2>
      </div>
      <div class="grid grid-3">
        ${[
          ['grad','Structured Journeys','Each programme follows a journey of teaching, reflection, practice, and completion — not random videos.'],
          ['users','Guided Cohorts','Walk with others through moderated discussion, live sessions, and a defined rhythm of formation.'],
          ['cert','Verified Certificates','Every certificate carries a unique verification reference. Your progress matters, because your marriage matters.'],
          ['chat','Communication & Conflict','Equip couples to communicate with clarity, resolve conflict with maturity, and steward money with unity.'],
          ['shield','Family Boundaries','Build wise boundaries with family, cultivate intimacy with reverence, and keep covenant tender.'],
          ['globe','Pan-African Reach','Designed for accessibility across varying bandwidth conditions, with multi-currency readiness from launch.']
        ].map((c,i) => `
          <div class="card card--glass reveal reveal--delay-${(i%3)+1}">
            <div class="card__icon">${icon(c[0])}</div>
            <div class="card__title">${c[1]}</div>
            <div class="card__text">${c[2]}</div>
          </div>`).join('')}
      </div>
    </div>
  </section>

  <section class="section section--cream">
    <div class="container" style="display:flex;flex-wrap:wrap;gap:var(--space-3xl);align-items:center">
      <div style="flex:1;min-width:300px" class="reveal">
        <span class="section-label">Meet the Founder</span>
        <h2>Pastor Rudzani Nemaungani</h2>
        <p style="margin:var(--space-md) 0;color:var(--gray-600);line-height:1.8">A pastor, wife, mother, and long-standing advocate for strong families. Married since 1996 to Dr Takalani (TK) Nemaungani, she brings both conviction and compassion to the work of preparing couples for covenant and strengthening households for legacy.</p>
        <button class="btn btn--primary" onclick="navigateTo('about')">Read Full Bio →</button>
      </div>
      <div style="flex:0 0 320px" class="reveal reveal--delay-2">
        <div class="founder-portrait">
          <img src="pastor-rudzani.png" alt="Pastor Rudzani Nemaungani — Founder & Lead Instructor">
          <div class="founder-portrait__label">
            <div class="founder-portrait__name">Pastor Rudzani</div>
            <div class="founder-portrait__role">Founder & Lead Instructor</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container text-center">
      <div class="reveal">
        <span class="section-label">A Word on Certification</span>
        <h2>Certificates That <em class="text-burgundy">Mean Something</em></h2>
        <p style="max-width:600px;margin:var(--space-md) auto var(--space-2xl);color:var(--gray-600)">At FDI, certificates are not decorative; they are the acknowledgement of completed formation. Each certificate is verifiable with a unique reference ID.</p>
      </div>
      <div class="stats reveal reveal--delay-1" style="background:var(--navy);padding:var(--space-2xl) var(--space-xl);border-radius:var(--radius-xl)">
        <div class="stat"><div class="stat__number">4</div><div class="stat__label">Schools</div></div>
        <div class="stat"><div class="stat__number">12+</div><div class="stat__label">Modules</div></div>
        <div class="stat"><div class="stat__number">100%</div><div class="stat__label">Verifiable</div></div>
        <div class="stat"><div class="stat__number">∞</div><div class="stat__label">Impact</div></div>
      </div>
    </div>
  </section>

  <section class="section section--dark">
    <div class="container text-center">
      <div class="reveal">
        <h2 style="color:var(--cream)">Ready to Begin?</h2>
        <p style="max-width:600px;margin:var(--space-md) auto var(--space-xl);color:rgba(245,240,232,0.7)">If you are engaged, dating seriously, newly married, or seeking to rebuild what has grown fragile, you are welcome here. Begin with Marriage Fitness, and let love be trained into a home.</p>
        <div style="display:flex;gap:var(--space-md);justify-content:center;flex-wrap:wrap">
          <button class="btn btn--gold btn--lg" onclick="navigateTo('flagship')">Start Marriage Fitness</button>
          <button class="btn btn--outline btn--lg" onclick="navigateTo('contact')">Talk to Us</button>
        </div>
      </div>
    </div>
  </section>`;
}

function renderAbout() {
  return `
  <section class="hero" style="min-height:50vh">
    <div class="hero__orb hero__orb--1"></div>
    <div class="hero__content">
      <span class="hero__badge">About the Founder</span>
      <h1>Pastor Rudzani <em>Nemaungani</em></h1>
      <p class="hero__tagline">A woman who honours covenant, treasures family, and believes the household can become a place of peace, growth, and spiritual beauty.</p>
    </div>
  </section>
  <section class="section">
    <div class="container" style="max-width:820px">
      <div class="reveal">
        <span class="section-label">Ministry & Calling</span>
        <h2>A Heart for Families</h2>
        <p style="margin:var(--space-lg) 0;color:var(--gray-600);line-height:1.9;font-size:1.05rem">Pastor Rudzani Nemaungani is a pastor at Higher Grace Church in Pretoria and a passionate voice for the strengthening of families. She is the founder of the HEAP Ministry — the Happily Ever After Program — which offers premarital counselling classes and post-marital engagements designed to cultivate healthy, enduring marriages.</p>
      </div>
      <div class="reveal">
        <span class="section-label" style="margin-top:var(--space-2xl)">Academic Formation</span>
        <h3>Education & Qualifications</h3>
        <div style="margin:var(--space-lg) 0" class="timeline">
          ${[
            ['National Diploma in IT','Peninsula Technikon (now CPUT)'],
            ['Diploma in Project Management','Professional Development'],
            ['Master of Business Administration','Regent Business School'],
            ['Advanced Counselling Studies','UNISA'],
            ['BTh Honours Degree','South African Theological Seminary'],
            ['Doctor of Business Administration','Currently studying']
          ].map(q => `<div class="timeline__item"><div class="timeline__dot timeline__dot--complete"></div><div class="timeline__title">${q[0]}</div><div class="timeline__desc">${q[1]}</div></div>`).join('')}
        </div>
      </div>
      <div class="reveal">
        <span class="section-label" style="margin-top:var(--space-2xl)">Professional Career</span>
        <h3>Leadership Across Sectors</h3>
        <p style="margin:var(--space-md) 0;color:var(--gray-600);line-height:1.8">Her career has included roles ranging from Administration Officer and Computer Programmer to Deputy Director and Director across educational organisations, banking, IT consulting, and government departments such as National Treasury and Home Affairs. This breadth has shaped her training style: practical, structured, and deeply attentive to the realities of daily life.</p>
      </div>
      <div class="blockquote reveal">At the heart of her work is a simple devotion: to help people love well. Married since 1996 to Dr Takalani (TK) Nemaungani, and blessed with two children, she teaches not as a distant commentator, but as a woman who honours covenant.</div>
      <div class="reveal text-center" style="margin-top:var(--space-2xl)">
        <button class="btn btn--primary btn--lg" onclick="navigateTo('programmes')">Explore FDI Programmes</button>
      </div>
    </div>
  </section>`;
}

function renderProgrammes() {
  const progs = [
    { school:'FLAGSHIP', ic:'ring', title:'Marriage Fitness: Premarital School', desc:'Prepare for marriage with structured learning, guided cohorts, and certificates. The foundation every couple deserves.', tags:['Self-paced','Cohort','Certificate'], featured:true },
    { school:'MARRIAGE ENRICHMENT', ic:'heart', title:'Marriage Enrichment School', desc:'Strengthen your union through advanced modules on communication, intimacy, and conflict resolution for married couples.', tags:['Coming Soon','Cohort'] },
    { school:'FAMILY DYNAMICS', ic:'home', title:'Family Dynamics & Parenting School', desc:'Navigate family patterns, parenting challenges, and build healthier household dynamics with pastoral guidance.', tags:['Coming Soon'] },
    { school:'LEADERSHIP', ic:'target', title:'Leadership & Facilitator Track', desc:'Equip leaders and facilitators to deliver FDI training within churches and communities with excellence.', tags:['Coming Soon','Certification'] }
  ];
  return `
  <section class="hero hero--img" style="min-height:50vh;background-image:url('hero-programmes.png')">
    <div class="hero__orb hero__orb--2"></div>
    <div class="hero__content">
      <span class="hero__badge">Learning Catalogue</span>
      <h1>Programmes at <em>FDI</em></h1>
      <p class="hero__tagline">Journeys that move from insight to practice, and from intention to embodied skill.</p>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="grid grid-2">
        ${progs.map((p,i) => `
          <div class="programme-card reveal reveal--delay-${(i%2)+1}" ${p.featured?'style="border:2px solid var(--gold)"':''}>
            <div class="programme-card__header"><div class="programme-card__header-icon" style="color:var(--gold)">${icon(p.ic,'svg-icon--2xl')}</div></div>
            <div class="programme-card__body">
              <div class="programme-card__school">${p.school}</div>
              <div class="programme-card__title">${p.title}</div>
              <div class="programme-card__desc">${p.desc}</div>
              <div class="programme-card__meta">${p.tags.map(t=>`<span class="programme-card__tag">${t}</span>`).join('')}</div>
              ${p.featured ? '<button class="btn btn--primary" onclick="navigateTo(\'flagship\')">Learn More →</button>' : '<button class="btn btn--outline-dark btn--sm" disabled>Coming Soon</button>'}
            </div>
          </div>`).join('')}
      </div>
    </div>
  </section>`;
}

function renderFlagship() {
  return `
  <section class="hero" style="min-height:55vh">
    <div class="hero__orb hero__orb--1"></div><div class="hero__orb hero__orb--3"></div>
    <div class="hero__content">
      <span class="hero__badge"><span class="hero__badge-dot"></span> Flagship Programme</span>
      <h1>Marriage Fitness: <em>Premarital School</em></h1>
      <p class="hero__tagline">There is a difference between planning a wedding and building a marriage. One can be organised in months; the other must be sustained over years.</p>
      <div class="hero__actions">
        <button class="btn btn--gold btn--lg" onclick="openModal('register')">Enrol Now</button>
        <button class="btn btn--outline btn--lg" onclick="navigateTo('calendar')">View Cohort Dates</button>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container" style="max-width:850px">
      <div class="reveal">
        <p style="font-size:1.05rem;color:var(--gray-600);line-height:1.9">This programme guides couples through the foundations that most marriages eventually require, whether they prepared for them or not. You will explore communication that protects love, expectations that must be spoken, conflict that must be repaired, money that must be stewarded with unity, boundaries with family that must be set with honour, intimacy that must be nurtured with reverence, and the spiritual posture that keeps covenant tender when life becomes demanding.</p>
      </div>
      <div class="ornament"><div class="ornament__line"></div><div class="ornament__diamond"></div><div class="ornament__line"></div></div>
      <div class="reveal"><span class="section-label">Curriculum</span><h2>What You'll Explore</h2></div>
      <div class="timeline reveal" style="margin:var(--space-xl) 0">
        ${['Communication & Love Languages','Setting Expectations Together','Conflict Resolution & Repair','Financial Stewardship & Unity','Family Boundaries & Honour','Intimacy, Reverence & Trust','Spiritual Posture & Covenant','Completion & Certification'].map((m,i)=>`<div class="timeline__item"><div class="timeline__dot"></div><div class="timeline__title">Module ${i+1}: ${m}</div><div class="timeline__desc">Structured teaching with video, reading, and couple exercises.</div></div>`).join('')}
      </div>
    </div>
  </section>

  <section class="section section--gradient">
    <div class="container"><div class="text-center reveal" style="margin-bottom:var(--space-2xl)"><span class="section-label">Two Pathways</span><h2 style="color:var(--cream)">Choose Your Learning Style</h2></div>
      <div class="grid grid-2">
        <div class="card card--glass reveal reveal--delay-1">
          <div class="card__badge" style="background:rgba(56,161,105,0.15);color:#38a169">SELF-PACED</div>
          <h3 style="color:var(--cream)">Private & Flexible</h3>
          <p class="card__text" style="margin:var(--space-md) 0">Suited for couples who need flexibility, prefer privacy, or cannot align with cohort dates. Learn at your own pace with full access to all materials.</p>
          <div style="font-family:var(--font-display);font-size:1.8rem;font-weight:700;color:var(--gold);margin:var(--space-md) 0">R 1,200</div>
          <p class="card__text" style="font-size:0.8rem">Once-off programme purchase</p>
        </div>
        <div class="card card--glass card--featured reveal reveal--delay-2" style="border-color:var(--gold)">
          <div class="card__badge" style="background:rgba(212,168,83,0.15);color:var(--gold)">COHORT · RECOMMENDED</div>
          <h3 style="color:var(--cream)">Guided & Communal</h3>
          <p class="card__text" style="margin:var(--space-md) 0">Structure, guided progress, live sessions, and moderated support as you walk the journey alongside other couples. Includes certification.</p>
          <div style="font-family:var(--font-display);font-size:1.8rem;font-weight:700;color:var(--gold);margin:var(--space-md) 0">R 2,400</div>
          <p class="card__text" style="font-size:0.8rem">Per couple · Includes live sessions</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section"><div class="container text-center reveal">
    <h2>Ready to Prepare <em class="text-burgundy">Well?</em></h2>
    <p style="max-width:600px;margin:var(--space-md) auto var(--space-xl);color:var(--gray-600)">If you are engaged, dating with serious intent, or entering a second-chance season where you desire to build with wisdom, this programme welcomes you with truth and tenderness.</p>
    <button class="btn btn--primary btn--lg" onclick="openModal('register')">Enrol Now →</button>
  </div></section>`;
}

function renderCalendar() {
  const cohorts = [
    { day:'14', month:'APR', title:'April 2026 Cohort', dates:'14 Apr – 9 Jun 2026', spots:'12 spots left', status:'open' },
    { day:'7', month:'JUL', title:'July 2026 Cohort', dates:'7 Jul – 1 Sep 2026', spots:'20 spots', status:'open' },
    { day:'6', month:'OCT', title:'October 2026 Cohort', dates:'6 Oct – 1 Dec 2026', spots:'Opening soon', status:'soon' },
    { day:'12', month:'JAN', title:'January 2027 Cohort', dates:'12 Jan – 10 Mar 2027', spots:'Not yet open', status:'soon' }
  ];
  return `
  <section class="hero" style="min-height:45vh">
    <div class="hero__content">
      <span class="hero__badge">Upcoming Cohorts</span>
      <h1>Cohort <em>Calendar</em></h1>
      <p class="hero__tagline">Some journeys are strengthened by walking with others. Choose your season of intentional formation.</p>
    </div>
  </section>
  <section class="section"><div class="container">
    <div class="calendar-grid">
      ${cohorts.map((c,i)=>`
        <div class="cohort-card reveal reveal--delay-${(i%3)+1}">
          <div class="cohort-card__date">
            <div class="cohort-card__date-box"><div class="cohort-card__date-day">${c.day}</div><div class="cohort-card__date-month">${c.month}</div></div>
            <div><div style="font-weight:600;color:var(--navy)">${c.title}</div><div style="font-size:0.85rem;color:var(--gray-500)">${c.dates}</div></div>
          </div>
          <div style="margin:var(--space-md) 0"><span class="cohort-card__status cohort-card__status--${c.status}">${c.spots}</span></div>
          <p style="font-size:0.9rem;color:var(--gray-500);margin-bottom:var(--space-lg)">Marriage Fitness: Premarital School · 8 weeks · Live sessions every Saturday</p>
          ${c.status==='open'?'<button class="btn btn--primary btn--sm" onclick="openModal(\'register\')">Reserve Your Place</button>':'<button class="btn btn--outline-dark btn--sm" disabled>Coming Soon</button>'}
        </div>`).join('')}
    </div>
    <div class="blockquote reveal" style="margin-top:var(--space-3xl)">When you select a cohort, you are not merely joining a timetable. You are choosing a season of intentional formation, where your relationship receives time, attention, and honour.</div>
  </div></section>`;
}

function renderResources() {
  const resources = [
    [icon('book','svg-icon--lg'),'Communication in Marriage','Learn how to speak truth with tenderness and listen with intention.','Article'],
    [icon('pencil','svg-icon--lg'),'Expectations Worksheet','A guided worksheet for couples to surface and align hidden expectations.','Download'],
    [icon('video','svg-icon--lg'),'Conflict Repair — Video Teaching','A 12-minute teaching on moving from hurt to restoration.','Video'],
    [icon('book','svg-icon--lg'),'Financial Stewardship for Couples','Principles for managing money as a unified household.','Article'],
    [icon('pencil','svg-icon--lg'),'Boundary-Setting Template','A practical template for navigating family boundaries with honour.','Download'],
    [icon('video','svg-icon--lg'),'What Covenant Really Means','A devotional teaching on the beauty and weight of covenant.','Video']
  ];
  return `
  <section class="hero" style="min-height:45vh">
    <div class="hero__content">
      <span class="hero__badge">Learning Resources</span>
      <h1><em>Resources</em></h1>
      <p class="hero__tagline">Selected materials to encourage, strengthen, and guide you through common relationship questions and family pressures.</p>
    </div>
  </section>
  <section class="section"><div class="container">
    <div class="grid grid-3">
      ${resources.map((r,i)=>`
        <div class="card reveal reveal--delay-${(i%3)+1}" style="cursor:pointer">
          <div class="card__badge">${r[3]}</div>
          <div style="font-size:2rem;margin-bottom:var(--space-md);color:var(--gold)">${r[0]}</div>
          <div class="card__title">${r[1]}</div>
          <div class="card__text">${r[2]}</div>
        </div>`).join('')}
    </div>
    <div class="reveal text-center" style="margin-top:var(--space-3xl);padding:var(--space-2xl);background:var(--cream);border-radius:var(--radius-xl)">
      <p style="color:var(--gray-600)">These materials are offered to illuminate the path. For a structured journey with measurable progress and certification, explore our programmes.</p>
      <button class="btn btn--primary" style="margin-top:var(--space-md)" onclick="navigateTo('programmes')">View Programmes →</button>
    </div>
  </div></section>`;
}

function renderVerify() {
  return `
  <section class="hero" style="min-height:45vh">
    <div class="hero__content">
      <span class="hero__badge">Certificate Integrity</span>
      <h1>Verify a <em>Certificate</em></h1>
      <p class="hero__tagline">FDI certificates are issued with a unique verification reference, because integrity matters.</p>
    </div>
  </section>
  <section class="section"><div class="container">
    <div class="verify-card reveal">
      <div style="color:var(--gold);margin-bottom:var(--space-md)">${icon('search','svg-icon--2xl')}</div>
      <h3>Enter Certificate Reference</h3>
      <p style="color:var(--gray-500);margin-bottom:var(--space-xl);font-size:0.92rem">A valid certificate will display the programme name and completion date.</p>
      <div class="form-group" style="text-align:left">
        <label class="form-label">Certificate ID</label>
        <input class="form-input" type="text" id="certIdInput" placeholder="e.g. FDI-2026-MF-00142" style="text-align:center;font-size:1.1rem;letter-spacing:0.05em">
      </div>
      <button class="btn btn--primary btn--lg" style="width:100%" onclick="verifyCert()">Verify Certificate</button>
      <p class="form-hint" style="margin-top:var(--space-md)">Demo IDs: FDI-2026-MF-00142 · FDI-2026-MF-00087 · FDI-2026-ME-00031</p>
      <div id="verifyResult"></div>
    </div>
  </div></section>`;
}

function renderContact() {
  return `
  <section class="hero" style="min-height:45vh">
    <div class="hero__content">
      <span class="hero__badge">Get in Touch</span>
      <h1>Contact <em>FDI</em></h1>
      <p class="hero__tagline">Whether you are enquiring about a programme, cohort dates, or partnerships — you are welcome to contact us.</p>
    </div>
  </section>
  <section class="section"><div class="container" style="max-width:900px">
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-2xl)">
      <div class="reveal">
        <h3>Send a Message</h3>
        <div style="margin-top:var(--space-lg)">
          <div class="form-group"><label class="form-label">Name</label><input class="form-input" placeholder="Your name"></div>
          <div class="form-group"><label class="form-label">Email</label><input class="form-input" type="email" placeholder="you@example.com"></div>
          <div class="form-group"><label class="form-label">Subject</label><input class="form-input" placeholder="Programme enquiry, partnership, etc."></div>
          <div class="form-group"><label class="form-label">Message</label><textarea class="form-input" placeholder="How can we help you?"></textarea></div>
          <button class="btn btn--primary btn--lg" style="width:100%">Send Message</button>
        </div>
      </div>
      <div class="reveal reveal--delay-2">
        <h3>Reach Us Directly</h3>
        <div style="margin-top:var(--space-lg);color:var(--gray-600)">
          <p style="margin-bottom:var(--space-lg)"><strong style="color:var(--navy)">Email</strong><br>info@familydynamics.co.za</p>
          <p style="margin-bottom:var(--space-lg)"><strong style="color:var(--navy)">Location</strong><br>Pretoria, South Africa</p>
          <p><strong style="color:var(--navy)">Website</strong><br>www.familydynamics.co.za</p>
        </div>
        <div class="boundary-statement">
          <div class="boundary-statement__title">${icon('warn','svg-icon--sm')} Pastoral Care Boundary</div>
          <div class="boundary-statement__text">FDI is a training institute and formation platform. While we offer guidance, we do not function as an emergency response service. If you are facing a crisis, abuse, or immediate danger, please seek urgent help through local emergency services.</div>
        </div>
      </div>
    </div>
  </div></section>

  <section class="section section--cream"><div class="container" style="max-width:750px">
    <div class="text-center reveal" style="margin-bottom:var(--space-2xl)"><span class="section-label">FAQ</span><h2>Frequently Asked Questions</h2></div>
    ${[
      ['How do I choose between self-paced and cohort learning?','Self-paced learning offers privacy and flexibility. Cohorts offer structure, guided rhythm, live touchpoints, and the support of walking a journey with others. Both pathways are designed to be substantive and dignified. Your choice should reflect your season, schedule, and the kind of support that will help you stay consistent.'],
      ['Do we receive one certificate per couple?','FDI can issue certificates in a way that honours the learning reality of couples. Where couples learn together, certificates may be issued per participant, or as a couple, depending on the programme configuration and how your enrolment is set up.'],
      ['Is FDI only for engaged couples?','FDI welcomes engaged couples, seriously dating couples, newlyweds, and married couples who want to strengthen their relationship. Some programmes are designed specifically for premarital preparation, while others serve marriage enrichment and family formation.'],
      ['How are cohort live sessions conducted?','Live sessions are conducted via video call, scheduled weekly during cohort season. They include teaching, Q&A, and guided reflection — creating a warm, connected learning community.'],
      ['Can churches partner with FDI?','Yes. FDI supports church partnerships with bulk seat purchasing, partner discounts, and facilitator training options. Contact us to discuss how FDI can serve your congregation.']
    ].map(f=>`
      <div class="faq-item reveal">
        <button class="faq-item__question">${f[0]}<span class="faq-item__icon">+</span></button>
        <div class="faq-item__answer"><div class="faq-item__answer-inner">${f[1]}</div></div>
      </div>`).join('')}
  </div></section>`;
}

// ============================================================
// CAMPUS PAGES (Requires Login)
// ============================================================

function requireLogin() {
  if (!state.isLoggedIn) { openModal('login'); return true; }
  return false;
}

function renderDashboard() {
  if (requireLogin()) return '<div style="height:100vh"></div>';
  return `
  <div class="dashboard"><div class="container">
    <div class="dashboard__header reveal">
      <div class="dashboard__welcome">Welcome back, <span>${state.user.name}</span></div>
      <div class="dashboard__subtitle">Continue your formation journey. Your next live session is in 3 days.</div>
    </div>
    <div class="dashboard__grid">
      <div>
        <h3 style="margin-bottom:var(--space-lg)">My Courses</h3>
        <div class="card reveal" style="cursor:pointer" onclick="navigateTo('course')">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:var(--space-md)">
            <div><div class="card__badge">IN PROGRESS</div><div class="card__title" style="font-size:1.15rem">Marriage Fitness: Premarital School</div></div>
            <div style="color:var(--gold)">${icon('ring','svg-icon--lg')}</div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:0.85rem;color:var(--gray-500);margin-bottom:var(--space-sm)"><span>Module 3 of 8</span><span>37% complete</span></div>
          <div class="progress"><div class="progress__fill" style="width:37%"></div></div>
          <p style="margin-top:var(--space-md);font-size:0.88rem;color:var(--gray-500)">Next: Module 3 — Conflict Resolution & Repair</p>
        </div>

        <h3 style="margin:var(--space-2xl) 0 var(--space-lg)">Announcements</h3>
        <div class="card reveal reveal--delay-1">
          <div style="display:flex;gap:var(--space-md);align-items:flex-start">
            <div style="color:var(--gold)">${icon('megaphone','svg-icon--lg')}</div>
            <div><div class="card__title" style="font-size:0.95rem">New Teaching Resource Added</div><div class="card__text">A supplementary video on "Setting Expectations" has been added to Module 2. Enjoy!</div><div style="font-size:0.78rem;color:var(--gray-400);margin-top:var(--space-sm)">2 days ago</div></div>
          </div>
        </div>
      </div>
      <div>
        <h3 style="margin-bottom:var(--space-lg)">Quick Actions</h3>
        <div style="display:flex;flex-direction:column;gap:var(--space-sm)">
          <button class="btn btn--outline-dark" style="width:100%;justify-content:flex-start" onclick="navigateTo('course')">${icon('books','svg-icon--sm')} Continue Learning</button>
          <button class="btn btn--outline-dark" style="width:100%;justify-content:flex-start" onclick="navigateTo('cohortroom')">${icon('chat','svg-icon--sm')} Cohort Room</button>
          <button class="btn btn--outline-dark" style="width:100%;justify-content:flex-start" onclick="navigateTo('certificates')">${icon('cert','svg-icon--sm')} My Certificates</button>
          <button class="btn btn--outline-dark" style="width:100%;justify-content:flex-start" onclick="navigateTo('account')">${icon('settings','svg-icon--sm')} Account Settings</button>
          <button class="btn btn--outline-dark" style="width:100%;justify-content:flex-start;color:var(--error)" onclick="doLogout()">${icon('logout','svg-icon--sm')} Sign Out</button>
        </div>

        <h3 style="margin:var(--space-2xl) 0 var(--space-lg)">Upcoming Sessions</h3>
        <div class="card reveal reveal--delay-2">
          <div style="display:flex;gap:var(--space-md);align-items:center;margin-bottom:var(--space-md)">
            <div class="cohort-card__date-box"><div class="cohort-card__date-day">25</div><div class="cohort-card__date-month">MAR</div></div>
            <div><div style="font-weight:600;font-size:0.92rem;color:var(--navy)">Live Q&A Session</div><div style="font-size:0.82rem;color:var(--gray-400)">Saturday, 10:00 AM SAST</div></div>
          </div>
          <button class="btn btn--primary btn--sm" style="width:100%">Join Session</button>
        </div>
      </div>
    </div>
  </div></div>`;
}

function renderCourse() {
  if (requireLogin()) return '<div style="height:100vh"></div>';
  const modules = [
    { title:'Communication & Love Languages', lessons:['The Art of Listening','Speaking Truth with Tenderness','Love Language Discovery'] },
    { title:'Setting Expectations Together', lessons:['Hidden Expectations Exercise','Aligning on Roles','Vision-Setting as a Couple'] },
    { title:'Conflict Resolution & Repair', lessons:['Understanding Conflict Styles','The Repair Conversation','Forgiveness & Rebuilding'] },
    { title:'Financial Stewardship & Unity', lessons:['Money Stories','Budgeting as Partners','Financial Goals & Giving'] }
  ];
  return `
  <div class="course-player">
    <aside class="course-sidebar" id="courseSidebar">
      <div class="course-sidebar__title">${icon('ring','svg-icon--sm')} Marriage Fitness</div>
      ${modules.map((m,mi)=>`
        <div class="module-group">
          <div class="module-group__title">Module ${mi+1}</div>
          ${m.lessons.map((l,li)=>`
            <div class="lesson-link ${mi===2&&li===0?'lesson-link--active':''}" onclick="this.closest('.course-sidebar').querySelectorAll('.lesson-link').forEach(x=>x.classList.remove('lesson-link--active'));this.classList.add('lesson-link--active')">
              <div class="lesson-link__check ${mi<2?'lesson-link__check--done':''}"></div>
              <span>${l}</span>
            </div>`).join('')}
        </div>`).join('')}
    </aside>
    <div class="course-content">
      <div style="display:flex;align-items:center;gap:var(--space-md);margin-bottom:var(--space-lg)">
        <button class="btn btn--sm btn--outline-dark" onclick="navigateTo('dashboard')">← Dashboard</button>
        <span style="font-size:0.85rem;color:var(--gray-400)">Module 3 · Lesson 1</span>
      </div>
      <h2 style="margin-bottom:var(--space-md)">Understanding Conflict Styles</h2>
      <div class="course-content__video"><div class="play-btn">▶</div></div>
      <div class="course-tabs">
        <div class="course-tab course-tab--active">Overview</div>
        <div class="course-tab">Reading</div>
        <div class="course-tab">Resources</div>
        <div class="course-tab">Discussion</div>
      </div>
      <div style="color:var(--gray-600);line-height:1.8">
        <p>Every couple develops patterns around conflict — some pursue, some withdraw, some escalate, some avoid. This lesson helps you identify your default pattern and your partner's, so that disagreements become opportunities for deeper understanding rather than cycles of hurt.</p>
        <h4 style="margin:var(--space-xl) 0 var(--space-sm)">Learning Objectives</h4>
        <ul style="list-style:disc;padding-left:var(--space-xl);color:var(--gray-600)">
          <li>Identify your personal conflict style</li>
          <li>Understand your partner's triggers and responses</li>
          <li>Learn the "pause and name" technique for de-escalation</li>
          <li>Practice a structured repair conversation</li>
        </ul>
        <h4 style="margin:var(--space-xl) 0 var(--space-sm)">Downloadable Resources</h4>
        <div style="display:flex;gap:var(--space-md);flex-wrap:wrap;margin-top:var(--space-sm)">
          <div class="card" style="flex:1;min-width:200px;cursor:pointer"><div style="color:var(--gold);margin-bottom:var(--space-sm)">${icon('pencil','svg-icon--lg')}</div><div style="font-weight:600;font-size:0.88rem">Conflict Styles Worksheet</div><div style="font-size:0.78rem;color:var(--gray-400)">PDF · 2 pages</div></div>
          <div class="card" style="flex:1;min-width:200px;cursor:pointer"><div style="color:var(--gold);margin-bottom:var(--space-sm)">${icon('book','svg-icon--lg')}</div><div style="font-weight:600;font-size:0.88rem">Workbook Chapter 3</div><div style="font-size:0.78rem;color:var(--gray-400)">PDF · 8 pages</div></div>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;margin-top:var(--space-2xl);padding-top:var(--space-xl);border-top:1px solid var(--gray-100)">
        <button class="btn btn--outline-dark">← Previous Lesson</button>
        <button class="btn btn--primary">Mark Complete & Next →</button>
      </div>
    </div>
  </div>`;
}

function renderCohortRoom() {
  if (requireLogin()) return '<div style="height:100vh"></div>';
  return `
  <div style="padding-top:calc(var(--nav-height)+var(--space-xl));min-height:100vh;background:var(--gray-50)"><div class="container" style="max-width:800px">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--space-xl)">
      <div><button class="btn btn--sm btn--outline-dark" onclick="navigateTo('dashboard')" style="margin-bottom:var(--space-sm)">← Dashboard</button><h2>April 2026 Cohort Room</h2><p style="color:var(--gray-500);font-size:0.9rem">Marriage Fitness: Premarital School · 14 members</p></div>
    </div>
    <div class="thread thread__pinned reveal">
      <div class="thread__pin-badge">${icon('pin','svg-icon--sm')} Pinned Prompt</div>
      <div class="thread__header" style="margin-top:var(--space-sm)"><div class="thread__avatar">PR</div><div><div class="thread__author">Pastor Rudzani</div><div class="thread__time">Pinned · Week 3</div></div></div>
      <div class="thread__body"><strong>Reflection question:</strong> Think about a recent disagreement with your partner. What did you learn about your own conflict style? Share one thing you want to do differently — not to impress, but to grow.</div>
    </div>
    ${[
      ['TN','Thabiso N.','3 hours ago','I realised I tend to withdraw when things get intense. This week\'s lesson helped me see that my silence feels like rejection to my partner. Working on staying present even when it\'s hard.'],
      ['ML','Mpho L.','Yesterday','The conflict styles worksheet was so eye-opening! We filled it out together and had the most honest conversation about how we each handle tension. Grateful for this space.'],
      ['KD','Keitumetse D.','2 days ago','Can anyone share tips on how to use the "pause and name" technique in real time? We tried it but kept forgetting mid-argument.']
    ].map(t=>`
      <div class="thread reveal">
        <div class="thread__header"><div class="thread__avatar">${t[0]}</div><div><div class="thread__author">${t[1]}</div><div class="thread__time">${t[2]}</div></div></div>
        <div class="thread__body">${t[3]}</div>
      </div>`).join('')}
    <div style="margin-top:var(--space-xl)">
      <textarea class="form-input" placeholder="Share your reflection or reply to the conversation..." style="min-height:80px"></textarea>
      <button class="btn btn--primary" style="margin-top:var(--space-md)">Post</button>
    </div>
  </div></div>`;
}

function renderCertificates() {
  if (requireLogin()) return '<div style="height:100vh"></div>';
  return `
  <div style="padding-top:calc(var(--nav-height)+var(--space-xl));min-height:100vh;background:var(--gray-50)"><div class="container">
    <button class="btn btn--sm btn--outline-dark" onclick="navigateTo('dashboard')" style="margin-bottom:var(--space-lg)">← Dashboard</button>
    <h2 style="margin-bottom:var(--space-xl)">My Certificates & Transcripts</h2>
    <div class="grid grid-2">
      <div class="cert-card reveal">
        <div class="cert-card__preview"><div class="cert-card__preview-inner"><div class="cert-card__preview-logo">Family Dynamics Institute</div><div style="font-size:0.75rem;color:rgba(245,240,232,0.5);margin:var(--space-sm) 0">Certificate of Completion</div><div class="cert-card__preview-title">Marriage Fitness:<br>Premarital School</div></div></div>
        <div class="cert-card__body"><div style="font-size:0.85rem;color:var(--gray-500);margin-bottom:var(--space-sm)">Completed: <strong>15 March 2026</strong></div><div style="font-size:0.82rem;color:var(--gray-400)">Ref: FDI-2026-MF-00142</div><button class="btn btn--primary btn--sm" style="margin-top:var(--space-md);width:100%">Download PDF</button></div>
      </div>
      <div class="card reveal reveal--delay-1" style="display:flex;align-items:center;justify-content:center;min-height:300px;border-style:dashed;border-color:var(--gray-200)">
        <div class="text-center" style="color:var(--gray-400)"><div style="color:var(--gold);margin-bottom:var(--space-md)">${icon('grad','svg-icon--2xl')}</div><p>Complete more programmes<br>to earn additional certificates</p><button class="btn btn--outline-dark btn--sm" style="margin-top:var(--space-md)" onclick="navigateTo('programmes')">Browse Programmes</button></div>
      </div>
    </div>
  </div></div>`;
}

function renderAccount() {
  if (requireLogin()) return '<div style="height:100vh"></div>';
  return `
  <div style="padding-top:calc(var(--nav-height)+var(--space-xl));min-height:100vh;background:var(--gray-50)"><div class="container" style="max-width:750px">
    <button class="btn btn--sm btn--outline-dark" onclick="navigateTo('dashboard')" style="margin-bottom:var(--space-lg)">← Dashboard</button>
    <h2 style="margin-bottom:var(--space-xl)">Account Settings</h2>
    <div class="account-section reveal">
      <div class="account-section__title">Profile Information</div>
      <div class="form-group"><label class="form-label">Full Name</label><input class="form-input" value="${state.user?.name || 'Rudzani'}"></div>
      <div class="form-group"><label class="form-label">Email</label><input class="form-input" value="${state.user?.email || 'student@fdi.co.za'}"></div>
      <div class="form-group"><label class="form-label">Phone</label><input class="form-input" value="+27 83 000 0000"></div>
      <button class="btn btn--primary">Save Changes</button>
    </div>
    <div class="account-section reveal reveal--delay-1">
      <div class="account-section__title">Billing History</div>
      <div class="billing-row"><div><div style="font-weight:600;font-size:0.92rem;color:var(--navy)">Marriage Fitness: Cohort</div><div style="font-size:0.82rem;color:var(--gray-400)">14 Feb 2026</div></div><div style="text-align:right"><div class="billing-row__amount">R 2,400.00</div><span class="billing-row__status">Paid</span></div></div>
    </div>
    <button class="btn btn--outline-dark" style="color:var(--error);border-color:var(--error)" onclick="doLogout()">Sign Out</button>
  </div></div>`;
}

// ---- Init ----
window.addEventListener('hashchange', () => {
  const hash = window.location.hash.replace('#', '') || 'home';
  state.currentPage = hash;
  renderPage();
});

window.addEventListener('scroll', () => {
  document.getElementById('mainNav').classList.toggle('nav--scrolled', window.scrollY > 10);
});

// Click outside modal to close
document.getElementById('authModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal('authModal');
});

// Boot
const initHash = window.location.hash.replace('#', '') || 'home';
state.currentPage = initHash;
renderPage();
