(function(){
  'use strict';

  /* ---------- 雪花 ---------- */
  var canvas = document.getElementById('snow');
  var ctx = canvas.getContext('2d');
  var W = 0, H = 0, flakes = [], dpr = Math.min(window.devicePixelRatio || 1, 2);

  function makeFlake(init){
    var depth = Math.random();
    return {
      x: Math.random() * W,
      y: init ? Math.random() * H : -20,
      r: 0.6 + depth * 2.3,
      sp: 0.22 + depth * 1.15,
      drift: (Math.random() - 0.5) * 0.45,
      phase: Math.random() * Math.PI * 2,
      a: 0.2 + depth * 0.6
    };
  }

  function resize(){
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var count = Math.round(Math.min(150, Math.max(45, W / 8)));
    flakes = [];
    for (var i = 0; i < count; i++) flakes.push(makeFlake(true));
  }

  function snowTick(){
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < flakes.length; i++){
      var f = flakes[i];
      f.y += f.sp;
      f.phase += 0.011;
      f.x += Math.sin(f.phase) * 0.55 + f.drift;
      if (f.y > H + 20) { flakes[i] = makeFlake(false); continue; }
      if (f.x > W + 15) f.x = -15;
      if (f.x < -15) f.x = W + 15;
      ctx.beginPath();
      ctx.fillStyle = 'rgba(255,255,255,' + f.a + ')';
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(snowTick);
  }

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(snowTick);

  /* ---------- 星空 ---------- */
  var starWrap = document.getElementById('stars');
  var starHtml = '';
  for (var s = 0; s < 64; s++){
    var size = (Math.random() * 1.5 + 0.6).toFixed(2);
    starHtml += '<span style="left:' + (Math.random() * 100).toFixed(2) + '%;top:' +
      (Math.random() * 68).toFixed(2) + '%;width:' + size + 'px;height:' + size +
      'px;animation-delay:' + (Math.random() * 4).toFixed(2) + 's;opacity:0.4"></span>';
  }
  starWrap.innerHTML = starHtml;

  /* ---------- 圣诞树彩灯 ---------- */
  var lightPoints = [
    [85.2,316.6],[107.6,295.8],[130,275],[152.4,254.2],[174.8,233.4],
    [314.8,316.6],[292.4,295.8],[270,275],[247.6,254.2],[225.2,233.4],
    [105.7,248.4],[124.1,229.2],[142.5,210],[160.9,190.8],[179.3,171.6],
    [294.3,248.4],[275.9,229.2],[257.5,210],[239.1,190.8],[220.7,171.6],
    [126.2,180.2],[140.6,162.6],[155,145],[169.4,127.4],[183.8,109.8],
    [273.8,180.2],[259.4,162.6],[245,145],[230.6,127.4],[216.2,109.8]
  ];
  var lightColors = ['#ffd98e','#ff9c9c','#a8f0d4','#fff6d8','#ffcf7a'];
  var svgNS = 'http://www.w3.org/2000/svg';
  var lightGroup = document.getElementById('lights');

  lightPoints.forEach(function(p, i){
    var c = document.createElementNS(svgNS, 'circle');
    c.setAttribute('cx', p[0]);
    c.setAttribute('cy', p[1]);
    c.setAttribute('r', i % 3 === 0 ? 2.9 : 2.3);
    c.setAttribute('fill', lightColors[i % lightColors.length]);
    c.setAttribute('class', 'bulb');
    c.style.animationDelay = ((i * 0.13) % 1.9).toFixed(2) + 's';
    lightGroup.appendChild(c);
  });

  /* ---------- 粒子爆闪 ---------- */
  function burst(x, y){
    var colors = ['#ffe3a8','#fff6e2','#f2c86b','#ff9f9f','#a8f0d4'];
    for (var i = 0; i < 18; i++){
      var p = document.createElement('span');
      var color = colors[i % colors.length];
      var ang = Math.random() * Math.PI * 2;
      var dist = 40 + Math.random() * 90;
      p.className = 'spark';
      p.style.left = x + 'px';
      p.style.top = y + 'px';
      p.style.background = color;
      p.style.boxShadow = '0 0 8px ' + color;
      p.style.width = p.style.height = (2 + Math.random() * 4).toFixed(1) + 'px';
      p.style.setProperty('--tx', (Math.cos(ang) * dist).toFixed(1) + 'px');
      p.style.setProperty('--ty', (Math.sin(ang) * dist).toFixed(1) + 'px');
      document.body.appendChild(p);
      (function(el){ setTimeout(function(){ el.remove(); }, 950); })(p);
    }
  }

  /* ---------- 树点击 ---------- */
  var tree = document.getElementById('tree');
  tree.addEventListener('click', function(e){
    tree.classList.add('blaze');
    setTimeout(function(){ tree.classList.remove('blaze'); }, 1800);
    burst(e.clientX, e.clientY);
  });

  /* ---------- 拆礼物 ---------- */
  var cta = document.getElementById('openGift');
  cta.addEventListener('click', function(e){
    var r = cta.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2);
    tree.classList.add('blaze');
    setTimeout(function(){ tree.classList.remove('blaze'); }, 1800);
    document.getElementById('letterSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(function(){ envelopeBox.classList.add('open'); }, 520);
  });

  /* ---------- 信封 ---------- */
  var envelopeBox = document.getElementById('envelopeBox');
  var envelope = document.getElementById('envelope');
  var foldBtn = document.getElementById('foldBtn');

  function openEnvelope(){
    if (envelopeBox.classList.contains('open')) return;
    envelopeBox.classList.add('open');
    var r = envelope.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2);
  }
  function closeEnvelope(){
    envelopeBox.classList.remove('open');
    setTimeout(function(){
      document.getElementById('letterSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  }

  envelope.addEventListener('click', openEnvelope);
  envelope.addEventListener('keydown', function(e){
    if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); openEnvelope(); }
  });
  foldBtn.addEventListener('click', closeEnvelope);

  /* ---------- 祝福卡 ---------- */
  var blessings = (window.XMAS_BLESSINGS && window.XMAS_BLESSINGS.length) ? window.XMAS_BLESSINGS : [
    '愿你被世界温柔以待，也永远有重新出发的勇气。',
    '今年的遗憾，都是明年惊喜的铺垫。',
    '愿你想要的，都会悄悄出现在圣诞树下。',
    '愿你所求皆如愿，所行化坦途。',
    '愿你熬夜不掉头发，早起不犯困。',
    '愿你的好运多到用不完。',
    '愿你身边总有聊得来的朋友，也总有好吃的饭局。',
    '愿你所有的努力，都被听见回响。'
  ];
  var blessCard = document.getElementById('blessCard');
  var cardText = document.getElementById('cardText');
  var cardNo = document.getElementById('cardNo');
  var drawBtn = document.getElementById('drawBtn');
  var lastIndex = 0;
  var busy = false;

  function drawCard(){
    if (busy) return;
    busy = true;
    var next = Math.floor(Math.random() * blessings.length);
    if (next === lastIndex) next = (next + 1) % blessings.length;
    lastIndex = next;

    blessCard.classList.add('flipping');
    setTimeout(function(){
      cardText.textContent = blessings[next];
      cardNo.textContent = 'No.' + String(next + 1).padStart(2, '0');
      blessCard.classList.remove('flipping');
      var r = blessCard.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2);
      setTimeout(function(){ busy = false; }, 420);
    }, 330);
  }
  drawBtn.addEventListener('click', drawCard);

  /* ---------- 倒计时 ---------- */
  var cdD = document.getElementById('cdD');
  var cdH = document.getElementById('cdH');
  var cdM = document.getElementById('cdM');
  var cdS = document.getElementById('cdS');
  var cdNote = document.querySelector('.count-note span');

  function nextChristmas(){
    var now = new Date();
    var y = now.getFullYear();
    var t = new Date(y, 11, 25, 0, 0, 0).getTime();
    if (now.getTime() > t) t = new Date(y + 1, 11, 25, 0, 0, 0).getTime();
    return t;
  }

  var target = nextChristmas();

  function pad(n){ return String(n).padStart(2, '0'); }

  function tick(){
    var diff = target - Date.now();
    if (diff <= 0){
      cdD.textContent = '00'; cdH.textContent = '00';
      cdM.textContent = '00'; cdS.textContent = '00';
      if (cdNote) cdNote.textContent = '圣诞快乐！';
      clearInterval(cdTimer);
      return;
    }
    var d = Math.floor(diff / 86400000);
    var h = Math.floor(diff / 3600000) % 24;
    var m = Math.floor(diff / 60000) % 60;
    var sec = Math.floor(diff / 1000) % 60;
    cdD.textContent = pad(d);
    cdH.textContent = pad(h);
    cdM.textContent = pad(m);
    cdS.textContent = pad(sec);
  }
  var cdTimer = setInterval(tick, 1000);
  tick();

  /* ---------- 清单 ---------- */
  var STORAGE_KEY = 'xmas-list-2026-v2';
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {}; } catch (err) { saved = {}; }

  var items = document.querySelectorAll('.check-item');
  Array.prototype.forEach.call(items, function(item, i){
    if (saved[i]) item.classList.add('done');
    item.addEventListener('click', function(){
      item.classList.toggle('done');
      saved[i] = item.classList.contains('done');
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(saved)); } catch (err) {}
      if (item.classList.contains('done')){
        var r = item.getBoundingClientRect();
        burst(r.left + 22, r.top + r.height / 2);
      }
    });
  });

  /* ---------- 滚动显现 ---------- */
  if ('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting){
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function(el){
      io.observe(el);
    });
  } else {
    Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function(el){
      el.classList.add('in');
    });
  }

  /* ---------- 音乐（代码合成的 Jingle Bells，带和弦与铃铛） ---------- */
  var FREQ = {
    'C3':130.81,'D3':146.83,'E3':164.81,'F3':174.61,'G3':196.00,'A3':220.00,'B3':246.94,
    'C4':261.63,'D4':293.66,'E4':329.63,'F4':349.23,'G4':392.00,'A4':440.00,'B4':493.88,'C5':523.25
  };
  var BEAT = 0.33;
  var melody = [
    ['E4',1],['E4',1],['E4',2],
    ['E4',1],['E4',1],['E4',2],
    ['E4',1],['G4',1],['C4',1.5],['D4',0.5],['E4',3.5],
    ['F4',1],['F4',1],['F4',1.5],['F4',0.5],
    ['F4',1],['E4',1],['E4',1],['E4',0.5],['E4',0.5],
    ['E4',1],['D4',1],['D4',1],['E4',1],['D4',2],['G4',2],
    ['E4',1],['E4',1],['E4',2],
    ['E4',1],['E4',1],['E4',2],
    ['E4',1],['G4',1],['C4',1.5],['D4',0.5],['E4',3.5],
    ['F4',1],['F4',1],['F4',1.5],['F4',0.5],
    ['F4',1],['E4',1],['E4',1],['E4',0.5],['E4',0.5],
    ['G4',1],['G4',1],['F4',1],['D4',1],['C4',4]
  ];

  var CHORDS = {
    'C':  ['C3','E3','G3'],
    'F':  ['F3','A3','C4'],
    'G7': ['G3','B3','D4','F4']
  };
  var BASS = { 'C':'C3', 'F':'F3', 'G7':'G3' };
  var PROG = ['C','C','C','G7','F','C','G7','C','C','C','C','G7','F','C','G7','C'];

  var audioCtx = null, master = null, comp = null, noiseBuf = null;
  var playing = false, loopTimer = null;
  var musicBtn = document.getElementById('musicBtn');
  var musicTip = document.getElementById('musicTip');

  function ensureAudio(){
    if (!audioCtx){
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      audioCtx = new AC();
      comp = audioCtx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.knee.value = 20;
      comp.ratio.value = 5;
      comp.attack.value = 0.005;
      comp.release.value = 0.25;
      master = audioCtx.createGain();
      master.gain.value = 1;
      master.connect(comp);
      comp.connect(audioCtx.destination);
    }
    return true;
  }

  function tone(freq, time, dur, type, peak, attack){
    var osc = audioCtx.createOscillator();
    var g = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, time);
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(peak, time + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    osc.connect(g);
    g.connect(master);
    osc.start(time);
    osc.stop(time + dur + 0.05);
  }

  function bell(time, peak){
    if (!noiseBuf){
      var len = Math.floor(audioCtx.sampleRate * 0.22);
      noiseBuf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (var k = 0; k < len; k++) d[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / len, 3);
    }
    var src = audioCtx.createBufferSource();
    src.buffer = noiseBuf;
    var hp = audioCtx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 5400;
    var g = audioCtx.createGain();
    g.gain.value = peak;
    src.connect(hp);
    hp.connect(g);
    g.connect(master);
    src.start(time);
  }

  function playLoop(){
    if (!playing || !audioCtx) return;
    var t0 = audioCtx.currentTime + 0.1;
    var t = t0;
    var i;

    for (i = 0; i < melody.length; i++){
      var n = melody[i];
      var dur = n[1] * BEAT;
      var f = FREQ[n[0]];
      tone(f, t, Math.max(0.18, dur * 0.92), 'triangle', 0.30, 0.012);
      tone(f * 2, t, Math.max(0.12, dur * 0.5), 'sine', 0.09, 0.008);
      t += dur;
    }
    var total = t - t0;

    for (i = 0; i < PROG.length; i++){
      var start = t0 + i * 4 * BEAT;
      if (start >= t0 + total - 0.01) break;
      var chord = CHORDS[PROG[i]];
      for (var c = 0; c < chord.length; c++){
        tone(FREQ[chord[c]], start, 4 * BEAT * 0.98, 'sine', 0.055, 0.09);
      }
    }

    var nb = Math.floor(total / BEAT);
    for (i = 0; i < nb; i++){
      var bar = Math.floor(i / 4) % PROG.length;
      tone(FREQ[BASS[PROG[bar]]], t0 + i * BEAT, BEAT * 0.85, 'triangle', 0.13, 0.01);
      bell(t0 + i * BEAT, i % 2 === 0 ? 0.09 : 0.045);
    }

    loopTimer = setTimeout(playLoop, Math.max(250, total * 1000 - 90));
  }

  musicBtn.addEventListener('click', function(){
    if (!ensureAudio()) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    playing = !playing;
    musicBtn.classList.toggle('playing', playing);
    if (musicTip) musicTip.style.display = 'none';

    if (playing){
      master.gain.cancelScheduledValues(audioCtx.currentTime);
      master.gain.setValueAtTime(0.9, audioCtx.currentTime);
      playLoop();
    } else {
      if (loopTimer) { clearTimeout(loopTimer); loopTimer = null; }
      master.gain.cancelScheduledValues(audioCtx.currentTime);
      master.gain.setValueAtTime(master.gain.value, audioCtx.currentTime);
      master.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.3);
    }
  });
})();
