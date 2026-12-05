/* Sketch pad: draw working by finger, stylus or mouse. */
(function (G) {
  'use strict';
  const H = G.H;
  H.sketchPad = function (host, opts = {}) {
    const wrap = document.createElement('div');
    wrap.className = 'sketch';
    wrap.innerHTML = `<div class="sk-tools" role="toolbar" aria-label="Sketch tools">
        <button type="button" data-c="#1d2433" class="on" aria-label="Black pen"><i style="background:#1d2433"></i></button>
        <button type="button" data-c="#1d4ed8" aria-label="Blue pen"><i style="background:#1d4ed8"></i></button>
        <button type="button" data-c="#c2410c" aria-label="Red pen"><i style="background:#c2410c"></i></button>
        <button type="button" data-c="erase" aria-label="Eraser">Eraser</button>
        <button type="button" data-a="undo">Undo</button>
        <button type="button" data-a="clear">Clear</button>
      </div><canvas aria-label="Sketch pad: draw your working here"></canvas>`;
    host.appendChild(wrap);
    const cv = wrap.querySelector('canvas');
    const ctx = cv.getContext('2d');
    let strokes = [], cur = null, color = '#1d2433';
    const W = 900, Hh = 420;
    cv.width = W; cv.height = Hh;
    let bg = null;
    function redraw() {
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, Hh);
      if (bg) ctx.drawImage(bg, 0, 0, W, Hh);
      else { ctx.strokeStyle = '#eef0f3'; ctx.lineWidth = 1; for (let y = 30; y < Hh; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } }
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (const s of strokes) {
        ctx.strokeStyle = s.c === 'erase' ? '#fff' : s.c; ctx.lineWidth = s.c === 'erase' ? 22 : 3;
        ctx.beginPath(); s.p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        if (s.p.length === 1) ctx.lineTo(s.p[0][0] + 0.1, s.p[0][1]);
        ctx.stroke();
      }
    }
    if (opts.image && /^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(opts.image)) { const im = new Image(); im.onload = () => { bg = im; redraw(); }; im.src = opts.image; }
    const pos = (e) => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * Hh]; };
    cv.addEventListener('pointerdown', (e) => { e.preventDefault(); cv.setPointerCapture(e.pointerId); cur = { c: color, p: [pos(e)] }; strokes.push(cur); redraw(); });
    cv.addEventListener('pointermove', (e) => { if (!cur) return; e.preventDefault(); cur.p.push(pos(e)); redraw(); });
    const end = () => { if (cur) { cur = null; opts.onChange && opts.onChange(); } };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end); cv.addEventListener('pointerleave', end);
    wrap.querySelector('.sk-tools').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.c) { color = b.dataset.c; wrap.querySelectorAll('[data-c]').forEach((x) => x.classList.toggle('on', x === b)); }
      if (b.dataset.a === 'undo') { strokes.pop(); redraw(); opts.onChange && opts.onChange(); }
      if (b.dataset.a === 'clear') { strokes = []; bg = null; redraw(); opts.onChange && opts.onChange(); }
    });
    redraw();
    return {
      isEmpty: () => strokes.length === 0 && !bg,
      toDataURL: () => (strokes.length === 0 && !bg ? null : cv.toDataURL('image/jpeg', 0.6)),
      el: wrap,
    };
  };
})(window);
