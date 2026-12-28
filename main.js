(function(){
'use strict';
var D = window.VALHEIM_DATA || {cards:[],ladder:[],phases:[]};
var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* nav + progress */
var tog = document.getElementById('nav-toggle'), mnav = document.getElementById('mobile-nav');
if (tog) tog.addEventListener('click', function(){ var o = mnav.classList.toggle('open'); tog.setAttribute('aria-expanded', o ? 'true' : 'false'); });
if (mnav) mnav.addEventListener('click', function(e){ if (e.target.tagName === 'A') { mnav.classList.remove('open'); tog.setAttribute('aria-expanded','false'); } });
var prog = document.getElementById('progress');
function onScroll(){ var h = document.documentElement; var p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight); if (prog) prog.style.width = (p * 100).toFixed(2) + '%'; }
window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

/* scroll reveals */
function bindReveal(root){
  var els = (root || document).querySelectorAll('.rv:not(.in)');
  if (!('IntersectionObserver' in window)) { els.forEach(function(e){ e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function(ents){ ents.forEach(function(en){ if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, {rootMargin:'0px 0px -8% 0px', threshold:0.08});
  els.forEach(function(e){ io.observe(e); });
}

/* ember + mist particles */
var cv = document.getElementById('embers');
if (false && cv && !reduce) { /* v3: ember rendering moved to app.js */
  var cx = cv.getContext('2d'), W = 0, H = 0, P = [], dpr = Math.min(2, window.devicePixelRatio || 1);
  function size(){ W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr,0,0,dpr,0,0); }
  size(); window.addEventListener('resize', size);
  var N = window.innerWidth < 700 ? 26 : 54;
  function spawn(p, init){ p.x = Math.random() * W; p.y = init ? Math.random() * H : H + 10; p.r = Math.random() * 1.8 + 0.6; p.vy = -(Math.random() * 0.5 + 0.18); p.vx = (Math.random() - 0.5) * 0.25; p.life = Math.random() * 0.6 + 0.4; p.hue = Math.random() < 0.82 ? 28 + Math.random() * 18 : 195; p.ph = Math.random() * 6.28; return p; }
  for (var i = 0; i < N; i++) P.push(spawn({}, true));
  (function tick(t){
    cx.clearRect(0, 0, W, H);
    for (var i = 0; i < P.length; i++) {
      var p = P[i]; p.ph += 0.02; p.x += p.vx + Math.sin(p.ph) * 0.18; p.y += p.vy;
      if (p.y < -12) spawn(p, false);
      var a = p.life * (0.45 + 0.35 * Math.sin(p.ph * 1.7));
      var g = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
      g.addColorStop(0, 'hsla(' + p.hue + ',95%,' + (p.hue > 100 ? 82 : 64) + '%,' + a + ')');
      g.addColorStop(1, 'hsla(' + p.hue + ',95%,60%,0)');
      cx.fillStyle = g; cx.beginPath(); cx.arc(p.x, p.y, p.r * 5, 0, 6.283); cx.fill();
    }
    requestAnimationFrame(tick);
  })();
}

/* cards: grid, tilt, inspector */
var grid = document.getElementById('card-grid');
var insp = { img:'ci-img', tier:'ci-tier', rarity:'ci-rarity', name:'ci-name', role:'ci-role', cost:'ci-cost', left:'ci-left', right:'ci-right', tt:'ci-trig-t', tp:'ci-trig-p', lore:'ci-lore' };
Object.keys(insp).forEach(function(k){ insp[k] = document.getElementById(insp[k]); });
function show(c, el){
  if (!c) return;
  insp.img.src = 'assets/cards/' + c.slug + '.jpg?v=9'; insp.img.alt = c.name + ' card';
  insp.tier.textContent = c.tier; insp.rarity.textContent = c.rarity; insp.name.textContent = c.name; insp.role.textContent = c.role;
  insp.cost.textContent = c.cost; insp.left.textContent = c.left; insp.right.textContent = c.right;
  var badgeName = function(v){ var m = String(v || '').match(/[A-Za-z]+\s*$/); if (!m) return ''; var w = m[0].trim().toUpperCase(); return (w === 'PWR' || w === 'HP') ? w : w.charAt(0) + w.slice(1).toLowerCase(); };
  var ll = document.getElementById('ci-left-label'), rl = document.getElementById('ci-right-label');
  if (ll) ll.textContent = badgeName(c.left); if (rl) rl.textContent = badgeName(c.right);
  insp.tt.textContent = c.trigTitle; insp.tp.textContent = c.text; insp.lore.textContent = c.lore;
  grid.querySelectorAll('.tcard').forEach(function(t){ t.classList.toggle('active', t === el); });
}
if (grid) {
  D.cards.forEach(function(c, i){
    var t = document.createElement('div');
    t.className = 'tcard rv fx-' + (c.fx || 'normal'); t.style.setProperty('--d', i % 3); t.tabIndex = 0; t.setAttribute('role','button'); t.setAttribute('aria-label', 'Inspect ' + c.name);
    t.innerHTML = '<img src="assets/cards/web/' + c.slug + '.webp?v=9" alt="' + c.name + ' sample card" loading="lazy" width="600" height="800"><span class="glare"></span><span class="foilsheen"></span><span class="tag">' + c.tier.split(' · ')[1] + '</span>';
    t.addEventListener('click', function(){ show(c, t); if (window.innerWidth < 900) document.getElementById('card-inspector').scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block:'start'}); });
    t.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(c, t); } });
    t.addEventListener('pointermove', function(e){
      var r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      t.classList.add('tilting');
      t.style.transform = 'rotateY(' + ((x - 0.5) * 18).toFixed(2) + 'deg) rotateX(' + ((0.5 - y) * 18).toFixed(2) + 'deg) translateZ(10px)';
      t.style.setProperty('--mx', (x * 100) + '%'); t.style.setProperty('--my', (y * 100) + '%');
      t.style.setProperty('--gx', (x * 100) + '%'); t.style.setProperty('--gy', (y * 100) + '%');
    });
    t.addEventListener('pointerleave', function(){ t.classList.remove('tilting'); t.style.transform = ''; });
    grid.appendChild(t);
  });
  var first = grid.querySelector('.tcard[aria-label="Inspect Grom, Son of Hask"]') || grid.firstChild;
  show(D.cards.filter(function(c){ return c.slug === 'grom'; })[0] || D.cards[0], first);
}

/* rarity ladder */
var lad = document.getElementById('ladder'), lc = ['#cdbfa5','#ff8ad8','#e2b04f','#ffd76a','#5cf0ff','#7ff5d8'];
if (lad) D.ladder.forEach(function(r, i){
  var d = document.createElement('div'); d.className = 'rung rv'; d.style.setProperty('--c', lc[i] || '#e2b04f'); d.style.setProperty('--d', i);
  d.innerHTML = '<small>' + r.tier.toUpperCase() + '</small><b>' + r.name + '</b><p>' + r.note + '</p>'; lad.appendChild(d);
});

/* gameplay explorer */
var ph = D.phases || [], cur = 0, auto = null, bc = {1:'#78a23f',2:'#2f7259',3:'#6f7a30',4:'#8fb5d2'};
var $ = function(id){ return document.getElementById(id); };
var dots = $('b-dots');
if (dots) ph.forEach(function(p, i){ var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Step ' + p.step); b.addEventListener('click', function(){ stop(); go(i); }); dots.appendChild(b); });
document.querySelectorAll('#biome-track div').forEach(function(d){ d.style.setProperty('--bc', bc[d.getAttribute('data-b')]); });
function go(i){
  if (!ph.length) return; cur = (i + ph.length) % ph.length; var p = ph[cur];
  $('b-turn').textContent = p.turn; $('b-step').textContent = 'STEP ' + p.step + ' / 0' + ph.length;
  $('b-stam').textContent = p.staminaLabel; $('b-hero').textContent = p.heroLabel; $('b-cap').textContent = p.cap;
  var pips = $('pips'); pips.innerHTML = ''; for (var k = 1; k <= 7; k++) { var e = document.createElement('i'); if (k <= p.comfortPips) e.className = 'on'; pips.appendChild(e); }
  document.querySelectorAll('#biome-track div').forEach(function(d){ var b = +d.getAttribute('data-b'); d.classList.toggle('on', b <= p.biomeLevel); d.classList.toggle('cur', b === p.biomeLevel); });
  [['hearth','z-hearth'],['field','z-field'],['boss','z-boss']].forEach(function(z){ var el = $(z[1]), zd = p.zones[z[0]]; el.className = 'zone' + (zd.cls ? ' ' + zd.cls : ''); el.querySelector('p').textContent = zd.status; });
  dots.querySelectorAll('button').forEach(function(b, j){ b.classList.toggle('on', j === cur); });
}
function stop(){ if (auto) { clearInterval(auto); auto = null; } }
if ($('b-prev')) { $('b-prev').addEventListener('click', function(){ stop(); go(cur - 1); }); $('b-next').addEventListener('click', function(){ stop(); go(cur + 1); }); }
go(0);
if (!reduce && ph.length && 'IntersectionObserver' in window) {
  var bo = new IntersectionObserver(function(en){ en.forEach(function(x){ if (x.isIntersecting && !auto) auto = setInterval(function(){ go(cur + 1); }, 6500); else if (!x.isIntersecting) stop(); }); }, {threshold:0.35});
  bo.observe($('board'));
}

bindReveal();
})();
