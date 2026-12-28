// All diagrams share the same 480 × 144 drawing space. Labels and playback
// controls are native HTML so that they remain accessible at any zoom level.
(() => {
  const scenes = new Map();
  const palette = {
    gold: '#ffcc63', ice: '#82e4ff', mint: '#65eca6',
    rose: '#ff91ab', ink: '#11223b', white: '#f3f7ff'
  };
  const tau = 2 * Math.PI;
  const mix = (a, b, p) => a + (b - a) * p;
  const range = n => Array.from({length: n}, (_, i) => i);
  const polar = (x, y, r, a) => [x + r * Math.cos(a), y + r * Math.sin(a)];

  function drawing(ctx, t, color, zh) {
    const step = (from, to) => {
      const p = Math.min(1, Math.max(0, (t - from) / (to - from)));
      return p * p * (3 - 2 * p);
    };
    function fade(opacity, paint) {
      if (opacity <= 0) return;
      ctx.save();
      ctx.globalAlpha *= Math.min(1, opacity);
      paint();
      ctx.restore();
    }
    function finish(stroke, width, fill) {
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
    }
    function path(points, stroke, width = 1.6, fill) {
      ctx.beginPath();
      points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
      if (fill) ctx.closePath();
      finish(stroke, width, fill);
    }
    function circle(x, y, r, stroke, width = 1.6, fill) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, tau);
      finish(stroke, width, fill);
    }
    function box(x, y, w, h, stroke, width = 1.6, fill, radius = 4) {
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, y, w, h, radius);
      else ctx.rect(x, y, w, h);
      finish(stroke, width, fill);
    }
    function light(x, y, r, hue, opacity = .5) {
      fade(opacity, () => {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, hue);
        g.addColorStop(1, 'transparent');
        circle(x, y, r, null, 0, g);
      });
    }
    function frame(x, y, w, h, hue) {
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
        const a = x + sx * w / 2, b = y + sy * h / 2;
        path([[a - sx * 8, b], [a, b], [a, b - sy * 8]], hue, 2.4);
      }
    }
    function text(str, x, y, size = 15, hue = palette.white) {
      ctx.fillStyle = hue;
      ctx.font = '650 ' + size + 'px "DM Sans", "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(str, x, y);
    }
    function beam(points, p, hue, width = 2) {
      if (p >= 1) return path(points, hue, width);
      fade(.3, () => path(points, hue, width));
      if (p <= 0) return;
      const n = points.length - 1, i = Math.floor(p * n);
      const point = points[i].map((a, j) => mix(a, points[i + 1][j], p * n - i));
      path([...points.slice(0, i + 1), point], hue, width);
      light(...point, 12, hue, .9);
      circle(...point, 2.5, null, 0, palette.white);
    }
    function arrow(x1, y1, x2, y2, p, hue = color, width = 2) {
      const angle = Math.atan2(y2 - y1, x2 - x1);
      beam([[x1, y1], [x2, y2]], p, hue, width);
      fade(.38 + .62 * p, () => path([
        polar(x2, y2, 7, angle - 2.45), [x2, y2], polar(x2, y2, 7, angle + 2.45)
      ], hue, width));
    }
    return { ctx, t, zh, color, ...palette, tau, mix, range, polar, step, fade, path,
      circle, box, light, frame, text, beam, arrow };
  }

  window.PaperDiagrams = {
    register(id, steps, paint) {
      scenes.set(id, {
        steps,
        render(ctx, t, color, zh) {
          ctx.save();
          ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
          ctx.scale(ctx.canvas.width / 480, ctx.canvas.height / 144);
          ctx.lineCap = ctx.lineJoin = 'round';
          paint(drawing(ctx, t, color, zh));
          ctx.restore();
        }
      });
    },
    get: id => scenes.get(id)
  };
})();
