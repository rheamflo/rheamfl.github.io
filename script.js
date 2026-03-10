// ============================================
//  RHEA FLORES — PORTFOLIO  |  script.js
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  const NAV_HEIGHT = 68;

  // ── Smooth scroll utility ──
  function scrollToSection(id) {
    const target = document.getElementById(id);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  // ── Scroll progress bar ──
  const progressBar = document.getElementById('progress-bar');
  const updateProgress = () => {
    const scrollTop  = window.scrollY;
    const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (docHeight > 0 ? (scrollTop / docHeight) * 100 : 0) + '%';
  };

  // ── Sticky nav shadow ──
  const nav = document.querySelector('nav');
  const handleNav = () => nav.classList.toggle('scrolled', window.scrollY > 40);

  // ── Back to top ──
  const backBtn = document.getElementById('back-to-top');
  backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  const handleBackBtn = () => backBtn.classList.toggle('visible', window.scrollY > 400);

  // ── ALL anchor links → smooth scroll ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      scrollToSection(href.slice(1));
    });
  });

  // ── Mobile menu ──
  const hamburger  = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  // ── Section header click → scroll to body ──
  document.querySelectorAll('.section-header').forEach(header => {
    const sectionId = header.closest('section')?.getAttribute('id');
    if (!sectionId) return;
    header.style.cursor = 'pointer';
    header.setAttribute('role', 'button');
    header.setAttribute('aria-label', `Jump to ${sectionId} section`);
    header.addEventListener('click', () => {
      const body = header.nextElementSibling;
      if (body) {
        const top = body.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT - 12;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ── Active nav + sidebar dot highlighting ──
  const sections   = [...document.querySelectorAll('section[id]')];
  const navLinks   = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const dotLinks   = [...document.querySelectorAll('.sidenav-dot')];

  const setActive = () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 140) current = s.id;
    });

    navLinks.forEach(a => {
      a.classList.toggle('nav-active', a.getAttribute('href') === '#' + current);
    });

    dotLinks.forEach(d => {
      d.classList.toggle('dot-active', d.dataset.target === current);
      d.querySelector('.dot-label').style.opacity =
        d.dataset.target === current ? '1' : '';
    });
  };

  // ── Experience tabs ──
  const tabs   = document.querySelectorAll('.exp-tab');
  const panels = document.querySelectorAll('.exp-panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t   => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('panel-' + tab.dataset.tab).classList.add('active');
    });
  });

  // ── Scroll reveal ──
  const revealEls = document.querySelectorAll('.reveal');
  const revealElements = () => {
    revealEls.forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight - 80)
        el.classList.add('visible');
    });
  };

  // ── Combined scroll listener ──
  window.addEventListener('scroll', () => {
    updateProgress();
    handleNav();
    handleBackBtn();
    revealElements();
    setActive();
  }, { passive: true });

  // Initial calls
  revealElements();
  setActive();

  // ── Skill chip glow ──
  document.querySelectorAll('.skill-chip').forEach(chip => {
    chip.addEventListener('mouseenter', () => chip.style.boxShadow = '0 4px 16px rgba(201,80,109,0.18)');
    chip.addEventListener('mouseleave', () => chip.style.boxShadow = '');
  });

  // ── Typing effect ──
  const roleEl = document.querySelector('.hero-role');
  if (roleEl) {
    const roles = ['IT Specialist & Project Manager','UX/UI Design Enthusiast','Agile Product Thinker','Digital Accessibility Advocate'];
    let ri = 0, ci = 0, deleting = false, paused = false;
    const type = () => {
      const cur = roles[ri];
      if (!deleting) {
        roleEl.textContent = cur.slice(0, ++ci);
        if (ci === cur.length) { paused = true; setTimeout(() => { paused = false; deleting = true; type(); }, 2400); return; }
      } else {
        roleEl.textContent = cur.slice(0, --ci);
        if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
      }
      if (!paused) setTimeout(type, deleting ? 45 : 75);
    };
    setTimeout(type, 1400);
  }

  // ── Project card tilt ──
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width  - 0.5) * 8;
      const y = ((e.clientY - r.top)  / r.height - 0.5) * 8;
      card.style.cssText += `transform:translateY(-5px) rotateX(${-y}deg) rotateY(${x}deg);transition:transform 0.1s ease;`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; card.style.transition = ''; });
  });

  // ── Cursor glow ──
  if (window.matchMedia('(pointer: fine)').matches) {
    const glow = Object.assign(document.createElement('div'), { id: 'cursor-glow' });
    Object.assign(glow.style, { position:'fixed', width:'280px', height:'280px', borderRadius:'50%', background:'radial-gradient(circle, rgba(240,160,184,0.12) 0%, transparent 70%)', pointerEvents:'none', zIndex:'0', transform:'translate(-50%,-50%)', transition:'left 0.25s ease, top 0.25s ease' });
    document.body.appendChild(glow);
    document.addEventListener('mousemove', e => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; });
  }

});
