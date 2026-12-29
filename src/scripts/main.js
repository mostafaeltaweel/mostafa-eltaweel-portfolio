/**
 * Mostafa Eltaweel — SSOT Portfolio Interactions
 * Reads strictly from compiled #portfolio-data JSON (zero drift, zero fabricated metrics).
 */

document.addEventListener('DOMContentLoaded', () => {
  const dataEl = document.getElementById('portfolio-data');
  const PORTFOLIO = dataEl ? JSON.parse(dataEl.textContent) : { projects: [] };
  const projectMap = new Map(PORTFOLIO.projects.map(p => [p.id, p]));

  // TIER 1 FILTERING
  const filterBtns = document.querySelectorAll('#projects .filter-btn');
  const coreCards = document.querySelectorAll('#projects .project-card[data-tier="core"]');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const val = btn.getAttribute('data-filter');
      coreCards.forEach(card => {
        const match = val === 'all' || card.getAttribute('data-category') === val;
        card.style.display = match ? '' : 'none';
      });
    });
  });

  // VIDEO MODAL
  const videoModal = document.getElementById('video-modal');
  const videoPlayer = document.getElementById('modal-video-player');
  const closeVideoBtn = document.getElementById('video-modal-close');
  const videoModalTitle = document.getElementById('video-modal-title');
  const videoModalDesc = document.getElementById('video-modal-desc');

  function openVideoModal(src, title = 'Project Walkthrough', desc = '') {
    if (!videoModal || !videoPlayer) return;
    videoPlayer.src = src;
    if (videoModalTitle) videoModalTitle.textContent = title;
    if (videoModalDesc) videoModalDesc.textContent = desc;
    videoModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    videoPlayer.play().catch(() => {});
  }

  function closeVideoModal() {
    if (!videoModal || !videoPlayer) return;
    videoPlayer.pause();
    videoPlayer.removeAttribute('src');
    videoModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', e => {
    const vBtn = e.target.closest('[data-video-target]');
    if (!vBtn) return;
    e.preventDefault();
    const card = vBtn.closest('.project-card');
    const title = card?.querySelector('.project-title')?.textContent || 'Project Walkthrough';
    closeCaseModal();
    openVideoModal(vBtn.getAttribute('data-video-target'), title);
  });

  if (closeVideoBtn) closeVideoBtn.addEventListener('click', closeVideoModal);
  if (videoModal) videoModal.addEventListener('click', e => { if (e.target === videoModal) closeVideoModal(); });

  // CASE STUDY MODAL (5-STEP EXECUTIVE PITCH)
  const caseModal = document.getElementById('case-modal');
  const closeCaseBtn = document.getElementById('case-modal-close');
  const caseCategoryEl = document.getElementById('case-category');
  const caseTitleEl = document.getElementById('case-title');
  const caseHookEl = document.getElementById('case-hook');
  const caseProblemEl = document.getElementById('case-problem');
  const caseSolutionEl = document.getElementById('case-solution');
  const caseValueEl = document.getElementById('case-value');
  const caseCtaEl = document.getElementById('case-cta');
  const caseOutcomeEl = document.getElementById('case-outcome');
  const caseLinksEl = document.getElementById('case-links');
  const langToggleBtn = document.getElementById('lang-toggle');
  const caseLangToggleBtn = document.getElementById('case-lang-toggle');
  let currentLang = 'en';
  let activeCaseId = null;

  function translateBtnLabel(enLabel, lang) {
    if (lang !== 'ar') return enLabel;
    const map = PORTFOLIO.i18n?.ar?.ui?.buttonLabels || {};
    return map[enLabel] || enLabel;
  }

  function renderCaseModalContent(id) {
    const project = projectMap.get(id);
    if (!project || !caseModal) return;
    const ar = currentLang === 'ar';
    const cs = project.caseStudy || {};
    const arData = project.ar || {};
    const pitch = ar && arData.pitch ? arData.pitch : (cs.pitch || {});
    const ui = PORTFOLIO.i18n?.[currentLang]?.ui || {};

    if (caseCategoryEl) caseCategoryEl.textContent = (ar && arData.category) || cs.category || '';
    if (caseTitleEl) caseTitleEl.textContent = (ar && arData.title) || project.title || '';
    if (caseHookEl) caseHookEl.textContent = pitch.hook || (ar && arData.summary) || project.summary || '';
    if (caseProblemEl) caseProblemEl.textContent = pitch.problem || cs.problem || '';
    if (caseSolutionEl) caseSolutionEl.textContent = pitch.solution || cs.approach || '';
    if (caseValueEl) caseValueEl.textContent = pitch.value || '';
    if (caseCtaEl) caseCtaEl.textContent = pitch.cta || '';
    if (caseOutcomeEl) caseOutcomeEl.textContent = (ar && arData.outcome) || cs.outcome || '';

    if (caseLinksEl) {
      const linkHtml = (cs.links || []).map(link => {
        const lbl = translateBtnLabel(link.label, currentLang);
        if (link.action === 'video') {
          return `<button type="button" class="btn-card-primary" data-video-target="${link.videoSrc}">▶ ${lbl}</button>`;
        }
        const cls = link.primary ? 'btn-card-primary' : 'btn-card-glass';
        const dl = link.download ? 'download' : '';
        const ext = link.external ? 'target="_blank" rel="noopener noreferrer"' : '';
        return `<a href="${link.url}" ${dl} ${ext} class="${cls}">${lbl} ↗</a>`;
      }).join('');
      const waBase = (PORTFOLIO.contact && PORTFOLIO.contact.whatsapp) || 'https://wa.me/201112611898';
      const waText = ar
        ? `أهلاً مصطفى، اطّلعت على دراسة حالة ${project.title} وحابب أناقش بناء حل مشابه لشركتنا.`
        : `Hi Mostafa, I reviewed your ${project.title} case study and want to discuss building a similar solution for our business.`;
      const waBtnLabel = ui.discussWhatsapp || 'Discuss Similar Build (WhatsApp) ↗';
      const waBtn = `<a href="${waBase}?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener noreferrer" class="btn-card-whatsapp">${waBtnLabel}</a>`;
      caseLinksEl.innerHTML = linkHtml + waBtn;
    }
  }

  function openCaseModal(id) {
    if (!projectMap.has(id) || !caseModal) return;
    activeCaseId = id;
    renderCaseModalContent(id);
    caseModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeCaseModal() {
    if (!caseModal) return;
    caseModal.classList.remove('active');
    activeCaseId = null;
    document.body.style.overflow = '';
  }

  function updateToggleButton(btn, lang) {
    if (!btn) return;
    const isAr = lang === 'ar';
    btn.setAttribute('aria-pressed', String(isAr));
    btn.setAttribute('aria-label', isAr ? 'Switch language to English' : 'Switch language to Arabic');
    btn.querySelectorAll('[data-lang-opt]').forEach(span => {
      span.classList.toggle('active', span.getAttribute('data-lang-opt') === lang);
    });
  }

  function setLanguage(lang, persist = true) {
    const next = lang === 'ar' ? 'ar' : 'en';
    currentLang = next;
    document.documentElement.lang = next;
    document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
    updateToggleButton(langToggleBtn, next);
    updateToggleButton(caseLangToggleBtn, next);

    const pack = PORTFOLIO.i18n?.[next];
    if (pack) {
      const ui = pack.ui || {};
      const lookup = key => (key in pack ? pack[key] : ui[key]);

      document.querySelectorAll('[data-i18n]').forEach(el => {
        const val = lookup(el.getAttribute('data-i18n'));
        if (typeof val === 'string') el.textContent = val;
      });
      document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const val = lookup(el.getAttribute('data-i18n-html'));
        if (typeof val === 'string') el.innerHTML = val;
      });

      document.querySelectorAll('[data-metric-idx]').forEach(el => {
        const m = pack.heroMetrics?.[Number(el.getAttribute('data-metric-idx'))];
        if (!m) return;
        const strong = el.querySelector('strong');
        const span = el.querySelector('span');
        if (strong) strong.textContent = m.value;
        if (span) span.textContent = m.label;
      });

      document.querySelectorAll('[data-service-idx]').forEach(el => {
        const s = pack.services?.[Number(el.getAttribute('data-service-idx'))];
        if (!s) return;
        const h3 = el.querySelector('h3');
        const p = el.querySelector('p');
        if (h3) h3.textContent = s.title;
        if (p) p.textContent = s.summary;
      });

      document.querySelectorAll('[data-exp-idx]').forEach(el => {
        const e = pack.experience?.[Number(el.getAttribute('data-exp-idx'))];
        if (!e) return;
        const role = el.querySelector('.timeline-role');
        const company = el.querySelector('.timeline-company');
        const period = el.querySelector('.timeline-period');
        const list = el.querySelector('.timeline-list');
        if (role) role.textContent = e.role;
        if (company) company.textContent = e.company;
        if (period) period.textContent = e.period;
        if (list && Array.isArray(e.bullets)) {
          list.innerHTML = '';
          e.bullets.forEach(b => {
            const li = document.createElement('li');
            li.textContent = b;
            list.appendChild(li);
          });
        }
      });

      document.querySelectorAll('[data-cred-idx]').forEach(el => {
        const c = pack.credentials?.[Number(el.getAttribute('data-cred-idx'))];
        if (!c) return;
        const h4 = el.querySelector('h4');
        const issuer = el.querySelector('.edu-cert-issuer');
        const badge = el.querySelector('.edu-cert-badge');
        if (h4) h4.textContent = c.title;
        if (issuer) issuer.textContent = c.issuer;
        if (badge) badge.textContent = c.badge;
      });

      document.querySelectorAll('[data-project-id]').forEach(card => {
        const proj = projectMap.get(card.getAttribute('data-project-id'));
        if (!proj) return;
        const src = next === 'ar' && proj.ar ? proj.ar : proj;
        const cat = card.querySelector('.project-category');
        const pillText = card.querySelector('.pill-text');
        const title = card.querySelector('.project-title');
        const summary = card.querySelector('.project-summary-exec');
        if (cat) cat.textContent = src.eyebrow;
        if (pillText) pillText.textContent = src.impactBadge;
        if (title) title.textContent = src.title;
        if (summary) summary.textContent = src.summary;

        const hudExpand = card.querySelector('[data-hud-expand]');
        if (hudExpand && ui.fullDemoHud) hudExpand.textContent = ui.fullDemoHud;

        card.querySelectorAll('[data-en-label]').forEach(btn => {
          const enLbl = btn.getAttribute('data-en-label');
          const translated = translateBtnLabel(enLbl, next);
          const lblSpan = btn.querySelector('.btn-lbl');
          if (lblSpan) lblSpan.textContent = translated;
          else btn.textContent = translated;
        });
      });
    }

    if (activeCaseId) renderCaseModalContent(activeCaseId);
    if (persist) {
      try { localStorage.setItem('portfolio_lang', next); } catch { /* ignore storage restrictions */ }
    }
  }

  langToggleBtn?.addEventListener('click', () => setLanguage(currentLang === 'en' ? 'ar' : 'en'));
  caseLangToggleBtn?.addEventListener('click', () => setLanguage(currentLang === 'en' ? 'ar' : 'en'));

  try {
    const savedLang = localStorage.getItem('portfolio_lang');
    if (savedLang === 'ar') setLanguage('ar', false);
  } catch { /* ignore storage restrictions */ }

  document.addEventListener('click', e => {
    const cBtn = e.target.closest('[data-case-target]');
    if (!cBtn) return;
    e.preventDefault();
    openCaseModal(cBtn.getAttribute('data-case-target'));
  });

  if (closeCaseBtn) closeCaseBtn.addEventListener('click', closeCaseModal);
  if (caseModal) caseModal.addEventListener('click', e => { if (e.target === caseModal) closeCaseModal(); });

  // MOBILE NAV
  const mobileToggle = document.getElementById('mobile-toggle');
  const siteNav = document.getElementById('site-nav');
  if (mobileToggle && siteNav) {
    mobileToggle.addEventListener('click', () => siteNav.classList.toggle('mobile-open'));
    document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => siteNav.classList.remove('mobile-open')));
  }

  // 3D AVATAR TILT
  const avatarRing = document.getElementById('hero-avatar-ring');
  if (avatarRing) {
    avatarRing.addEventListener('mousemove', e => {
      const r = avatarRing.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const rx = ((y - r.height / 2) / (r.height / 2)) * -12;
      const ry = ((x - r.width / 2) / (r.width / 2)) * 12;
      avatarRing.style.setProperty('--mouse-x', `${(x / r.width) * 100}%`);
      avatarRing.style.setProperty('--mouse-y', `${(y / r.height) * 100}%`);
      avatarRing.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.03)`;
    });
    avatarRing.addEventListener('mouseleave', () => {
      avatarRing.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
    });
  }

  // AMBIENT LIVE PREVIEW VIDEOS (pause offscreen / honor reduced motion)
  const previewVideos = document.querySelectorAll('.project-thumb-video');
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (previewVideos.length) {
    if (reduceMotion) {
      previewVideos.forEach(v => {
        v.removeAttribute('autoplay');
        v.pause();
      });
    } else if ('IntersectionObserver' in window) {
      const vidObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          const vid = entry.target;
          if (entry.isIntersecting) {
            vid.muted = true;
            vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        });
      }, { threshold: 0.2 });
      previewVideos.forEach(v => vidObserver.observe(v));
    }
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeVideoModal();
      closeCaseModal();
    }
  });
});
