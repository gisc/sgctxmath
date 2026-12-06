import { COURSES, LEVEL_BY_KEY, ALL_TOPICS, TRACKS, LATER, TOPIC_TRACK } from './courses.js';
import { TOPICS } from './content/index.js';
import { fmt } from './format.js';
import { renderQuestion, renderTemplate, checkBlank } from './engine.js';
import { mountExplorer } from './explorer.js';
import { topicScore, resetTopic, resetAll, setValidator, scoredQs, setEventFilter } from './store.js';
import * as A from './art.js';
import { DIFFICULTY, TOPIC_INFO, START_HERE } from './levels.js';
import { auth, initAuth, mountSignIn, signOut } from './auth.js';
import { renderAdmin, renderStudent } from './admin.js';
import { renderHabits } from './habitspage.js';

const main = document.getElementById('main');
document.getElementById('brandLogo').innerHTML = A.leoFace('happy');

const allTopics = ALL_TOPICS;
const topicMeta = Object.fromEntries(allTopics.map(t => [t.id, t]));
setValidator((topic, qid) => !!TOPICS[topic] && scoredQs(TOPICS[topic]).some(q => q.id === qid) && (!myTrack() || TOPIC_TRACK[topic] === myTrack()));
setEventFilter(topic => TOPIC_TRACK[topic] === 'pri'); // the learning-process record covers Primary 1 to 6 for now
const starStr = n => `${'★'.repeat(n)}<span class="off">${'★'.repeat(3 - n)}</span>`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---- which sections a person sees ----
// A signed-in student sees only the section (Primary or Secondary) the teacher assigned. Teachers and people who
// are not signed in (a public copy without a server) see everything. This is visibility, not secrecy.
const myTrack = () => (auth.user && auth.user.role === 'student') ? (auth.user.track === 'sec' ? 'sec' : 'pri') : null;
const visibleLevels = () => COURSES.filter(L => !myTrack() || L.track === myTrack());
const visibleTracks = () => Object.values(TRACKS).filter(T => !myTrack() || T.key === myTrack());
const levelVisible = L => !myTrack() || L.track === myTrack();
const trackName = k => (TRACKS[k] || TRACKS.pri).label;

let current = null;
function setLevel(L) {
  current = L;
  document.querySelector('.brand-text small').textContent = L ? L.label : 'Maths enrichment';
  document.body.dataset.level = L ? L.key : 'all';
}
const levelSwitch = () => `<nav class="level-switch" aria-label="Choose a level">${visibleLevels().map(L =>
  `<a href="${L.home}" class="${L === current ? 'on' : ''}" ${L === current ? 'aria-current="page"' : ''}>${L.label}</a>`).join('')}<a href="#/">All levels</a></nav>`;

function route() {
  const hash = location.hash || '#/';
  const [, page, arg] = hash.split('/');
  document.querySelectorAll('.topnav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#/' + (page || '')));
  if (page === 't' && arg) {
    const m = topicMeta[arg];
    if (m && !levelVisible(LEVEL_BY_KEY[m.level])) { setLevel(null); renderOtherSection(LEVEL_BY_KEY[m.level]); }
    else { if (m) setLevel(LEVEL_BY_KEY[m.level]); renderTopic(arg); }
  }
  else if (page === 'progress') { setLevel(null); renderProgress(); }
  else if (page === 'habits') { setLevel(null); renderHabits(main, auth.user); }
  else if (page === 'signin') { setLevel(null); renderSignIn(); }
  else if (page === 'admin' && auth.user && auth.user.role === 'admin') { setLevel(null); arg ? renderStudent(main, decodeURIComponent(arg)) : renderAdmin(main); }
  else if (page === 'about') { setLevel(null); renderAbout(); }
  else if (LEVEL_BY_KEY[page]) {
    const L = LEVEL_BY_KEY[page];
    if (!levelVisible(L)) { setLevel(null); renderOtherSection(L); } else { setLevel(L); renderHome(); }
  }
  else { setLevel(null); renderIndex(); }
  main.focus({ preventScroll: true });
  if (!location.hash.includes('#q-')) window.scrollTo({ top: 0 });
}
window.addEventListener('hashchange', route);

function renderOtherSection(L) {
  document.title = 'SG Maths Thinkers';
  main.innerHTML = `<div class="card"><h2>That page is in the ${trackName(L.track)} section</h2><p>Your teacher has set you up with the ${trackName(myTrack())} section. Ask your teacher if you should be in a different one.</p><p><a class="btn" href="#/">Back to my levels</a></p></div>`;
}

const lvl = id => TOPIC_INFO[id] ? `<span class="lvl ${TOPIC_INFO[id].level}" title="${DIFFICULTY[TOPIC_INFO[id].level].blurb}">${DIFFICULTY[TOPIC_INFO[id].level].label}</span>` : '';
const FEAT = { Life: '🌏', Story: '📜', Method: '🔧', Explore: '🔭', Challenge: '★' };
const FEAT_LABEL = { Life: 'Maths in Life', Story: 'Maths Story', Method: 'Method', Explore: 'Investigation', Challenge: 'Challenge' };
function topicLink(t) {
  const ready = !!TOPICS[t.id];
  const num = `<span class="num ${t.feature ? 'feat' : ''}" style="${t.feature ? `background:${t.unit.color}22;color:${t.unit.color}` : ''}">${t.feature ? (FEAT[t.n] || '★') : t.n}</span>`;
  if (!ready) return `<li><span class="soon">${num}<span>${t.title}</span><em>Coming soon</em></span></li>`;
  const sc = topicScore(TOPICS[t.id]);
  return `<li><a href="#/t/${t.id}">${num}<span>${t.title}</span>${lvl(t.id)}<span class="stars" aria-label="${sc.stars} of 3 stars">${starStr(sc.stars)}</span></a></li>`;
}

// A feature page shows its kind in the kicker, so the heading drops a repeated "Maths Story:" / "Method:" prefix.
const bareTitle = s => String(s).replace(/^(Maths Story|Maths in Life|Method|Investigation): /, '');
const topicLabel = t => (t.feature ? (FEAT_LABEL[t.n] || t.n) + ': ' : 'Topic ' + t.n + ': ') + bareTitle(t.title);

// ---- the home page: pick a section, a level and a topic ----
function renderIndex() {
  document.title = 'SG Maths Thinkers';
  const levels = visibleLevels();
  const readyOf = L => allTopics.filter(t => t.level === L.key && TOPICS[t.id]);
  const opts = L => readyOf(L).map(t => `<option value="${t.id}">${(t.unit.kicker || 'Unit ' + t.unit.id) + ' · ' + topicLabel(t)}</option>`).join('');
  const first = levels[0];
  const who = myTrack() ? `Your section is <b>${trackName(myTrack())}</b>.` : '';
  const card = L => {
    const topics = readyOf(L);
    const stars = topics.reduce((s, t) => s + topicScore(TOPICS[t.id]).stars, 0);
    return `<details class="level-card" data-level="${L.key}">
      <summary><span class="lc-name">${L.label}</span><span class="lc-meta">${topics.length} pages · ${stars}/${topics.length * 3} ★</span><a class="btn small" href="${L.home}">Open</a></summary>
      ${L.units.map(u => `<section class="unit">
        <div class="unit-top" style="background:${u.color}">${A.UNIT_ICONS[u.icon] ? A.UNIT_ICONS[u.icon]() : ''}<div><small>${u.kicker || 'Unit ' + u.id}</small><h3>${u.title}</h3></div></div>
        <ol>${u.topics.map(t => topicLink({ ...t, unit: u })).join('')}</ol></section>`).join('')}
    </details>`;
  };
  main.innerHTML = `
  <section class="hero hero-index">
    <div>
      <h1>Choose where to <span>start.</span></h1>
      <p>Maths-thinking enrichment set around Singapore. ${who} Pick a level, then jump to any topic. Every topic shows how demanding it is (<span class="lvl core">Core</span> <span class="lvl stretch">Stretch</span> <span class="lvl challenge">Challenge</span>) and what to know first, so you can choose a good place to begin.</p>
      <form class="picker" id="picker">
        <label>Level <select id="pkLevel">${levels.map(L => `<option value="${L.key}">${L.label}</option>`).join('')}</select></label>
        <label>Topic <select id="pkTopic">${opts(first)}</select></label>
        <button class="btn coral" type="submit">Start here →</button>
      </form>
      <a class="btn alt" href="#/about">For parents &amp; teachers</a>
    </div>
    <div class="hero-art">${A.heroScene()}</div>
  </section>
  ${visibleTracks().map(T => `<h2 class="track-head">${T.label} <small>${T.range}</small></h2>
    <div class="level-grid">${COURSES.filter(L => L.track === T.key).map(card).join('')}${(LATER[T.key] || []).map(n => `<div class="level-card later"><span class="lc-name">${n}</span><span class="lc-meta">Coming later</span></div>`).join('')}</div>`).join('')}`;
  const lv = main.querySelector('#pkLevel'), tp = main.querySelector('#pkTopic');
  lv.addEventListener('change', () => { tp.innerHTML = opts(LEVEL_BY_KEY[lv.value]); });
  main.querySelector('#picker').addEventListener('submit', e => { e.preventDefault(); if (tp.value) location.hash = '#/t/' + tp.value; });
}

// ---- a level's own home ----
const HEROES = {
  p1: { cls: 'hero-p1', h: 'Hello, I\'m <span>Leo!</span>', p: 'Primary 1 enrichment is here! Leo the lion cub brings tens and ones, balances and races, shapes and patterns, counting puzzles and more, all set around Singapore. Check your answers, get hints, and see worked solutions.', img: 'img/p1/hero.webp', w: 1200, ht: 674, alt: 'Leo the lion cub sits on a picnic mat in a park near HDB blocks with Wei Ming, Aisyah, Chloe and Arjun, among towers of coloured blocks, shapes and a toy balance.' },
  p2: { cls: 'hero-p2', h: 'Let\'s think with <span>Leo!</span>', p: 'Primary 2 enrichment is here! Leo the lion cub brings odd and even numbers, magic squares, cube puzzles, tree-planting problems, bar models and more, all set around Singapore. Check your answers, get hints, and see worked solutions.', img: 'img/p2/hero.webp', w: 1200, ht: 676, alt: 'Leo the lion cub builds a tower of coloured blocks with Wei Ming, Aisyah, Arjun and Chloe in a school courtyard beside a dragon playground.' },
  p3: { cls: 'hero-p3', h: 'Puzzle time with <span>Leo!</span>', p: 'Primary 3 enrichment is here! Leo the lion cub brings clever ways to add and multiply, magic number shapes, catch-up races, counting tricks and more, all set around Singapore. Check your answers, get hints, and see worked solutions.', img: 'img/p3/hero.webp', w: 1200, ht: 676, alt: 'Four pupils in school uniform playing hopscotch on a grid of coloured shapes in a park beside HDB flats' },
  p4: { cls: 'hero-p4', h: 'Think like a <span>maths detective!</span>', p: 'Join Leo the lion cub and friends for puzzles set around Singapore: hawker centres, the MRT and more. Every question checks your answer straight away, gives hints, and shows you how to solve it.', img: 'img/p4/hero.webp', w: 1200, ht: 675, alt: 'Wei Ming, Aisyah, Arjun and Chloe solving maths puzzles together at a picnic table under a tree near HDB blocks' },
  p5: { cls: 'hero-p5', h: 'Level up your <span>maths thinking!</span>', p: 'Primary 5 enrichment is here! Leo the lion cub is back with puzzles about factors, areas, journeys, clever counting and more, all set around Singapore. Check your answers, get hints, and see worked solutions.', img: 'img/p5/hero.webp', w: 1200, ht: 676, alt: 'Four pupils in school uniform solving number puzzles at a round stone table in an HDB void deck' },
  p6: { cls: 'hero-p6', h: 'Ready for the <span>big leagues?</span>', p: 'Primary 6 enrichment is here! Leo the lion cub brings numbers below zero, clever circle shortcuts, arrangements, clock hands, teamwork problems and more, all set around Singapore. Check your answers, get hints, and see worked solutions.', img: 'img/p6/hero.webp', w: 1200, ht: 676, alt: 'Four pupils in school uniform solving shape puzzles at a round table in a sunny rooftop garden among HDB blocks' },
  s1: { cls: 'hero-s1', h: 'Secondary 1: <span>think it through.</span>', p: 'Wei Ming, Aisyah, Arjun and Chloe are in Sec 1 now, and Leo is still around to help. Each topic breaks a kind of problem into <b>question types</b>: study one fully worked example, then try the follow-ups. Finish with Topic Practice and an Exam Style round. Pages marked <b>Beyond Sec 1</b> go further than the school syllabus.', img: 'img/s1/hero.webp', w: 1200, ht: 675, alt: 'Wei Ming, Aisyah, Arjun and Chloe sit round a library table with paper cubes, a cut-out net, set squares and open sketchbooks, HDB blocks outside the window' },
};
function renderHome() {
  const L = current;
  document.title = `SG Maths Thinkers · ${L.label}`;
  const first = allTopics.find(t => t.level === L.key && TOPICS[t.id]);
  const start = L.key === 'p4' ? allTopics.find(t => t.id === START_HERE[0]) : first;
  const cta = `${start ? `<a class="btn coral" href="#/t/${start.id}">Start with Topic ${start.n} →</a>` : ''}<a class="btn alt" href="#/about" style="margin-left:6px">For parents &amp; teachers</a>`;
  const H = HEROES[L.key];
  const hero = H ? `
  <section class="hero ${H.cls}">
    <div><h1>${H.h}</h1><p>${H.p}</p>${cta}</div>
    <div class="hero-art hero-photo">${H.img ? `<img src="${H.img}" width="${H.w}" height="${H.ht}" alt="${H.alt}">` : ''}<div class="hero-leo float">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), 'Leo the lion cub')}</div></div>
  </section>` : `
  <section class="hero">
    <div>
      <h1>Think like a <span>maths detective!</span></h1>
      <p>Join Leo the lion cub and friends for puzzles set around Singapore: hawker centres, the MRT and more. Every question checks your answer straight away, gives hints, and shows you how to solve it.</p>
      ${cta}
    </div>
    <div class="hero-art">${A.heroScene()}</div>
  </section>`;
  const stage = p => L.key === 'p4' ? (p.id === 'A' ? 'Stage 1' : p.id === 'B' ? 'Stage 2' : 'Stage 3') : (p.tag || 'Part ' + p.id);
  main.innerHTML = `${levelSwitch()}${hero}
  <section class="guide">
    <h3>Where should I start?</h3>
    <p>Every topic shows its level. <span class="lvl core">Core</span> builds on ideas you already know. <span class="lvl stretch">Stretch</span> is a new idea, explained step by step. <span class="lvl challenge">Challenge</span> uses several ideas together.</p>
    <p>Start at Topic 1 and work down the list, or jump to any topic. Each topic lists what to know first. Topics are ordered from foundations to challenge, so working down the list builds up step by step.</p>
  </section>
  ${L.parts.map(p => `
    <div class="part-head"><span class="tag" style="background:${p.color};white-space:nowrap">${stage(p)}</span><div><h2>${p.title}</h2><p>${p.blurb}</p></div></div>
    <div class="units">${L.units.filter(u => u.part === p.id).map(u => `
      <section class="unit">
        <div class="unit-top" style="background:${u.color}">${A.UNIT_ICONS[u.icon] ? A.UNIT_ICONS[u.icon]() : ''}<div><small>${u.kicker || 'Unit ' + u.id}</small><h3>${u.title}</h3></div></div>
        <ol>${u.topics.map(t => topicLink({ ...t, unit: u })).join('')}</ol>
      </section>`).join('')}</div>`).join('')}`;
}

const WHO = {
  leo: m => A.leoFace(m || 'teach'),
  weiming: m => A.kidFace('weiming', m), aisyah: m => A.kidFace('aisyah', m),
  arjun: m => A.kidFace('arjun', m), chloe: m => A.kidFace('chloe', m),
};
const pic = p => `<img src="${p.src}" alt="${p.alt}" width="${p.w || 1200}" height="${p.h || 676}" loading="lazy" decoding="async">`;
const needsLine = id => TOPIC_INFO[id] ? `<p class="needs" style="color:inherit;opacity:.9">${lvl(id)} <b>Good to know first:</b> ${TOPIC_INFO[id].needs}</p>` : '';

function renderTopic(id) {
  const t = TOPICS[id];
  const meta = topicMeta[id];
  if (!t || !meta) { main.innerHTML = `<div class="card"><h2>That page isn't ready yet</h2><p><a href="#/">Back to home</a></p></div>`; return; }
  document.title = `${meta.title} · SG Maths Thinkers`;
  const u = meta.unit, L = LEVEL_BY_KEY[meta.level];
  const ready = allTopics.filter(x => x.level === meta.level && TOPICS[x.id]);
  const i = ready.findIndex(x => x.id === id);
  const prev = ready[i - 1], next = ready[i + 1];
  const label = meta.feature ? (FEAT_LABEL[meta.n] || 'Challenge') : `Topic ${meta.n}`;
  if (t.types) return renderTypesPage(t, meta, label, prev, next);

  main.innerHTML = `
  <div class="crumbs"><a href="${L.home}">${L.label}</a> › ${u.chapter ? u.chapter + ' › ' : ''}Unit ${u.id}: ${u.title}</div>
  <section class="topic-hero" style="background:linear-gradient(135deg, ${u.color}, ${shade(u.color)})">
    <div>
      <div class="kicker">${label}</div>
      <h1>${bareTitle(t.title || meta.title)}</h1>
      <p>${fmt(t.intro)}</p>
      <div class="chips">${(t.skills || []).map(s => `<span class="chip">${s}</span>`).join('')}</div>
      ${needsLine(id)}
    </div>
    <div class="art${t.img ? ' photo' : ''}">${t.img ? pic(t.img) : t.art ? t.art() : ''}</div>
  </section>

  <section class="section" id="explore">
    <div class="section-title"><div class="ico" style="background:var(--sun-l)">🔍</div><h2>${t.explore.title || 'Let\'s Explore'}</h2></div>
    <div class="card"><div class="story">
      <div><p style="margin-top:0">${fmt(t.explore.setup)}</p>${t.explore.img && t.explore.art ? `<div class="art-inline setup-art">${t.explore.art()}</div>` : ''}<div class="steps" id="steps"></div>
        <div class="step-controls"><button class="btn sun" id="nextStep">Next step ▶</button><button class="btn alt small" id="allSteps">Show all</button><span class="step-count" id="stepCount"></span></div></div>
      <div class="art${t.explore.img ? ' photo' : ''}">${t.explore.img ? pic(t.explore.img) : t.explore.art ? t.explore.art() : ''}</div>
    </div></div>
  </section>

  <section class="section" id="keys">
    <div class="section-title"><div class="ico" style="background:var(--grape-l)">💡</div><h2>Remember</h2></div>
    <div class="keys">${t.keys.map((k, j) => { const c = ['#0f9d94', '#ff6b5b', '#7b61ff', '#f2a516'][j % 4]; return `<div class="key" style="border-color:${c};background:${c}10"><h4 style="color:${c}">${k.title}</h4><p>${fmt(k.text)}</p></div>`; }).join('')}</div>
  </section>

  <section class="section" id="practice">
    <div class="section-title"><div class="ico" style="background:var(--leaf-l)">✏️</div><h2>Practise</h2></div>
    <div class="card score-card" id="score" style="margin-bottom:18px"></div>
    <div class="qlist" id="qlist"></div>
  </section>

  ${t.adult ? `<details class="adult card"><summary>Notes for parents &amp; teachers</summary><div>${fmt(t.adult)}</div></details>` : ''}

  <div class="navrow">
    ${prev ? `<a class="btn alt" href="#/t/${prev.id}">← ${prev.feature ? prev.title : 'Topic ' + prev.n}</a>` : '<span></span>'}
    ${next ? `<a class="btn" href="#/t/${next.id}">${next.feature ? next.title : 'Topic ' + next.n + ': ' + next.title} →</a>` : `<a class="btn" href="${L.home}">Back to all topics</a>`}
  </div>`;

  // explore steps
  const stepsEl = main.querySelector('#steps');
  let shown = 0;
  const steps = t.explore.steps;
  const addStep = () => {
    if (shown >= steps.length) return;
    const s = steps[shown++];
    const who = WHO[s.who] ? WHO[s.who](s.mood) : '';
    stepsEl.insertAdjacentHTML('beforeend', `<div class="step"><div class="who">${who}</div><div class="bubble">${fmt(s.text)}${s.art ? `<div class="art-inline">${s.art()}</div>` : ''}</div></div>`);
    main.querySelector('#stepCount').textContent = `Step ${shown} of ${steps.length}`;
    if (shown >= steps.length) { main.querySelector('#nextStep').disabled = true; main.querySelector('#nextStep').textContent = 'All done ✓'; main.querySelector('#allSteps').style.display = 'none'; }
  };
  addStep();
  main.querySelector('#nextStep').addEventListener('click', addStep);
  main.querySelector('#allSteps').addEventListener('click', () => { while (shown < steps.length) addStep(); });

  // practice
  const ql = main.querySelector('#qlist');
  const update = () => {
    const sc = topicScore(t);
    main.querySelector('#score').innerHTML = scoreHTML(sc, 'Solving on your own earns the most stars. A hint or extra tries earns a little less. Seeing the solution earns none. ★★★ = 90% or more.');
    main.querySelector('#resetT').onclick = () => { if (confirm('Clear your answers for this topic?')) { resetTopic(t.id); renderTopic(id); } };
  };
  t.practice.forEach((q, k) => ql.append(renderQuestion(q, k + 1, t.id, update)));
  update();
}
const scoreHTML = (sc, note) => `<div class="bigstars" aria-label="${sc.stars} of 3 stars">${starStr(sc.stars)}</div>
      <div style="flex:1;min-width:200px"><b>${sc.done} of ${sc.total} questions done</b><div class="meter" style="margin-top:6px"><i style="width:${sc.total ? Math.round(100 * sc.done / sc.total) : 0}%"></i></div>
      <small style="color:var(--ink-soft)">${note}</small></div>
      <button class="btn alt small" id="resetT">Start again</button>`;

// ---------- Secondary pages: question-type cards ----------
function renderTypesPage(t, meta, label, prev, next) {
  const u = meta.unit, L = LEVEL_BY_KEY[meta.level];
  const navName = x => x.feature ? x.title : 'Topic ' + x.n + (x === next ? ': ' + x.title : '');
  const beyond = t.beyond ? `<span class="beyond" title="This goes further than the school syllabus for this level">${t.beyond}</span>` : '';
  main.innerHTML = `
  <div class="crumbs"><a href="${L.home}">${L.label}</a> › ${u.chapter ? u.chapter + ' › ' : ''}${u.title}</div>
  <section class="topic-hero sec" style="background:linear-gradient(135deg, ${u.color}, ${shade(u.color)})">
    <div>
      <div class="kicker">${label} ${beyond}</div>
      <h1>${bareTitle(t.title || meta.title)}</h1>
      <p>${fmt(t.intro)}</p>
      <div class="chips">${(t.skills || []).map(x => `<span class="chip">${x}</span>`).join('')}</div>
      ${needsLine(meta.id)}
    </div>
    <div class="art${t.img ? ' photo' : ''}">${t.img ? pic(t.img) : t.art ? t.art() : ''}</div>
  </section>
  ${t.lead ? `<section class="section"><div class="card lead">${fmt(t.lead.text)}${t.lead.art ? `<div class="art-inline">${t.lead.art()}</div>` : ''}</div></section>` : ''}
  ${t.hook ? hookHTML(t.hook) : ''}
  <div class="card score-card" id="score" style="margin:18px 0"></div>
  ${t.types.map((ty, k) => `
  <section class="section type-sec" id="type-${k + 1}">
    <div class="section-title"><div class="ico" style="background:${u.color}22;color:${u.color}">${ty.icon || (k + 1)}</div><h2>${ty.label || 'Type ' + (k + 1)}: ${ty.title}</h2>${ty.idea ? `<span class="idea">${ty.idea}</span>` : ''}</div>
    <div class="card worked">
      <div class="worked-head">${ty.master.try ? 'Try it first, then see the method' : 'Worked example'}</div>
      <div class="q-prompt">${fmt(ty.master.prompt)}</div>
      ${ty.master.art ? `<div class="q-art">${ty.master.art()}</div>` : ''}
      ${ty.master.try ? `<div class="try-first" data-try="${k}"></div>` : ''}
      <div class="reveal" data-reveal="${k}"${ty.master.try ? ' hidden' : ''}>
      ${ty.explorer ? `<div data-ex="${k}"></div>` : ''}
      <div class="wsteps" data-k="${k}"></div>
      <div class="step-controls"><button class="btn sun small" data-next="${k}">Next step ▶</button><button class="btn alt small" data-all="${k}">Show all</button><span class="step-count" data-count="${k}"></span></div>
      ${ty.master.tip ? `<div class="tip" data-tip="${k}" hidden><div class="who">${A.leoFace('teach')}</div><div><b>Leo's tip.</b> ${fmt(ty.master.tip)}</div></div>` : ''}
      </div>
    </div>
    ${ty.practice && ty.practice.length ? `<h3 class="follow">Your turn</h3><div class="qlist" data-q="${k}"></div>` : ''}
  </section>`).join('')}
  ${t.practice && t.practice.length ? `<section class="section" id="practice">
    <div class="section-title"><div class="ico" style="background:var(--leaf-l)">✏️</div><h2>${t.practiceTitle || 'Topic Practice'}</h2></div>
    <div class="qlist" id="qlist"></div>
  </section>` : ''}
  ${t.adult ? `<details class="adult card"><summary>Notes for parents &amp; teachers</summary><div>${fmt(t.adult)}</div></details>` : ''}
  <div class="navrow">
    ${prev ? `<a class="btn alt" href="#/t/${prev.id}">← ${prev.feature ? prev.title : 'Topic ' + prev.n}</a>` : '<span></span>'}
    ${next ? `<a class="btn" href="#/t/${next.id}">${navName(next)} →</a>` : `<a class="btn" href="${L.home}">Back to all topics</a>`}
  </div>`;

  t.types.forEach((ty, k) => {
    const box = main.querySelector(`.wsteps[data-k="${k}"]`), steps = ty.master.steps;
    const nb = main.querySelector(`[data-next="${k}"]`), ab = main.querySelector(`[data-all="${k}"]`), cnt = main.querySelector(`[data-count="${k}"]`);
    let shown = 0;
    const add = () => {
      if (shown >= steps.length) return;
      const st = steps[shown++];
      box.insertAdjacentHTML('beforeend', `<div class="ws"><div class="why">${fmt(st.why || '')}</div><div class="work">${fmt(st.text)}${st.art ? `<div class="art-inline">${st.art()}</div>` : ''}</div></div>`);
      cnt.textContent = `Step ${shown} of ${steps.length}`;
      if (shown >= steps.length) { nb.disabled = true; nb.textContent = 'All done ✓'; ab.style.display = 'none'; const tp = main.querySelector(`[data-tip="${k}"]`); if (tp) tp.hidden = false; }
    };
    add();
    nb.onclick = add; ab.onclick = () => { while (shown < steps.length) add(); };
    const exEl = main.querySelector(`[data-ex="${k}"]`);
    if (exEl) mountExplorer(exEl, ty.explorer);
    const tf = main.querySelector(`[data-try="${k}"]`);
    if (tf) mountTry(tf, ty.master.try, () => { main.querySelector(`[data-reveal="${k}"]`).hidden = false; });
  });
  const update = () => {
    const sc = topicScore(t);
    main.querySelector('#score').innerHTML = scoreHTML(sc, 'Stars count every "Your turn" question and the Topic Practice. Solving on your own counts most; a hint or extra tries counts a little less. ★★★ = 90% or more.');
    main.querySelector('#resetT').onclick = () => { if (confirm('Clear your answers for this page?')) { resetTopic(t.id); renderTopic(t.id); } };
  };
  if (t.hook) mountHook(t, update);
  t.types.forEach((ty, k) => { const ql = main.querySelector(`.qlist[data-q="${k}"]`); if (ql) ty.practice.forEach((q, j) => ql.append(renderQuestion(q, (k + 1) + '.' + (j + 1), t.id, update))); });
  const ql = main.querySelector('#qlist');
  if (ql) {
    let examShown = false;
    t.practice.forEach((q, j) => {
      if (q.exam && !examShown) { examShown = true; ql.insertAdjacentHTML('beforeend', `<div class="exam-band"><span>Exam Style</span> Questions in the style of a school exam paper.</div>`); }
      ql.append(renderQuestion(q, j + 1, t.id, update));
    });
  }
  update();
}

// ---------- Try it first (productive struggle) ----------
// spec: { ask, template, blanks, nudge?(values) → string, hint? }. Not scored: a first attempt is for thinking, not for stars.
// The method stays hidden until the pupil has had a go (any answer) or asks for it.
function mountTry(el, spec, reveal) {
  el.innerHTML = `<div class="tf-head">✋ Your turn first</div>
    <p class="tf-ask">${fmt(spec.ask || 'Have a go before you see the method. Guess, test a number, draw something: any start counts.')}</p>
    <div class="blanks">${renderTemplate(spec.template, spec.blanks)}</div>
    <div class="step-controls"><button class="btn small" data-c>Check my idea</button><button class="btn alt small" data-s>I've had a go, show me</button></div>
    <div class="tf-fb" aria-live="polite"></div>`;
  const ins = [...el.querySelectorAll('.blank')].sort((a, b) => a.dataset.i - b.dataset.i), fb = el.querySelector('.tf-fb');
  let tries = 0, open = false;
  const show = msg => { if (msg) fb.innerHTML = msg; if (!open) { open = true; reveal(); el.querySelector('[data-s]').remove(); } };
  el.querySelector('[data-c]').onclick = () => {
    const vals = ins.map(i => i.value.trim());
    if (vals.every(v => !v)) { fb.innerHTML = 'Type something first, even a guess. A wrong guess still tells you which way to go.'; return; }
    const oks = spec.blanks.map((b, i) => checkBlank(b, vals[i]));
    ins.forEach((i, j) => { i.classList.toggle('ok', oks[j]); i.classList.toggle('bad', !oks[j]); });
    tries++;
    if (oks.every(Boolean)) { show(`<div class="tf-good"><b>You cracked it!</b> Now compare your way with the method below. Is it quicker? Would it still work with harder numbers?</div>`); el.querySelector('[data-c]').disabled = true; return; }
    const nudge = spec.nudge ? spec.nudge(vals) : '';
    fb.innerHTML = `<div class="tf-try"><b>Not yet, and that's fine.</b> ${nudge || fmt(spec.hint || 'Test your answer against every fact in the question.')}</div>`;
    if (tries >= 2) show(fb.innerHTML + `<div class="tf-note">You've wrestled with it, so the method will make more sense now. It is below.</div>`);
  };
  el.querySelector('[data-s]').onclick = () => show(tries ? '' : `<div class="tf-note">Fair enough. Read the method, then cover it and try the "Your turn" questions on your own.</div>`);
}

// ---------- Opening puzzle: a real Singapore problem, met before any method ----------
function hookHTML(h) {
  return `<section class="section hook" id="puzzle">
    <div class="section-title"><div class="ico" style="background:var(--sun-l)">🧩</div><h2>${h.kicker || 'Start here'}: ${h.title}</h2></div>
    <div class="card hook-card">
      <div class="hook-story">${fmt(h.story)}</div>
      ${h.cards ? `<div class="quotes">${h.cards.map(c => `<div class="quote" style="border-color:${c.color}"><div class="qt-name" style="color:${c.color}">${c.name}</div><div class="qt-where">${c.where}</div><div class="qt-price">${fmt(c.price)}</div></div>`).join('')}</div>` : ''}
      ${h.talk ? `<div class="steps">${h.talk.map(stepHTML).join('')}</div>` : ''}
      <div class="try-first" id="hookTry"></div>
      <div class="hook-rest" hidden>
        <div id="hookEx"></div>
        <div class="build">
          <div class="tf-head">🔤 Now say it in algebra</div>
          <p>${fmt(h.build.intro)}</p>
          ${h.build.rows.map((r, i) => `<div class="build-row"><span>${fmt(r.label)}</span><input class="blank wide" data-b="${i}" inputmode="text" autocomplete="off" aria-label="${r.label.replace(/<[^>]+>/g, '')}"><span class="build-ok" data-ok="${i}" aria-live="polite"></span></div>`).join('')}
          <div class="step-controls"><button class="btn alt small" id="buildShow">Show me the expressions</button></div>
        </div>
        <div class="hook-eq" hidden>${fmt(h.build.after)}</div>
        <div class="hook-decide" hidden><div class="tf-head">✅ Back to the real decision</div><div class="qlist" id="hookQ"></div>
          ${h.wrap ? `<div class="steps hook-wrap">${h.wrap.map(stepHTML).join('')}</div>` : ''}</div>
      </div>
    </div>
  </section>`;
}
const stepHTML = st => `<div class="step"><div class="who">${WHO[st.who] ? WHO[st.who](st.mood) : ''}</div><div class="bubble">${fmt(st.text)}</div></div>`;
function mountHook(t, update) {
  const h = t.hook, rest = main.querySelector('.hook-rest');
  mountTry(main.querySelector('#hookTry'), h.try, () => { rest.hidden = false; });
  if (h.explorer) mountExplorer(main.querySelector('#hookEx'), h.explorer);
  const ins = [...main.querySelectorAll('.build [data-b]')];
  const finish = () => {
    main.querySelector('.hook-eq').hidden = false; main.querySelector('.hook-decide').hidden = false;
    const btn = main.querySelector('#buildShow'); if (btn) btn.remove();
  };
  const check = () => {
    const oks = ins.map((inp, i) => {
      const ok = checkBlank({ kind: 'expr', answer: h.build.rows[i].answer }, inp.value);
      inp.classList.toggle('ok', ok); inp.classList.toggle('bad', !ok && inp.value.trim().length >= 3);
      main.querySelector(`[data-ok="${i}"]`).textContent = ok ? '✓ matches' : '';
      return ok;
    });
    if (oks.every(Boolean)) finish();
  };
  ins.forEach(i => i.addEventListener('input', check));
  main.querySelector('#buildShow').onclick = () => { ins.forEach((inp, i) => { inp.value = h.build.rows[i].show || h.build.rows[i].answer; }); check(); };
  if (h.decide) main.querySelector('#hookQ').append(renderQuestion(h.decide, '★', t.id, update));
}

function shade(hex) {
  const n = parseInt(hex.slice(1), 16);
  const f = c => Math.max(0, Math.round(c * 0.72)).toString(16).padStart(2, '0');
  return '#' + f(n >> 16) + f((n >> 8) & 255) + f(n & 255);
}

function renderProgress() {
  document.title = 'My Stars · SG Maths Thinkers';
  const rows = visibleLevels().map(L => {
    const ts = allTopics.filter(t => t.level === L.key && TOPICS[t.id]);
    if (!ts.length) return '';
    return `<tr class="lvl-row"><th colspan="3" style="text-align:left">${L.label}</th></tr>` + ts.map(t => {
      const sc = topicScore(TOPICS[t.id]);
      return `<tr><td style="text-align:left"><a href="#/t/${t.id}">${t.feature ? t.title : `Topic ${t.n}: ${t.title}`}</a></td><td>${sc.done}/${sc.total}</td><td><span class="stars bigstars" style="font-size:22px;letter-spacing:2px" aria-label="${sc.stars} of 3 stars">${starStr(sc.stars)}</span></td></tr>`;
    }).join('');
  }).join('');
  const vis = new Set(visibleLevels().map(L => L.key));
  const total = allTopics.filter(t => vis.has(t.level) && TOPICS[t.id]).reduce((a, t) => a + topicScore(TOPICS[t.id]).stars, 0);
  main.innerHTML = `<div class="card" style="display:flex;gap:20px;align-items:center;flex-wrap:wrap">
    <div style="width:120px">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), 'Leo')}</div>
    <div><h1 style="margin:0">My Stars</h1><p style="margin:0">${total ? `You have collected <b style="font-size:26px;color:var(--teal)">${total}</b> ${total === 1 ? 'star' : 'stars'} so far. Keep going!` : 'No stars yet. Pick a topic and have a go!'}</p></div></div>
    <div class="card" style="margin-top:18px;overflow-x:auto"><table class="tbl" style="width:100%"><thead><tr><th style="text-align:left">Topic</th><th>Done</th><th>Stars</th></tr></thead><tbody>${rows}</tbody></table>
    <p><button class="btn alt small" id="resetAll">Clear all my progress</button>${auth.user ? ' <button class="btn alt small" id="delData">Delete my saved data from the server</button>' : ''}</p>
    <p class="priv">${auth.user ? 'Signed in: your results are saved to the class server and your teacher can see them. Stars come from answers checked in your browser, so they show your practice, not an exam mark.' : 'Not signed in: progress stays on this device.'}</p></div>`;
  const del = main.querySelector('#delData');
  if (del) del.onclick = async () => { if (!confirm('Delete everything saved about you on the server (results, learning record and sign-in record)? Your badges will be withdrawn. You stay on the class list and can start again.')) return; await fetch('/api/me/data', { method: 'DELETE', credentials: 'same-origin' }); resetAll(); renderProgress(); };
  main.querySelector('#resetAll').onclick = () => { if (confirm('Clear ALL progress on this device?')) { resetAll(); renderProgress(); } };
}

function renderAbout() {
  document.title = 'For Parents & Teachers · SG Maths Thinkers';
  main.innerHTML = `<div class="card">
  <h1>For parents &amp; teachers</h1>
  <p><b>SG Maths Thinkers</b> is interactive maths enrichment for learners from <b>Primary 1</b> to <b>Secondary 1</b>, in two sections: <b>Primary</b> (P1 to P6) and <b>Secondary</b> (S1 now; S2 and S3 are planned). Every explanation, question and story is <b>original</b> and set in everyday Singapore life. Secondary 1 is organised by question types, with worked examples, exam-style practice and self-check proofs. The scene illustrations at every level, from Primary 1 to Secondary 1, are AI-generated; Leo the lion cub and all maths diagrams are hand-drawn, and every diagram is drawn to match the numbers in its question.</p>
  <h3>How it works</h3>
  <ul>
    <li><b>Let's Explore</b>: a short worked example, revealed one step at a time, so children think before they see the next step.</li>
    <li><b>Remember</b>: the key ideas in a few sentences.</li>
    <li><b>Practise</b>: questions rated ★ to ★★★. A wrong try gives a <i>hint</i> without saying which part is wrong; a second wrong try points back to the key ideas; a third shows the <i>worked solution</i>, and the child can try again. A hint is available any time and a worked solution after a wrong try. Hints and extra tries still earn stars, just fewer than solving it on your own.</li>
    <li><b>Stars</b>: earned per topic (★★★ for 90% or more, with answers solved on your own counting most). Without signing in, progress is stored only in this browser. After signing in, it is saved to the class server.</li>
  </ul>
  <h3>Thinking habits and badges (Primary 1 to 6)</h3>
  <p>For signed-in Primary learners, the site keeps a <b>learning record</b>: each hint, wrong try, worked solution, retry and correct answer. The record is about <i>how</i> a child learns, not a mark. Published rules turn it into evidence for badges such as <b>Keeps going</b>, <b>Learns from help</b>, <b>Steady practice</b> and ten <b>thinking habits</b> (Draw it out, Work backwards, List every case, and so on). Meeting a rule only makes a badge available: the teacher decides whether to award it.</p>
  <p>Badges are <a href="https://www.1edtech.org/standards/open-badges" rel="noopener">Open Badges 3.0</a> credentials, digitally signed, and carry no name or e-mail. Anyone can check one on the <a href="verify.html">badge checker</a>. Each record entry is locked to the one before it, and once a day a single fingerprint of all records is timestamped on the Bitcoin blockchain with OpenTimestamps, so a record cannot be changed afterwards without it showing. Answers are still checked in the child's browser, so a badge shows practice habits, not an exam result. Deleting a child's data deletes their record and withdraws their badges.</p>
  <h3>Levels and prerequisites</h3>
  <p>Each topic is labelled <b>Core</b>, <b>Stretch</b> or <b>Challenge</b>, with a short list of what to know first. These labels describe how demanding a topic is. They are our own judgement and have not yet been tested with learners, so tell us if a topic feels too easy or too hard. Topics can be done in any order. Many topics go beyond the school syllabus on purpose; each topic's note for parents says how it links to school work.</p>
  <h3>Signing in</h3>
  <p>Learners can use the site without signing in; progress then stays on that device. Learners whose Google account has been added to the class list can sign in to keep their progress on every device. Each learner is assigned to the Primary or the Secondary section and sees that section's levels. Their teacher can see their progress, and each learner sees only their own.</p>
  <h3>Typing answers</h3>
  <p>Answer boxes accept whole numbers, decimals (<code>0.625</code>), fractions (<code>7/4</code>), mixed numbers (<code>1 3/4</code>) and negative numbers (<code>-5</code>). Fractions must be in their <b>simplest form</b>: an equal but unsimplified fraction such as <code>10/24</code> gets a gentle "simplify it" nudge. Units such as <code>cm</code> or <code>$</code> are ignored. Some Secondary questions ask for several answers (<code>3 or -5</code>), a pair (<code>(2, -1)</code>), an inequality (<code>x &lt; 2</code>) or an expression (<code>3x - 4</code>); the question says which.</p>
  <p class="note">Spotted a mistake or have an idea? Let us know via the <a href="https://github.com/gisc/sgctxmath/issues" rel="noopener">GitHub project page</a>.</p>
  </div>`;
}

function renderSignIn() {
  document.title = 'Sign in · SG Maths Thinkers';
  main.innerHTML = `<div class="card signin-card"><h1>Sign in</h1>
    <p>Sign in with the Google account your teacher added, to keep your progress on every device.</p>
    <div id="gbtn" style="display:flex;justify-content:center;min-height:44px"></div><p id="smsg" role="status"></p>
    <p class="priv">Your teacher can see your progress. Nothing else is shared.</p></div>`;
  mountSignIn(main.querySelector('#gbtn'), () => { renderAcct(); location.hash = '#/'; route(); }, m => { main.querySelector('#smsg').textContent = m; });
}
function renderAcct() {
  const el = document.getElementById('acct'); if (!el) return;
  const nav = document.querySelector('.topnav');
  nav.querySelector('.adminlink')?.remove();
  nav.querySelector('.habitslink')?.remove();
  if (!auth.enabled) { el.innerHTML = ''; return; }
  if (auth.user) {
    if (auth.user.role === 'admin' || auth.user.track !== 'sec') nav.querySelector('a[href="#/progress"]').insertAdjacentHTML('afterend', '<a class="habitslink" href="#/habits">My Habits</a>');
    if (auth.user.role === 'admin') nav.insertAdjacentHTML('beforeend', '<a class="adminlink" href="#/admin">Teacher</a>');
    el.innerHTML = `<span class="who" title="${esc(auth.user.email)}">${esc((auth.user.name || auth.user.email).split(' ')[0])}</span><span class="sync" id="sync"></span><button type="button" id="out">Sign out</button>`;
    el.querySelector('#out').onclick = async () => { await signOut(); if (auth.gated) location.reload(); else { renderAcct(); location.hash = '#/'; route(); } };
  } else el.innerHTML = '<a class="signin" href="#/signin">Sign in</a>';
}
window.addEventListener('sgx-sync', e => {
  const el = document.getElementById('sync'); if (el) el.textContent = { saved: 'Saved', offline: 'Offline, will retry', expired: 'Signed out', rejected: 'Not saved' }[e.detail] || '';
  if (e.detail === 'expired') location.reload();
});
await initAuth(); renderAcct();
route();
