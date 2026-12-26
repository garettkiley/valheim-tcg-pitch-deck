(function(){
'use strict';
var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var root = document.documentElement;

/* ---------- reveal fallback: nothing stays invisible ---------- */
function revealAll(){ document.querySelectorAll('.rv:not(.in)').forEach(function(e){ e.classList.add('in'); }); }
if (!('IntersectionObserver' in window)) revealAll();
window.addEventListener('load', function(){
  setTimeout(function(){
    /* reveal anything already scrolled past or sitting in view that the observer missed */
    document.querySelectorAll('.rv:not(.in)').forEach(function(e){
      var r = e.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) e.classList.add('in');
    });
  }, 1200);
});
setTimeout(function(){
  document.querySelectorAll('.rv:not(.in)').forEach(function(e){
    var r = e.getBoundingClientRect();
    if (r.bottom < 0) e.classList.add('in');
  });
}, 6000);

/* ---------- hearth embers + glowing ash (visible on mobile) ---------- */
var cv = document.getElementById('embers');
if (cv && !reduce) {
  var cx = cv.getContext('2d'), W = 0, H = 0, P = [], A = [];
  var mobile = window.innerWidth < 700;
  var dpr = Math.min(mobile ? 2 : 1.5, window.devicePixelRatio || 1);
  function size(){ W = window.innerWidth; H = window.innerHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cx.setTransform(dpr,0,0,dpr,0,0); }
  size(); window.addEventListener('resize', function(){ mobile = window.innerWidth < 700; size(); });
  var N = mobile ? 34 : 70, NA = mobile ? 14 : 26;
  function spawn(p, init){
    p.x = Math.random() * W; p.y = init ? Math.random() * H : H + 14;
    p.r = (mobile ? 1.3 : 1.2) + Math.random() * (mobile ? 2.2 : 2.4);
    p.vy = -(Math.random() * 0.55 + 0.28); p.vx = (Math.random() - 0.5) * 0.3;
    p.life = Math.random() * 0.45 + 0.55; p.hue = Math.random() < 0.8 ? 22 + Math.random() * 20 : 178 + Math.random() * 14;
    p.ph = Math.random() * 6.28; return p;
  }
  function spawnAsh(p, init){ p.x = Math.random() * W; p.y = init ? Math.random() * H : H + 8; p.r = 0.6 + Math.random() * 0.9; p.vy = -(Math.random() * 0.25 + 0.08); p.vx = (Math.random() - 0.5) * 0.2; p.ph = Math.random() * 6.28; return p; }
  for (var i = 0; i < N; i++) P.push(spawn({}, true));
  for (var j = 0; j < NA; j++) A.push(spawnAsh({}, true));
  var running = true, last = 0;
  document.addEventListener('visibilitychange', function(){ running = document.visibilityState === 'visible'; if (running) requestAnimationFrame(tick); });
  function tick(t){
    if (!running) return;
    if (t - last < 15) { requestAnimationFrame(tick); return; }
    last = t;
    cx.clearRect(0, 0, W, H);
    cx.globalCompositeOperation = 'lighter';
    for (var k = 0; k < A.length; k++) {
      var a = A[k]; a.ph += 0.012; a.x += a.vx + Math.sin(a.ph) * 0.25; a.y += a.vy;
      if (a.y < -8) spawnAsh(a, false);
      cx.fillStyle = 'rgba(214,222,230,' + (0.22 + 0.18 * Math.sin(a.ph * 2)).toFixed(3) + ')';
      cx.beginPath(); cx.arc(a.x, a.y, a.r, 0, 6.283); cx.fill();
    }
    for (var m = 0; m < P.length; m++) {
      var p = P[m]; p.ph += 0.025; p.x += p.vx + Math.sin(p.ph) * 0.22; p.y += p.vy;
      if (p.y < -14) spawn(p, false);
      var al = p.life * (0.6 + 0.35 * Math.sin(p.ph * 1.7));
      var R = p.r * 4.2;
      var g = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, R);
      var cyan = p.hue > 100;
      g.addColorStop(0, 'hsla(' + p.hue + ',100%,' + (cyan ? 84 : 70) + '%,' + Math.min(1, al * 1.15).toFixed(3) + ')');
      g.addColorStop(0.35, 'hsla(' + p.hue + ',100%,' + (cyan ? 70 : 56) + '%,' + (al * 0.55).toFixed(3) + ')');
      g.addColorStop(1, 'hsla(' + p.hue + ',100%,55%,0)');
      cx.fillStyle = g; cx.beginPath(); cx.arc(p.x, p.y, R, 0, 6.283); cx.fill();
      cx.fillStyle = 'hsla(' + p.hue + ',100%,' + (cyan ? 92 : 82) + '%,' + Math.min(1, al + 0.1).toFixed(3) + ')';
      cx.beginPath(); cx.arc(p.x, p.y, p.r * 0.55, 0, 6.283); cx.fill();
    }
    cx.globalCompositeOperation = 'source-over';
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ---------- biome progression rail ---------- */
var rail = document.getElementById('biome-rail');
var biomes = {
  meadows:     {name:'Meadows',      c:'#9ccc5b', rgb:'156,204,91'},
  blackforest: {name:'Black Forest', c:'#3fc1a0', rgb:'63,193,160'},
  swamp:       {name:'Swamp',        c:'#b9c46a', rgb:'185,196,106'},
  mountain:    {name:'Mountain',     c:'#9fd0f0', rgb:'159,208,240'},
  plains:      {name:'Plains',       c:'#f0c24e', rgb:'240,194,78'},
  mistlands:   {name:'Mistlands',    c:'#5ce1e6', rgb:'92,225,230'},
  ashlands:    {name:'Ashlands',     c:'#ff7b2c', rgb:'255,123,44'}
};
var order = ['meadows','blackforest','swamp','mountain','plains','mistlands','ashlands'];
var secBiome = {top:'meadows',opportunity:'meadows',engine:'blackforest',cards:'swamp',gameplay:'mountain',products:'plains',synergy:'mistlands',gtm:'mistlands',roadmap:'ashlands',team:'ashlands',contact:'ashlands'};
var nodes = rail ? Array.prototype.slice.call(rail.querySelectorAll('li')) : [];
var nowEl = document.getElementById('br-now'), fill = document.getElementById('br-fill');
var activeBiome = '';
function setBiome(b){
  if (!b || b === activeBiome) return;
  activeBiome = b;
  var info = biomes[b], idx = order.indexOf(b);
  root.setAttribute('data-biome', b);
  root.style.setProperty('--biome', info.c);
  root.style.setProperty('--biome-rgb', info.rgb);
  nodes.forEach(function(n, i){ n.classList.toggle('on', i === idx); n.classList.toggle('past', i < idx); });
  if (nowEl) nowEl.textContent = info.name;
  if (fill) fill.style.width = (((idx + 1) / order.length) * 100).toFixed(1) + '%';
}
function biomeOnScroll(){
  var mid = window.innerHeight * 0.42, best = 'meadows';
  var secs = document.querySelectorAll('section[id]');
  for (var i = 0; i < secs.length; i++) {
    var r = secs[i].getBoundingClientRect();
    if (r.top <= mid && r.bottom > mid) { best = secBiome[secs[i].id] || best; break; }
  }
  setBiome(best);
}
var ticking = false;
window.addEventListener('scroll', function(){ if (!ticking) { ticking = true; requestAnimationFrame(function(){ biomeOnScroll(); ticking = false; }); } }, {passive:true});
biomeOnScroll();

/* ---------- animated stat counters ---------- */
function parseStat(txt){
  var m = txt.match(/^([^\d]*)([\d][\d,.]*)(.*)$/);
  if (!m) return null;
  var numStr = m[2].replace(/,/g, '');
  var val = parseFloat(numStr);
  if (isNaN(val)) return null;
  var dec = (numStr.split('.')[1] || '').length;
  return {pre:m[1], val:val, post:m[3], dec:dec, comma:m[2].indexOf(',') >= 0, range:/\bto\b/.test(m[3])};
}
function fmt(v, s){
  var out = s.dec ? v.toFixed(s.dec) : String(Math.round(v));
  if (s.comma) out = Math.round(v).toLocaleString('en-US');
  return s.pre + out + s.post;
}
function countUp(el){
  var s = el.__stat; if (!s || el.__done) return; el.__done = true;
  if (reduce) { el.textContent = el.__final; return; }
  var t0 = performance.now(), dur = 1500;
  (function step(t){
    var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    el.textContent = fmt(s.val * e, s);
    if (k < 1) requestAnimationFrame(step); else el.textContent = el.__final;
  })(t0);
}
var counters = [];
document.querySelectorAll('.hero-stats b, .stat b, .ks-num').forEach(function(el){
  var txt = el.textContent.trim();
  var s = parseStat(txt);
  if (!s || s.range) return;
  el.__stat = s; el.__final = txt; counters.push(el);
});
if ('IntersectionObserver' in window && counters.length) {
  var cio = new IntersectionObserver(function(ents){ ents.forEach(function(en){ if (en.isIntersecting) { countUp(en.target); cio.unobserve(en.target); } }); }, {threshold:0.4});
  counters.forEach(function(el){ cio.observe(el); });
  setTimeout(function(){ counters.forEach(function(el){ if (!el.__done && el.getBoundingClientRect().top < window.innerHeight) countUp(el); }); }, 2500);
}

/* ---------- Valheim HUD: food bar + stamina/health ---------- */
var slots = Array.prototype.slice.call(document.querySelectorAll('.food-slot'));
var hpBar = document.getElementById('hud-hp'), stBar = document.getElementById('hud-st');
var hpVal = document.getElementById('hud-hp-val'), stVal = document.getElementById('hud-st-val');
var foodNote = document.getElementById('hud-food-note');
var BASE_HP = 25, BASE_ST = 50;
var foodTouched = 0, foodTimer = null, foodVisible = false;
function renderFood(msg){
  var hp = BASE_HP, st = BASE_ST, n = 0;
  slots.forEach(function(s){ if (s.classList.contains('on')) { hp += +s.getAttribute('data-hp'); st += +s.getAttribute('data-stam'); n++; } });
  var maxHp = BASE_HP + 10 + 45 + 55, maxSt = BASE_ST + 35 + 15 + 20;
  if (hpBar) { hpBar.style.width = Math.max(8, hp / maxHp * 100).toFixed(1) + '%'; hpBar.parentNode.classList.remove('bump'); void hpBar.parentNode.offsetWidth; hpBar.parentNode.classList.add('bump'); }
  if (stBar) { stBar.style.width = Math.max(8, st / maxSt * 100).toFixed(1) + '%'; stBar.parentNode.classList.remove('bump'); void stBar.parentNode.offsetWidth; stBar.parentNode.classList.add('bump'); }
  if (hpVal) hpVal.textContent = hp;
  if (stVal) stVal.textContent = st;
  if (foodNote) foodNote.textContent = msg || (n + ' of 3 foods slotted. Feast keeps Health and Stamina topped up each Dawn.');
}
slots.forEach(function(s){
  s.addEventListener('click', function(){
    foodTouched = Date.now();
    var on = s.classList.toggle('on');
    s.setAttribute('aria-pressed', on ? 'true' : 'false');
    s.classList.remove('pulse'); void s.offsetWidth; s.classList.add('pulse');
    var nm = s.querySelector('b').textContent, bonus = s.querySelector('em').textContent;
    renderFood(on ? nm + ' slotted: ' + bonus + '.' : nm + ' removed from the Food Bar.');
  });
});
function autoFood(){
  if (!foodVisible || reduce || Date.now() - foodTouched < 9000) return;
  var idx = autoFood.i = ((autoFood.i || 0) + 1) % (slots.length + 1);
  if (idx === 0) { slots.forEach(function(s){ s.classList.add('on'); s.setAttribute('aria-pressed','true'); }); renderFood(); return; }
  var s = slots[idx - 1];
  slots.forEach(function(x){ x.classList.add('on'); });
  s.classList.remove('on'); s.classList.add('pulse');
  setTimeout(function(){ s.classList.remove('pulse'); }, 600);
  renderFood(s.querySelector('b').textContent + ' digesting. Slot a fresh food to refill.');
  setTimeout(function(){
    if (Date.now() - foodTouched < 9000) return;
    s.classList.add('on'); s.classList.remove('pulse'); void s.offsetWidth; s.classList.add('pulse');
    renderFood(s.querySelector('b').textContent + ' slotted: ' + s.querySelector('em').textContent + '.');
  }, 1600);
}

/* ---------- Sacrificial Stones altar ---------- */
var stones = Array.prototype.slice.call(document.querySelectorAll('.altar-stone'));
var altarPower = document.getElementById('altar-power'), altarDesc = document.getElementById('altar-desc'), altarStatus = document.getElementById('altar-status');
var altarTouched = 0, altarVisible = false;
function activateStone(st, user){
  stones.forEach(function(x){ var on = x === st; x.classList.toggle('on', on); x.classList.toggle('ready', !on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  if (altarPower) altarPower.textContent = st.getAttribute('data-power');
  if (altarDesc) altarDesc.textContent = st.getAttribute('data-desc');
  if (altarStatus) { altarStatus.classList.remove('flash'); void altarStatus.offsetWidth; altarStatus.classList.add('flash'); }
  if (user) altarTouched = Date.now();
}
stones.forEach(function(st){ st.addEventListener('click', function(){ activateStone(st, true); }); });
stones.forEach(function(x){ if (!x.classList.contains('on')) x.classList.add('ready'); });
function autoAltar(){
  if (!altarVisible || reduce || Date.now() - altarTouched < 9000 || !stones.length) return;
  var cur = stones.findIndex(function(x){ return x.classList.contains('on'); });
  activateStone(stones[(cur + 1) % stones.length], false);
}
if ('IntersectionObserver' in window) {
  var hud = document.getElementById('hud');
  if (hud) new IntersectionObserver(function(en){ en.forEach(function(x){ foodVisible = altarVisible = x.isIntersecting; }); }, {threshold:0.2}).observe(hud);
} else { foodVisible = altarVisible = true; }
setInterval(autoFood, 4200);
setInterval(autoAltar, 3600);

/* ---------- hero fan cards: gentle float ---------- */
})();
