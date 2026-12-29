import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const siteDir = path.join(root, '_site');
const profile = JSON.parse(fs.readFileSync(path.join(root, 'src/data/profile.json'), 'utf8'));
const projects = JSON.parse(fs.readFileSync(path.join(root, 'src/data/projects.json'), 'utf8'));
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

function assertExactCaseFile(baseDir, rawRef, label) {
  const clean = rawRef.split('#')[0].split('?')[0];
  if (!clean || /^https?:\/\//i.test(clean) || /^mailto:/i.test(clean) || /^tel:/i.test(clean) || /^data:/i.test(clean)) return;
  const decoded = decodeURIComponent(clean);
  const full = path.resolve(baseDir, decoded);
  assert.ok(full.startsWith(baseDir + path.sep), `${label}: escapes root (${rawRef})`);
  assert.ok(fs.existsSync(full) && fs.statSync(full).isFile(), `${label}: missing file (${decoded})`);
  let cur = baseDir;
  for (const part of path.relative(baseDir, full).split(path.sep)) {
    assert.ok(fs.readdirSync(cur).includes(part), `${label}: case mismatch "${part}" in ${decoded}`);
    cur = path.join(cur, part);
  }
}

// 1. Core identity & DP-900 / PL-300
assert.equal(profile.headline, 'AI Engineering | Agentic AI & LLMs | Python Automation | RAG');
assert.equal(profile.contact.whatsapp, 'https://wa.me/201112611898');
assert.ok(!html.includes('201022938076'), 'Outdated phone found');
assert.ok(!html.includes('{{'), 'Unresolved placeholder found');
assert.ok(html.includes('DP-900') && html.includes('PL-300'), 'Missing Microsoft credentials');

// 2. Production-only visibility (5 Tier-1 + 4 Tier-2 = 9 visible; rxhand-ai hidden until live!)
const visible = projects.filter(p => p.visible !== false);
assert.equal(visible.filter(p => p.tier === 'core').length, 5, 'Expected 5 visible Tier-1 projects');
assert.equal(visible.filter(p => p.tier === 'enterprise').length, 4, 'Expected 4 visible Tier-2 projects');
assert.equal(projects.find(p => p.id === 'rxhand-ai')?.visible, false, 'rxhand-ai must stay hidden until deployed live');
assert.ok(!html.includes('id="project-rxhand-ai"'), 'Hidden rxhand-ai leaked into public HTML');

// 3. Embedded portfolio data matches visible projects only & includes 5-step pitch
const dataMatch = html.match(/<script id="portfolio-data" type="application\/json">([\s\S]*?)<\/script>/);
assert.ok(dataMatch, 'Missing #portfolio-data payload');
const embedded = JSON.parse(dataMatch[1]);
assert.equal(embedded.projects.length, 9, 'Portfolio data must hold exactly the 9 visible production projects');
assert.ok(!embedded.projects.some(p => p.id === 'rxhand-ai'), 'Hidden project leaked into portfolio data');
assert.ok(embedded.projects.some(p => p.id === 'powerbi-survey'), 'powerbi-survey missing from portfolio data');
assert.ok(!embedded.projects.some(p => p.id === 'financial-fraud'), 'Removed financial-fraud still present in portfolio data');
assert.ok(html.includes('id="project-powerbi-survey"'), 'powerbi-survey card missing from HTML');
assert.ok(!html.includes('id="project-financial-fraud"'), 'Removed financial-fraud card still present in HTML');
for (const p of embedded.projects) {
  for (const k of ['hook', 'problem', 'solution', 'value', 'cta']) {
    assert.ok(p.caseStudy?.pitch?.[k]?.trim(), `Missing pitch.${k} on ${p.id}`);
  }
}
for (const id of ['case-hook', 'case-problem', 'case-solution', 'case-value', 'case-cta', 'lang-toggle', 'case-lang-toggle']) {
  assert.ok(html.includes(`id="${id}"`), `Missing #${id} in compiled HTML`);
}
assert.ok(embedded.i18n?.ar?.ui, 'Missing Arabic UI i18n pack');
for (const p of embedded.projects) {
  assert.ok(p.ar?.title && /[\u0600-\u06FF]/.test(p.ar.title), `Missing Arabic title on ${p.id}`);
  assert.ok(p.ar?.summary && /[\u0600-\u06FF]/.test(p.ar.summary), `Missing Arabic summary on ${p.id}`);
  assert.ok(p.ar?.outcome && /[\u0600-\u06FF]/.test(p.ar.outcome), `Missing Arabic outcome on ${p.id}`);
  for (const k of ['hook', 'problem', 'solution', 'value', 'cta']) {
    assert.ok(p.ar?.pitch?.[k] && /[\u0600-\u06FF]/.test(p.ar.pitch[k]), `Missing Arabic pitch.${k} on ${p.id}`);
  }
}

// 4. Case-sensitive assets check in root and _site/
for (const m of html.matchAll(/\b(?:src|href|poster|data-video-target)="([^"]+)"/g)) {
  assertExactCaseFile(root, m[1], 'root');
  assertExactCaseFile(siteDir, m[1], '_site');
}
assert.ok(html.includes('assets/videos/emolens-demo.mp4'), 'EmoLens ambient preview video missing from HTML');
assert.ok(fs.existsSync(path.join(siteDir, 'assets/videos/emolens-demo.mp4')), 'emolens-demo.mp4 missing from _site/');

// 5. Forbidden clutter check
for (const f of ['style.css', 'script.js', 'power-bi-projects-main.zip', 'output', 'مدير الحياه', 'assets/Resume.pdf', 'admin', 'supabase', '.env.example']) {
  assert.ok(!fs.existsSync(path.join(root, f)), `Legacy item still exists: ${f}`);
}

// 6. Confirm chatbot and its files are completely removed
assert.ok(!fs.existsSync(path.join(root, 'src/scripts/chat-engine.js')), 'chat-engine.js still exists in src/');
assert.ok(!fs.existsSync(path.join(siteDir, 'src/scripts/chat-engine.js')), 'chat-engine.js still exists in _site/');
assert.ok(!/copilot-fab|copilot-drawer|chat-engine\.js/i.test(html), 'Chatbot markup or script reference still present in index.html');

console.log('PASS: Executive SSOT Portfolio verified (9 live/verified projects: 5 Tier-1 + 4 Tier-2, rxhand-ai staged hidden, DP-900 + PL-300, chatbot removed, exact case paths).');
