/* Hatua clips: short animated explainers built from each topic's own lesson
   and a computer-checked worked example. Narration uses the phone's own
   text-to-speech (works offline, no video files to download). */
(function (G) {
  'use strict';
  const H = G.H;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plain = (html) => String(html).replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  const VOICE_KEY = 'hatua.voice';
  const canSpeak = typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined';

  /** turn maths text into words a speech engine reads correctly */
  function spoken(text) {
    return plain(text)
      .replace(/g\/cm³/g, ' grams per cubic centimetre').replace(/kg\/m³/g, ' kilograms per cubic metre').replace(/m\/s\b/g, ' metres per second')
      .replace(/cm³/g, ' cubic centimetres').replace(/m³/g, ' cubic metres').replace(/m²/g, ' square metres').replace(/(\d) ?V\b/g, '$1 volts')
      .replace(/(\d+) (\d+)\/(\d+)/g, '$1 and $2 over $3')
      .replace(/(\d+)\/(\d+)/g, '$1 over $2')
      .replace(/\^2|²/g, ' squared').replace(/\^3|³/g, ' cubed').replace(/\^(-?\d+)/g, ' to the power $1')
      .replace(/√/g, ' square root of ').replace(/π/g, ' pi ')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/≈/g, ' is about ')
      .replace(/≤/g, ' is less than or equal to ').replace(/≥/g, ' is greater than or equal to ')
      .replace(/ < /g, ' is less than ').replace(/ > /g, ' is greater than ')
      .replace(/(\d|\)|\s)[−-]\s?(?=\d|\(|[a-z])/g, '$1 minus ').replace(/^[−-](?=\d)/, 'negative ')
      .replace(/\+/g, ' plus ').replace(/=/g, ' equals ').replace(/%/g, ' percent')
      .replace(/\bKES\b/g, 'shillings').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/→/g, ', ').replace(/\s+/g, ' ').trim();
  }

  /** scenes for a topic's 1-minute explainer */
  function topicScenes(t, makeQ) {
    const tpl = document.createElement('template');
    tpl.innerHTML = t.lesson;
    const heads = Array.prototype.map.call(tpl.content.querySelectorAll('h4'), (h) => plain(h.textContent)).filter(Boolean).slice(0, 5);
    const firstP = tpl.content.querySelector('p');
    const idea = firstP ? firstP.innerHTML : '';
    let seed = 7; for (const ch of t.id) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
    const q = makeQ(t.id, 0, seed || 1);
    const scenes = [{ kind: 'title', sub: 'Grade ' + t.grade + ' ' + ((H.subjectOf && H.subjectOf(t.subject).short) || '') + ' · ' + t.sub, title: t.title, beats: [{ say: 'Grade ' + t.grade + '. ' + t.title + '. Let us see what this topic is about.' }] }];
    if (heads.length) scenes.push({ kind: 'list', title: 'In this topic you will learn', items: heads, beats: [{ say: 'In this topic you will learn:' }].concat(heads.map((h) => ({ say: h + '.' }))) });
    if (idea) scenes.push({ kind: 'idea', title: 'The key idea', html: idea, beats: [{ say: spoken(idea) }] });
    if (q) scenes.push(exampleScene(q, 'Watch a worked example'));
    const maths = (t.subject || 'maths') === 'maths';
    scenes.push({ kind: 'end', title: 'Your turn', text: maths ? 'Read the lesson below, then practise. Remember: show every step of your working.' : 'Read the lesson below, then practise. Explain each answer in your own words.', beats: [{ say: maths ? 'Now it is your turn. Read the lesson, then practise. Remember to show every step of your working.' : 'Now it is your turn. Read the lesson, then practise, and explain each answer in your own words.' }] });
    return scenes;
  }
  function exampleScene(q, title) {
    const beats = [{ say: (title ? title + '. ' : '') + spoken(q.q) }];
    q.steps.forEach((s) => beats.push({ say: spoken(s) }));
    beats.push({ say: 'So the answer is ' + spoken(q.answerText) + '.' });
    return { kind: 'example', title: title || 'Step by step', q, beats };
  }

  /** mount a player; returns { stop } */
  function mount(host, scenes, opts) {
    opts = opts || {};
    const pretty = opts.pretty || esc;
    const flat = [];
    scenes.forEach((sc, si) => sc.beats.forEach((b, bi) => flat.push({ si, bi, say: b.say })));
    let pos = 0, playing = false, timer = null, utter = null;
    let voice = canSpeak && (localStorage.getItem(VOICE_KEY) || 'on') === 'on';
    const reduce = G.matchMedia && G.matchMedia('(prefers-reduced-motion: reduce)').matches;
    host.innerHTML = `<div class="clip${reduce ? ' still' : ''}" role="region" aria-label="Animated explainer">
      <div class="clip-bar">${scenes.map(() => '<i><b></b></i>').join('')}</div>
      <div class="clip-stage" aria-live="off"></div>
      <p class="clip-cap" aria-live="polite"></p>
      <div class="clip-ctl">
        <button type="button" class="cb" data-a="back" aria-label="Previous step">⏮</button>
        <button type="button" class="cb main" data-a="play" aria-label="Play">▶</button>
        <button type="button" class="cb" data-a="next" aria-label="Next step">⏭</button>
        <button type="button" class="cb" data-a="restart" aria-label="Start again">↺</button>
        ${canSpeak ? `<button type="button" class="cb voice" data-a="voice" aria-pressed="${voice}">${voice ? '🔊 Voice on' : '🔈 Voice off'}</button>` : ''}
      </div></div>`;
    const stage = host.querySelector('.clip-stage'), cap = host.querySelector('.clip-cap');
    const bars = host.querySelectorAll('.clip-bar b');
    const playBtn = host.querySelector('[data-a=play]');
    let shownScene = -1;

    function sceneHTML(sc) {
      if (sc.kind === 'title') return `<div class="cs title"><span class="cs-sub">${esc(sc.sub)}</span><h3>${esc(sc.title)}</h3><span class="cs-steps" aria-hidden="true"><i></i><i></i><i></i></span></div>`;
      if (sc.kind === 'list') return `<div class="cs"><h4>${esc(sc.title)}</h4><ul>${sc.items.map((x) => `<li class="beat">${esc(x)}</li>`).join('')}</ul></div>`;
      if (sc.kind === 'idea') return `<div class="cs"><h4>${esc(sc.title)}</h4><p class="cs-idea">${sc.html}</p></div>`;
      if (sc.kind === 'example') return `<div class="cs"><h4>${esc(sc.title)}</h4><div class="cs-q">${pretty(sc.q.q)}</div><ol class="cs-work">${sc.q.steps.map((s) => `<li class="beat">${pretty(esc(s))}</li>`).join('')}</ol><p class="beat cs-ans">Answer: <b>${pretty(sc.q.answerText)}</b></p></div>`;
      return `<div class="cs end"><h3>${esc(sc.title)}</h3><p>${esc(sc.text)}</p></div>`;
    }
    function render() {
      const f = flat[pos], sc = scenes[f.si];
      if (f.si !== shownScene) { stage.innerHTML = sceneHTML(sc); shownScene = f.si; }
      // reveal beats: beat 0 is the scene intro; beats 1..n reveal .beat elements in order
      const els = stage.querySelectorAll('.beat');
      els.forEach((el, k) => { el.classList.toggle('on', k < f.bi); el.classList.toggle('now', k === f.bi - 1); });
      const now = stage.querySelector('.beat.now'); if (now && now.scrollIntoView && stage.scrollHeight > stage.clientHeight) now.scrollIntoView({ block: 'nearest' });
      cap.textContent = f.say;
      bars.forEach((b, k) => { b.style.width = k < f.si ? '100%' : k > f.si ? '0%' : Math.round(100 * (f.bi + 1) / sc.beats.length) + '%'; });
    }
    function clear() { clearTimeout(timer); timer = null; if (utter && canSpeak) { utter.onend = null; speechSynthesis.cancel(); } utter = null; }
    function advance() {
      if (!host.isConnected) { playing = false; clear(); return; } // page changed: stop quietly
      if (pos < flat.length - 1) { pos++; render(); if (playing) speak(); } else pause(true); }
    function speak() {
      clear();
      const text = flat[pos].say;
      const ms = Math.max(2200, text.split(' ').length * 380);
      if (voice) {
        utter = new SpeechSynthesisUtterance(text);
        utter.rate = 0.95; utter.lang = 'en-GB';
        const vs = speechSynthesis.getVoices();
        const v = vs.find((x) => /en[-_]KE/i.test(x.lang)) || vs.find((x) => /en[-_]GB/i.test(x.lang)) || vs.find((x) => /^en/i.test(x.lang));
        if (v) utter.voice = v;
        let done = false;
        const go = () => { if (done) return; done = true; clearTimeout(timer); timer = setTimeout(advance, 450); };
        utter.onend = go; utter.onerror = go;
        speechSynthesis.speak(utter);
        timer = setTimeout(go, ms * 2.5 + 3000); // safety net if the voice never reports "end"
      } else timer = setTimeout(advance, ms);
    }
    function play() { if (pos >= flat.length - 1) pos = 0; playing = true; playBtn.textContent = '❚❚'; playBtn.setAttribute('aria-label', 'Pause'); render(); speak(); }
    function pause(ended) { playing = false; clear(); playBtn.textContent = ended ? '↺' : '▶'; playBtn.setAttribute('aria-label', ended ? 'Play again' : 'Play'); if (ended) pos = flat.length - 1; }
    host.querySelector('.clip-ctl').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const a = b.dataset.a;
      if (a === 'play') { if (playing) pause(); else play(); }
      else if (a === 'next') { clear(); if (pos < flat.length - 1) pos++; render(); if (playing) speak(); }
      else if (a === 'back') { clear(); if (pos > 0) pos--; render(); if (playing) speak(); }
      else if (a === 'restart') { clear(); pos = 0; shownScene = -1; render(); if (playing) speak(); else play(); }
      else if (a === 'voice') {
        voice = !voice; localStorage.setItem(VOICE_KEY, voice ? 'on' : 'off');
        b.textContent = voice ? '🔊 Voice on' : '🔈 Voice off'; b.setAttribute('aria-pressed', voice);
        if (playing) speak();
      }
    });
    render();
    if (opts.autoplay) play();
    return { stop() { pause(); }, play };
  }

  // stop any speech when the page changes
  if (typeof addEventListener === 'function') addEventListener('hashchange', () => { if (canSpeak) speechSynthesis.cancel(); });

  H.clip = { topicScenes, exampleScene, mount, spoken };
})(typeof window !== 'undefined' ? window : globalThis);
