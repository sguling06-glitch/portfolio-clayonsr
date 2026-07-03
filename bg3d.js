/* ===== ANIMATED WAVE BACKGROUND ===== */
(function () {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, t = 0, raf;

  // ── Wave config ──
  const WAVES = [
    // { speed, amplitude, frequency, yBase (0-1), color stops, opacity, lineW }
    // speed dikecilkan drastis — gerak super pelan kayak lava lamp
    { speed: 0.0000008, amp: 0.08, freq: 1.8,  yBase: 0.72, colors: ['#7c3aed','#4f46e5','#2563eb'], opacity: 0.55, lineW: 0 },
    { speed: 0.0000011, amp: 0.07, freq: 2.2,  yBase: 0.76, colors: ['#db2777','#9333ea','#6366f1'], opacity: 0.45, lineW: 0 },
    { speed: 0.0000006, amp: 0.09, freq: 1.5,  yBase: 0.80, colors: ['#0ea5e9','#6366f1','#8b5cf6'], opacity: 0.40, lineW: 0 },
    { speed: 0.0000014, amp: 0.06, freq: 2.8,  yBase: 0.84, colors: ['#10b981','#0ea5e9','#3b82f6'], opacity: 0.35, lineW: 0 },
    { speed: 0.0000009, amp: 0.07, freq: 2.0,  yBase: 0.88, colors: ['#f59e0b','#ef4444','#ec4899'], opacity: 0.30, lineW: 0 },
    { speed: 0.0000016, amp: 0.05, freq: 3.2,  yBase: 0.92, colors: ['#06b6d4','#8b5cf6','#d946ef'], opacity: 0.28, lineW: 0 },
    // Thin glowing lines on top
    { speed: 0.0000018, amp: 0.04, freq: 2.5,  yBase: 0.68, colors: ['#a78bfa','#60a5fa','#34d399'], opacity: 0.6,  lineW: 1.5 },
    { speed: 0.0000012, amp: 0.05, freq: 1.9,  yBase: 0.74, colors: ['#f472b6','#fb923c','#facc15'], opacity: 0.5,  lineW: 1.2 },
    { speed: 0.0000020, amp: 0.03, freq: 3.5,  yBase: 0.82, colors: ['#4ade80','#22d3ee','#818cf8'], opacity: 0.55, lineW: 1.0 },
  ];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function hexToRgb(hex) {
    const r = parseInt(hex.slice(1,3),16);
    const g = parseInt(hex.slice(3,5),16);
    const b = parseInt(hex.slice(5,7),16);
    return `${r},${g},${b}`;
  }

  function drawWave(wave, time) {
    const y0 = wave.yBase * H;
    const amp = wave.amp * H;

    ctx.beginPath();

    // Build gradient along X
    const grad = ctx.createLinearGradient(0, 0, W, 0);
    const stops = wave.colors;
    stops.forEach((c, i) => {
      grad.addColorStop(i / (stops.length - 1), `rgba(${hexToRgb(c)},${wave.opacity})`);
    });

    if (wave.lineW > 0) {
      // ── Glowing line wave ──
      ctx.moveTo(0, y0 + Math.sin(time * wave.speed * 1000 + 0) * amp);
      for (let x = 0; x <= W; x += 3) {
        const angle = (x / W) * Math.PI * 2 * wave.freq + time * wave.speed * 1000;
        const y = y0 + Math.sin(angle) * amp
                     + Math.sin(angle * 0.5 + time * 0.0003) * amp * 0.4;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = grad;
      ctx.lineWidth   = wave.lineW;
      ctx.shadowColor = stops[0];
      ctx.shadowBlur  = 8;
      ctx.stroke();
      ctx.shadowBlur  = 0;
    } else {
      // ── Filled wave ──
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 4) {
        const angle = (x / W) * Math.PI * 2 * wave.freq + time * wave.speed * 1000;
        const y = y0 + Math.sin(angle) * amp
                     + Math.sin(angle * 0.7 + time * 0.0005) * amp * 0.35
                     + Math.cos(angle * 0.3 + time * 0.0002) * amp * 0.2;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
    }
  }

  function tick(timestamp) {
    t = timestamp;
    ctx.clearRect(0, 0, W, H);

    // Dark overlay so text stays readable
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    ctx.fillStyle = isDark ? 'rgba(12,12,14,0.55)' : 'rgba(245,245,247,0.55)';
    ctx.fillRect(0, 0, W, H);

    // Draw filled waves first (back to front)
    WAVES.filter(w => w.lineW === 0).forEach(w => drawWave(w, t));
    // Then glowing lines on top
    WAVES.filter(w => w.lineW > 0).forEach(w => drawWave(w, t));

    raf = requestAnimationFrame(tick);
  }

  function init() {
    resize();
    cancelAnimationFrame(raf);
    requestAnimationFrame(tick);
  }

  window.addEventListener('resize', resize, { passive: true });
  init();
})();
