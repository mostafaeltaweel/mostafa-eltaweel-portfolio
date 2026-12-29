import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readJson = rel => JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));
const readText = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

const icons = {
  bolt: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  scale: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="3" x2="12" y2="21"/><path d="M5 7h14"/><path d="M3 13l2-6 2 6a3 3 0 0 1-4 0z"/><path d="M17 13l2-6 2 6a3 3 0 0 1-4 0z"/><path d="M8 21h8"/></svg>',
  layers: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  target: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>',
  database: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
  external: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="flex-shrink:0;color:var(--text-muted);margin-top:2px;"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
  play: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
  degree: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>'
};

const marqueeIcons = [icons.layers, icons.search, icons.target, icons.bolt, icons.database];

function renderAction(a, projectId) {
  const cls = a.primary ? 'btn-card-primary' : 'btn-card-glass';
  const lblAttr = `data-en-label="${esc(a.label)}"`;
  if (a.action === 'case') return `<button type="button" class="${cls}" data-case-target="${esc(projectId)}" ${lblAttr}>${esc(a.label)}</button>`;
  if (a.action === 'video') return `<button type="button" class="${cls}" data-video-target="${esc(a.videoSrc)}" ${lblAttr}>${icons.play}<span class="btn-lbl">${esc(a.label)}</span></button>`;
  const attrs = [`href="${esc(a.url)}"`, a.download ? 'download' : '', a.external ? 'target="_blank" rel="noopener noreferrer"' : '', `class="${cls}"`, lblAttr].filter(Boolean).join(' ');
  return `<a ${attrs}>${esc(a.label)}</a>`;
}

function renderProjectCard(p) {
  const classes = ['project-card', p.featured ? 'featured-flagship' : '', p.tier === 'enterprise' ? 'enterprise-card' : ''].filter(Boolean).join(' ');
  const hasLiveVideo = Boolean(p.previewVideo);
  const mediaHtml = hasLiveVideo
    ? `<video class="project-thumb project-thumb-video" src="${esc(p.previewVideo)}" poster="${esc(p.image)}" autoplay muted loop playsinline preload="metadata" style="object-position:${esc(p.previewVideoPosition || 'center center')};" aria-label="${esc(p.imageAlt)}"></video>
    <span class="video-hud-pill"><span class="pill-dot"></span>${esc(p.previewBadge || 'Live Demo')}</span>
    <button type="button" class="video-hud-expand" data-video-target="${esc(p.video || p.previewVideo)}" data-hud-expand aria-label="Watch full demo for ${esc(p.title)}">▶ Full Demo</button>`
    : `<img src="${esc(p.image)}" alt="${esc(p.imageAlt)}" class="project-thumb" loading="${p.featured ? 'eager' : 'lazy'}">
    ${p.video ? `<button type="button" class="video-play-btn" data-video-target="${esc(p.video)}" aria-label="Play walkthrough for ${esc(p.title)}">▶</button>` : ''}`;
  const filterCat = p.filterCategory || (p.tech.some(t => /pytorch|cnn|efficientnet|trocr/i.test(t)) ? 'cv-ml' : 'agentic');
  return `<article class="${classes}" data-category="${esc(filterCat)}" data-tier="${esc(p.tier)}" data-project-id="${esc(p.id)}" id="project-${esc(p.id)}">
  <div class="project-thumb-wrap${hasLiveVideo ? ' has-live-video' : ''}">
    ${mediaHtml}
  </div>
  <div class="project-body">
    <div class="project-meta-row">
      <span class="project-category">${esc(p.eyebrow)}</span>
      <span class="project-status-pill"><span class="pill-dot"></span><span class="pill-text">${esc(p.impactBadge)}</span></span>
    </div>
    <h3 class="project-title">${esc(p.title)}</h3>
    <p class="project-summary-exec">${esc(p.summary)}</p>
    <div class="project-tech-tags">${p.tech.slice(0, 4).map(t => `<span class="tech-tag">${esc(t)}</span>`).join('')}</div>
    <div class="project-actions">${p.actions.map(a => renderAction(a, p.id)).join('\n')}</div>
  </div>
</article>`;
}

function renderCredentialCard(c, idx) {
  const iconHtml = c.isDegree
    ? `<div class="edu-cert-icon degree-icon">${icons.degree}</div>`
    : `<div class="edu-cert-icon"><img src="${esc(c.logo)}" alt="${esc(c.logoAlt)}" loading="lazy"></div>`;
  const inner = `${iconHtml}<div class="edu-cert-info"><div class="edu-cert-top"><h4>${esc(c.title)}</h4>${c.url ? icons.external : ''}</div><div class="edu-cert-issuer">${esc(c.issuer)}</div><span class="edu-cert-badge">${esc(c.badge)}</span></div>`;
  return c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer" class="edu-cert-card" data-cred-idx="${idx}" title="Verify ${esc(c.title)}">${inner}</a>` : `<div class="edu-cert-card" data-cred-idx="${idx}">${inner}</div>`;
}

function build() {
  const profile = readJson('src/data/profile.json');
  const allProjects = readJson('src/data/projects.json');

  const seen = new Set();
  for (const p of allProjects) {
    if (!/^[a-z0-9-]+$/.test(p.id) || seen.has(p.id)) throw new Error(`Invalid/duplicate id: ${p.id}`);
    seen.add(p.id);
    if (!['core', 'enterprise'].includes(p.tier)) throw new Error(`Invalid tier on ${p.id}`);
    if (!p.summary || !p.impactBadge) throw new Error(`Missing executive summary/impactBadge on ${p.id}`);
    if (p.visible !== false) {
      const pitch = p.caseStudy?.pitch;
      for (const k of ['hook', 'problem', 'solution', 'value', 'cta']) {
        if (!pitch || !pitch[k] || !String(pitch[k]).trim()) {
          throw new Error(`Missing caseStudy.pitch.${k} on visible project ${p.id}`);
        }
      }
      if (!p.ar || !p.ar.title || !p.ar.summary || !p.ar.outcome || !p.ar.pitch) {
        throw new Error(`Missing Arabic translation on visible project ${p.id}`);
      }
      for (const k of ['hook', 'problem', 'solution', 'value', 'cta']) {
        if (!p.ar.pitch[k] || !String(p.ar.pitch[k]).trim()) {
          throw new Error(`Missing ar.pitch.${k} on visible project ${p.id}`);
        }
      }
    }
  }

  // Filter strictly to production-ready visible projects (keeps staged WIP like rxhand-ai hidden!)
  const visible = allProjects.filter(p => p.visible !== false);
  const coreProjects = visible.filter(p => p.tier === 'core');
  const enterpriseProjects = visible.filter(p => p.tier === 'enterprise');

  const heroMetricsHtml = profile.heroMetrics.map((m, i) => `<div class="proof-pill" data-metric-idx="${i}"><strong>${esc(m.value)}</strong><span>${esc(m.label)}</span></div>`).join('\n');
  const servicesHtml = profile.services.map((s, i) => `<div class="deliver-card" data-service-idx="${i}"><div class="cat-icon-box">${icons[s.icon] || icons.bolt}</div><h3>${esc(s.title)}</h3><p>${esc(s.summary)}</p><div class="cat-tags-cloud">${s.tags.map(t => `<span class="peaceful-tag">${esc(t)}</span>`).join('')}</div></div>`).join('\n');
  const marqueeItems = profile.marquee.map((label, i) => `<div class="mq-skill-item">${marqueeIcons[i % marqueeIcons.length]}<span>${esc(label)}</span></div>`).join('\n');
  const expHtml = profile.experience.map((e, i) => `<div class="timeline-entry" data-exp-idx="${i}"><span class="timeline-dot"></span><div class="timeline-card"><div class="timeline-header"><div><h3 class="timeline-role">${esc(e.role)}</h3><div class="timeline-company">${esc(e.company)}</div></div><div class="timeline-period">${esc(e.period)}</div></div><ul class="timeline-list">${e.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul></div></div>`).join('\n');
  const credsHtml = profile.credentials.map((c, i) => renderCredentialCard(c, i)).join('\n');

  const enUi = {
    skipLink: 'Skip to main content',
    navServices: 'Services',
    navProjects: 'AI Products',
    navEnterprise: 'SaaS & BI',
    navExperience: 'Experience',
    navCredentials: 'Credentials',
    navResume: 'Resume (PDF)',
    navWhatsapp: 'WhatsApp',
    heroViewWork: 'View Live Work',
    heroDownloadCv: 'Download CV',
    socialEmail: 'Email',
    socialWhatsapp: 'WhatsApp',
    socialLinkedin: 'LinkedIn',
    socialGithub: 'GitHub',
    servicesTag: 'Business Value',
    servicesTitle: 'What I Build for Teams',
    servicesDesc: 'Clear, reliable systems designed for real users — never fragile demos.',
    projectsTag: 'Featured AI Work',
    projectsTitle: 'Live AI Products & Automation',
    projectsDesc: 'Click any live demo to try it yourself, or open <strong>Details</strong> for full architecture &amp; test metrics.',
    filterAll: `All AI Work (${coreProjects.length})`,
    filterAgentic: 'AI Agents & RAG',
    filterCv: 'Deep Learning & CV',
    enterpriseTag: 'Production Depth',
    enterpriseTitle: 'Enterprise SaaS, Analytics & Product',
    enterpriseDesc: 'Proven software engineering, database design, and Microsoft-certified BI beyond standalone AI apps.',
    expTag: 'Background',
    expTitle: 'Experience & Credentials',
    expDesc: 'AI engineering, multi-tenant SaaS, ERP troubleshooting, and verified Microsoft, Google & IBM credentials.',
    eduHeading: 'Licenses, Certifications & Education',
    contactTag: "Let's Talk",
    contactTitle: 'Need an AI Engineer Who Ships?',
    contactDesc: `Available for <strong>AI Engineering, Agentic AI, RAG &amp; Python Automation</strong> roles — ${esc(profile.contact.location)}.`,
    contactWhatsapp: 'Chat on WhatsApp',
    footerCopy: `© 2026 ${profile.name} — ${profile.headline}.`,
    pitchHook: 'Hook',
    pitchProblem: '01 · Problem',
    pitchSolution: '02 · Solution',
    pitchValue: '03 · Business Value & How It Pays Back',
    pitchCta: '04 · Next Step (CTA)',
    pitchProof: 'Verified Metrics & Scope Limits',
    discussWhatsapp: 'Discuss Similar Build (WhatsApp) ↗',
    fullDemoHud: '▶ Full Demo',
    buttonLabels: {}
  };

  const portfolioPayload = JSON.stringify({
    contact: {
      whatsapp: profile.contact.whatsapp,
      email: profile.contact.email
    },
    i18n: {
      en: {
        name: profile.name,
        headline: profile.headline,
        heroGreeting: 'Hi, I am',
        heroBio: profile.heroBio,
        heroMetrics: profile.heroMetrics,
        services: profile.services.map(s => ({ title: s.title, summary: s.summary })),
        experience: profile.experience,
        credentials: profile.credentials.map(c => ({ title: c.title, issuer: c.issuer, badge: c.badge })),
        ui: enUi
      },
      ar: profile.ar
    },
    projects: visible.map(p => ({
      id: p.id,
      eyebrow: p.eyebrow,
      impactBadge: p.impactBadge,
      title: p.title,
      summary: p.summary,
      caseStudy: p.caseStudy,
      ar: p.ar
    }))
  }).replace(/</g, '\\u003c');

  const fields = {
    TITLE: esc(profile.title),
    DESCRIPTION: esc(profile.description),
    OG_IMAGE: esc(profile.ogImage),
    SITE_URL: esc(profile.siteUrl),
    NAME: esc(profile.name),
    HEADLINE: esc(profile.headline),
    HERO_BIO: profile.heroBio,
    HERO_METRICS: heroMetricsHtml,
    SERVICES: servicesHtml,
    EMAIL: esc(profile.contact.email),
    WHATSAPP: esc(profile.contact.whatsapp),
    WHATSAPP_PREFILL: esc(profile.contact.whatsappPrefill),
    LINKEDIN: esc(profile.contact.linkedin),
    GITHUB: esc(profile.contact.github),
    RESUME: esc(profile.contact.resume),
    LOCATION: esc(profile.contact.location),
    PORTRAIT: esc(profile.brand.portrait),
    LOGO: esc(profile.brand.logo),
    MARQUEE: marqueeItems + '\n' + marqueeItems,
    CORE_COUNT: String(coreProjects.length),
    CORE_PROJECTS: coreProjects.map(renderProjectCard).join('\n'),
    ENTERPRISE_PROJECTS: enterpriseProjects.map(renderProjectCard).join('\n'),
    EXPERIENCE: expHtml,
    CREDENTIALS: credsHtml,
    PORTFOLIO_DATA_JSON: portfolioPayload
  };

  const html = readText('src/templates/index.html').replace(/\{\{([A-Z0-9_]+)\}\}/g, (_, k) => {
    if (!(k in fields)) throw new Error(`Unknown template token: {{${k}}}`);
    return fields[k];
  });

  fs.writeFileSync(path.join(root, 'index.html'), html, 'utf8');
  const out = path.join(root, '_site');
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(path.join(out, 'src'), { recursive: true });
  fs.writeFileSync(path.join(out, 'index.html'), html, 'utf8');
  fs.copyFileSync(path.join(root, '.nojekyll'), path.join(out, '.nojekyll'));
  fs.writeFileSync(path.join(out, 'robots.txt'), 'User-agent: *\nAllow: /\n', 'utf8');
  fs.cpSync(path.join(root, 'assets'), path.join(out, 'assets'), { recursive: true });
  fs.cpSync(path.join(root, 'src/styles'), path.join(out, 'src/styles'), { recursive: true });
  fs.cpSync(path.join(root, 'src/scripts'), path.join(out, 'src/scripts'), { recursive: true });

  console.log(`BUILT: ${coreProjects.length} Tier-1 + ${enterpriseProjects.length} Tier-2 visible projects (${allProjects.length - visible.length} staged hidden) -> index.html & _site/`);
}

build();
