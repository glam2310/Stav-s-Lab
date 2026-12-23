// Animated network background
(function () {
  const c = document.getElementById('net'), g = c.getContext('2d');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  let points = [], mouse = null;
  addEventListener('mousemove', e => { mouse = { x: e.pageX, y: e.pageY }; });
  function link(p, q, max, color) {
    const d = Math.hypot(p.x - q.x, p.y - q.y);
    if (d > max) return;
    g.globalAlpha = (1 - d / max) * 0.5; g.strokeStyle = color;
    g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke();
  }
  function draw() {
    const w = document.body.clientWidth, h = document.body.clientHeight;
    if (c.width !== w || c.height !== h) {
      c.width = w; c.height = h;
      points = Array.from({ length: Math.min(150, Math.round(w * h / 17000)) }, () => ({
        x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35 }));
    }
    g.clearRect(0, 0, w, h);
    points.forEach((p, i) => {
      if (!still.matches) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      for (let j = i + 1; j < points.length; j++) link(p, points[j], 140, '#9AA5FF');
      if (mouse) link(p, mouse, 190, '#C79BFF');
      g.globalAlpha = 0.7; g.fillStyle = i % 4 ? '#9AA5FF' : '#C79BFF';
      g.beginPath(); g.arc(p.x, p.y, 1.8, 0, 7); g.fill();
    });
    g.globalAlpha = 1;
    requestAnimationFrame(draw);
  }
  draw();
})();
