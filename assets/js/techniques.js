// Each cast is a pure function of its progress. A still frame at t = 1 has the full diagram.
(() => {
  const gold = '#ffca72', ice = '#a8edff', rose = '#ff91ab', ink = '#10283e', white = '#f6fff8';
  const tau = 2 * Math.PI;
  const mix = (a, b, t) => a + (b - a) * t;
  const range = n => Array.from({ length: n }, (_, i) => i);
  const polar = (x, y, r, a) => [x + r * Math.cos(a), y + r * Math.sin(a)];

  window.drawTechnique = (id, ctx, t, color, zh) => {
    const step = (from, to) => {
      const p = Math.min(1, Math.max(0, (t - from) / (to - from)));
      return p * p * (3 - 2 * p);
    };
    const phase = (cn, en) => (zh ? cn : en).split('|')[t < .32 ? 0 : t < .68 ? 1 : 2];
    const fade = (opacity, paint) => {
      if (opacity <= 0) return;
      ctx.save();
      ctx.globalAlpha *= opacity;
      paint();
      ctx.restore();
    };
    function finish(stroke, width, fill) {
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
    }
    function path(points, stroke, width = 1.4, fill) {
      ctx.beginPath();
      points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
      if (fill) ctx.closePath();
      finish(stroke, width, fill);
    }
    function circle(x, y, r, stroke, width = 1.4, fill) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, tau);
      finish(stroke, width, fill);
    }
    function light(x, y, r, hue, opacity = .5) {
      fade(opacity, () => {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, hue);
        g.addColorStop(.38, hue);
        g.addColorStop(1, 'transparent');
        circle(x, y, r, null, 0, g);
      });
    }
    function gem(x, y, r, hue) {
      light(x, y, r * 2, hue, .4);
      path([[x, y - r], [x + r * .78, y], [x, y + r], [x - r * .78, y]], hue, 1.3, ink);
      path([[x, y - r], [x, y + r], [x - r * .78, y]], null, 0, hue);
      circle(x, y, 1.6, null, 0, white);
    }
    // A faint complete route, then a stroke growing behind a moving point of light.
    function beam(points, p, hue, width = 1.7) {
      fade(.23, () => path(points, hue, width));
      if (p <= 0) return;
      const n = points.length - 1, i = Math.min(n - 1, Math.floor(p * n));
      const point = points[i].map((a, j) => mix(a, points[i + 1][j], p * n - i));
      path([...points.slice(0, i + 1), point], hue, width);
      if (p < 1) {
        light(...point, 11, hue, .85);
        circle(...point, 2.3, null, 0, white);
      }
    }
    function frame(x, y, w, h, hue) {
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
        const a = x + sx * w / 2, b = y + sy * h / 2;
        path([[a - sx * 8, b], [a, b], [a, b - sy * 8]], hue, 2.4);
      }
    }
    // Stylized temporal-bone cross section shared by the two CT demonstrations.
    function scan(x, y, s) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s, s);
      for (let i = 0; i < 3; i++) {
        const outline = range(48).map(j => {
          const a = tau * j / 48, r = 36 - i * 4 + 3 * Math.sin(3 * a) + 2 * Math.sin(7 * a);
          return [r * Math.cos(a), .87 * r * Math.sin(a)];
        });
        path(outline, ice, 1.4, i === 2 ? '#18344e' : '#477692');
      }
      for (const [a, b, r] of [[-15, 4, 8], [-9, 13, 4], [7, -10, 9], [18, -4, 5], [16, 7, 6]]) {
        circle(a, b, r, ice, 2.2, ink);
      }
      path([[-19, -6], [-7, -13], [-4, -3], [5, 5], [2, 16]], white, 3);
      ctx.restore();
    }

    // A schematic tissue region divided into four differently shaped patches.
    // One candidate contains the same configuration, rotated and scaled.
    function urica() {
      const breakApart = step(.03, .29);
      const combine = step(.3, .57);
      const search = step(.58, .87);
      const found = step(.85, .97);
      const centers = [[-23, -13], [13, -20], [-13, 17], [22, 10]];
      const shapes = [
        [[-40, -5], [-33, -28], [-14, -35], [-4, -28], [2, -6], [-19, 2], [-36, 4]],
        [[-4, -28], [8, -37], [24, -34], [34, -18], [28, -4], [14, 0], [2, -6]],
        [[-36, 4], [-19, 2], [2, -6], [6, 21], [-8, 35], [-27, 28]],
        [[2, -6], [14, 0], [28, -4], [40, 5], [34, 24], [20, 31], [6, 21]]
      ];
      const hues = ['#dc8cc4', '#f1a9b8', '#c78ed3', '#ffb9cc'];
      function region(x, y, scale, rotation, spread, variant = 0) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        ctx.scale(scale, scale);
        shapes.forEach((shape, i) => {
          const [cx, cy] = centers[i];
          ctx.save();
          ctx.translate(cx * spread, cy * spread);
          path(shape, spread ? white : '#e9a6c6', 1.1, hues[(i + variant) % 4]);
          ctx.clip();
          // Repeatable, stylized gland and cell textures, not patient data.
          const size = [7, 10, 5, 8][(i + variant) % 4];
          circle(cx, cy, size, '#ae5589', 3.8, '#fff1e9');
          for (let k = 0; k < 36; k++) {
            const [a, b] = polar(cx, cy, size + 2 + (k * 3) % 14, k * 2.4);
            circle(a, b, .95 + k % 3 * .34, null, 0, k % 2 ? '#784d98' : '#a33689');
          }
          ctx.restore();
        });
        ctx.restore();
      }
      function vectors(x, y, scale, angle, spread, p) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.scale(scale, scale);
        const points = centers.map(pair => pair.map(c => c * (1 + spread)));
        for (const [i, j] of [[0, 1], [0, 2], [1, 3], [2, 3]]) {
          const a = points[i], b = points[j];
          const end = a.map((v, k) => mix(v, b[k], p));
          const theta = Math.atan2(b[1] - a[1], b[0] - a[0]);
          path([a, end], ink, 5);
          path([a, end], gold, 2.6);
          path([polar(...end, 9, theta - 2.7), end, polar(...end, 9, theta + 2.7)], ink, 1, gold);
        }
        for (const pos of points) circle(...pos, 4.6, ink, 1.9, white);
        ctx.restore();
      }
      const spread = breakApart * .45;
      region(70, 80, 1.05, 0, spread);
      fade(step(.23, .33), () => vectors(70, 80, 1.05, 0, spread, combine));
      const targets = [[172, 48], [235, 48], [172, 112], [235, 112]];
      targets.forEach(([x, y], i) => {
        const match = i === 3;
        fade(match ? 1 : 1 - found * .56, () => {
          ctx.fillStyle = '#81547f';
          ctx.fillRect(x - 27, y - 27, 54, 54);
          region(x, y, .53, match ? .74 : i - .45, 0, match ? 0 : i + 1);
          frame(x, y, 54, 54, ice);
        });
      });
      fade(1 - search, () => {
        for (const x of [129, 135]) path([[x, 74], [x + 5, 80], [x, 86]], gold, 2);
      });
      fade(step(.57, .62), () => {
        vectors(mix(70, 235, search), mix(80, 112, search), mix(1.05, .53, search), .74 * search, spread * (1 - search), 1);
      });
      fade(found, () => {
        frame(235, 112, 58, 58, '#64ffb2');
        circle(254, 91, 10, '#68ffbf', 1.5, '#07594c');
        path([[249, 91], [253, 95], [259, 87]], white, 2);
      });
      return phase('拆解查询区域|组合锚点间的空间向量|在切片库中定位匹配区域',
        'Split the query region|Combine spatial vectors|Find the matching region');
    }

    function scar() {
      const facets = zh ? ['规模', '覆盖度', '真实性', '丰富度'] : ['Scale', 'Coverage', 'Authenticity', 'Richness'];
      const p = step(0, .36);
      const hues = [ice, gold, rose, '#83ffce'];
      const corners = [[64, 37], [216, 37], [64, 123], [216, 123]];
      // Multiple modalities converge on the prism before fanning out.
      ctx.textAlign = 'center';
      ctx.font = '600 15px "DM Sans", sans-serif';
      corners.forEach(([x, y], i) => {
        const q = step(.27 + i * .11, .56 + i * .11);
        const pos = [x, y < 80 ? y + 13 : y - 14];
        beam([[140, 80], pos], q, hues[i], 2.6);
        fade(q, () => {
          gem(...pos, 8, hues[i]);
          ctx.fillStyle = white;
          ctx.fillText(facets[i], x, y + (y < 80 ? -4 : 11));
        });
      });
      fade(1 - p, () => {
        for (const d of [-1, 1]) {
          const x = 140 - 102 * d * (1 - p);
          path([[x - 15, 65], [x + 15, 65], [x + 15, 95], [x - 15, 95]], ice, 2, ink);
          if (d > 0) path([[x - 11, 90], [x, 72], [x + 11, 90]], rose, 2);
          else for (let y = 72; y <= 88; y += 8) path([[x - 8, y], [x + 8, y]], gold, 1.8);
        }
      });
      light(140, 80, 50, color, .45);
      gem(140, 80, 19 + 14 * p, color);
      path([[115, 80], [140, 70], [165, 80], [140, 90], [115, 80]], white, 1.6, '#9f44cb');
      return phase('汇集多模态数据|棱镜拆分评估维度|从四个维度刻画数据集',
        'Collect multimodal data|Separate four dimensions|Profile the dataset');
    }

    function dephn() {
      const gates = [];
      [36, 80, 124].forEach((y, i) => {
        const hue = [ice, color, rose][i];
        [49, 111].forEach((out, j) => {
          const row = out + (i - 1) * 16;
          const p = step(.03 + i * .05, .49 + j * .12);
          const weight = mix(.5, [[1, .2], [.45, .6], [.22, 1]][i][j], step(.53, .88));
          beam([[56, y], [126, row], [181, out]], p, hue, .8 + 2.6 * weight);
          gates.push(() => gem(126, row, 3 + 5 * weight, hue));
        });
        circle(41, y, 15, hue, 1.7, ink);
        const points = range(i + 3).map(j => polar(41, y, 9, tau * j / (i + 3) - 1.57 + t * .6));
        path(points, hue, 1.4, ink);
        points.forEach(a => circle(...a, 2, null, 0, hue));
      });
      gates.forEach(draw => draw());
      for (const y of [49, 111]) {
        const d = y < 80 ? -1 : 1;
        beam([[208, y], [208, y + 28 * d], [145, y + 28 * d], [130, y + 17 * d]], step(.52, .9), gold);
        path([[186, y], [205, y - 8], [252, y], [205, y + 8]], ice, 1.7, '#285379');
        path([[186, y], [205, y - 8], [252, y]], null, 0, color);
        gem(186, y, 10, gold);
      }
      return phase('并行提取不同特征|按任务组合专家|虚拟梯度调节门控',
        'Extract distinct features|Mix experts by task|Tune gates with virtual gradients');
    }
    function phn() {
      const weights = [.55, 1, .3];
      [39, 80, 121].forEach((y, i) => {
        const hue = [rose, ice, gold][i];
        const wing = range(32).map(j => {
          const p = j / 31;
          return [26 + p * 84, y + 9 * Math.sin(p * tau * (1 + i)) * Math.sin(p * Math.PI)];
        });
        const r = 4 + 6 * mix(.5, weights[i], step(.27, .55));
        beam(wing, step(0, .32), hue);
        beam([[110, y], [139, y], [178, 80]], step(.33, .66), hue, r / 3);
        circle(110, y, r + 3, hue, 1, ink);
        gem(110, y, r, hue);
      });
      beam([[179, 80], [163, 139], [21, 139], [21, 80]], step(.65, .96), color);
      const shield = [[166, 50], [202, 38], [238, 50], [232, 94], [220, 111], [202, 124], [184, 111], [172, 94]];
      path(shield, color, 2.6, '#143954');
      light(202, 80, 39, color, .2 + step(.48, .76) * .45);
      circle(202, 80, 17, ice);
      circle(202, 80, 8, white);
      path([[202, 80], [208, 103], [213, 96], [220, 105], [224, 101], [217, 93], [225, 91]], white, 1, gold);
      return phase('提取三路特征交互|软门控加权融合|残差连接帮助梯度回传',
        'Model three interactions|Blend with soft gates|Relay gradients via shortcuts');
    }
    function slices() {
      const focus = step(.22, .45);
      for (let i = 0; i < 5; i++) {
        const x = 44 + i * 48;
        fade(i && i < 4 ? 1 : 1 - .7 * focus, () => {
          scan(x, 39, .49);
          if (i && i < 4) fade(focus, () => frame(x, 39, 42, 42, gold));
        });
      }
      fade(1 - focus, () => {
        const x = mix(22, 258, step(0, .39));
        path([[x, 20], [x, 60]], white, 2);
        light(x, 40, 18, color);
      });
      for (const d of [-1, 1]) {
        beam([[140 + d * 69, 62], [140 + d * 32, 74]], step(.23, .48), gold);
      }
      [0, 1, 2].forEach(i => {
        const p = step(.33 + .09 * i, .73 + .09 * i);
        const x = mix(92 + i * 48, 140, p), y = mix(39, 123 - i * 18, p);
        fade(.24 * (1 - p), () => path([[68, 123 - i * 18], [140, 103 - i * 18], [212, 123 - i * 18], [140, 143 - i * 18]], color, 1.5, ink));
        fade(p, () => {
          ctx.save();
          ctx.translate(x, y);
          ctx.scale(.42 + .68 * p, .42 + .04 * p);
          path([[-65, 0], [0, -43], [65, 0], [0, 43]], color, 3, '#1b4862');
          scan(0, 0, .82);
          ctx.restore();
        });
      });
      fade(step(.82, 1), () => frame(140, 105, 162, 80, gold));
      return phase('截取中耳 CT 图像|孪生网络匹配关键层面|三维卷积识别叠层结构',
        'Crop middle-ear CT slices|Match key slices in pairs|Classify the 3D volume');
    }
    function mesic() {
      const angle = mix(-3.8, -.53, step(0, .46)), p = step(.4, .72);
      circle(76, 80, 56, color, 1.4, ink);
      for (let i = 0; i < 36; i++) {
        const a = i * tau / 36;
        path([polar(76, 80, i % 3 ? 52 : 48, a), polar(76, 80, 55, a)], ice, 1);
      }
      scan(76, 80, 1.13);
      fade(.23 * (1 - p), () => path([[76, 80], ...range(20).map(i => polar(76, 80, 48, angle - .75 + i * .04))], null, 0, color));
      fade(1 - p, () => path([[76, 80], polar(76, 80, 50, angle)], gold, 2));
      frame(89, 73, 48 - 19 * step(.15, .48), 48 - 18 * step(.15, .48), gold);
      for (const d of [-1, 1]) beam([[104, 73 + d * 15], [187, 80 + d * 38]], p, color);
      circle(207, 80, 44, color, 2, ink);
      fade(p, () => {
        ctx.beginPath();
        ctx.arc(207, 80, 40, 0, tau);
        ctx.clip();
        scan(207 - 12 * p * 3, 80 + 7 * p * 3, 3);
        const y = mix(41, 119, step(.68, .96));
        path([[165, y], [249, y]], gold, 2);
        light(207, y, 20, gold);
      });
      return phase('扫描颞骨 CT|定位并放大中耳区域|对截取的区域分类',
        'Scan the temporal bone|Zoom in on the middle ear|Classify the cropped region');
    }
    function hires() {
      const levels = [0, 1, 2].map(i => {
        const y = 127 - i * 45, x = 87 + i * 12;
        const grid = (a, b) => [x + (a - b) * 18, y + (a + b - 2) * 7];
        path([grid(0, 0), grid(2, 0), grid(2, 2), grid(0, 2)], color, 1.5, ink);
        for (const a of [0, 1, 2]) for (const b of [0, 1, 2]) circle(...grid(a, b), 2.7, null, 0, ice);
        const node = grid(1, 1);
        beam([grid(0, 1), node, grid(2, 0)], step(i * .07, .21 + i * .08), gold);
        return node;
      });
      beam(levels, step(.33, .65), color, 3);
      levels.forEach(([x, y], i) => gem(x, y, 4 + 3 * step(.32 + .11 * i, .5 + .11 * i), gold));
      beam([levels[2], [158, 37], [183, 62]], step(.62, .83), color);
      circle(216, 84, 39, color, 2.7, ink);
      circle(216, 84, 33, ice, 1);
      fade(step(.57, .87), () => {
        const zoom = mix(7, 17, step(.65, .96));
        for (let i = 0; i < 7; i++) {
          const [x, y] = polar(216, 84, zoom, tau * i / 7);
          circle(x, y, 4 + i % 3, i % 2 ? rose : ice, 2, '#483c62');
        }
        gem(216, 84, 8, gold);
      });
      return phase('连接同倍率的相似区域|沿索引跨倍率追踪|检索不同尺度的组织区域',
        'Link similar tissue regions|Follow links across scales|Retrieve at multiple scales');
    }
    function scarnet() {
      const signal = range(52).map(i => [19 + i * 1.58, 80 + (8 + i * .31) * Math.sin(i * .36) + Math.sin(i * 2) * 4]);
      beam(signal, step(0, .32), ice);
      path([[105, 23], [175, 23], [146, 80], [175, 137], [105, 137], [134, 80]], color, 1.6, '#112f3b');
      for (const d of [-1, 1]) {
        path([[101, 80 + d * 58], [179, 80 + d * 58]], gold, 4);
      }
      for (let i = 0; i < 9; i++) {
        const k = Math.abs(i - 4), y = 80 + (i - 4) * 11;
        const hue = i < 4 ? ice : gold;
        fade(.22 + .78 * step(.2 + .05 * i, .34 + .055 * i), () => {
          for (let j = -k; j <= k; j++) circle(140 + j * 6, y, 2.3, null, 0, hue);
        });
      }
      light(140, 80, 14, gold);
      const forecast = range(45).map(i => [182 + i * 1.78, 80 + (20 - i * .19) * Math.sin(i * .39)]);
      ctx.setLineDash([4, 3]);
      beam(forecast, step(.66, .99), gold, 2);
      return phase('读取波动的时间序列|卷积提取趋势和周期|解码未来走势',
        'Read a changing time series|Find trends and cycles|Decode the forecast');
    }
    function fafcnn() {
      const align = step(.12, .49), bloom = step(.43, .88);
      for (const d of [-1, 1]) {
        const hue = d < 0 ? ice : gold;
        for (let i = 0; i < 4; i++) {
          const x = 140 + d * (106 - 15 * align), y = 38 + 28 * i + d * (i % 2 ? 8 : -8) * (1 - align);
          const end = [140 + d * 26, 80 + (i - 1.5) * 12];
          beam([[x, y], [140 + d * 61, y], end], step(.15 + i * .07, .51 + i * .06), hue);
          gem(x, y, 7, hue);
        }
      }
      light(140, 80, 63, color, .28 + .3 * bloom);
      for (let i = 0; i < 8; i++) {
        const a = i * tau / 8 + (1 - bloom) * .56;
        const tip = polar(140, 80, 17 + (i % 2 ? 29 : 38) * bloom, a);
        const edge = d => polar(140, 80, 13 + 16 * bloom, a + d * .33);
        const hue = [ice, color, gold, color][i % 4];
        path([[140, 80], edge(-1), tip, edge(1)], hue, 1.5, ink);
        fade(.56, () => path([[140, 80], edge(-1), tip], null, 0, hue));
      }
      gem(140, 80, 8 + 7 * bloom, white);
      return phase('读取多来源特征|对齐不同来源的特征|融合交互信息用于分类',
        'Read each feature set|Align the feature spaces|Fuse features to classify');
    }
    function dadin() {
      const p = step(.15, .87);
      for (const d of [-1, 1]) {
        const x = 140 + d * mix(67, 22, p), hue = d < 0 ? color : gold;
        light(x, 80, 57, hue, .25);
        circle(x, 80, 49, hue, 2);
        fade(.45, () => circle(x, 80, 44, hue, 1));
        for (let i = 0; i < 13; i++) {
          const a = i * 2.4 + d * (.2 + .92 * p);
          const r = 8 + 7 * Math.sqrt(i);
          const point = polar(x - d * 19 * p, 80, r, a);
          circle(...point, 3, hue, 1, d > 0 ? ink : hue);
        }
      }
      fade(step(.68, .94), () => {
        circle(140, 80, 14, white, 1.2, ink);
        gem(140, 80, 10, white);
      });
      return phase('提取两个领域的用户兴趣|对抗训练对齐分布|跨域迁移兴趣用于推荐',
        'Model interests by domain|Align the distributions|Transfer interests');
    }
    function omcnic() {
      const points = [[65, 75], [94, 50], [102, 101], [126, 72], [143, 119], [157, 41], [175, 91], [196, 57], [215, 105]];
      path([[36, 25], [244, 25], [244, 135], [36, 135]], gold, 1.2, '#183342');
      for (let x of [36, 244]) {
        path([[x, 22], [x, 138]], '#906438', 12);
        path([[x - 2, 22], [x - 2, 138]], gold, 2);
        [23, 137].forEach(y => gem(x, y, 8, gold));
      }
      const edges = [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 5], [4, 6], [5, 7], [7, 8], [6, 8], [7, 6], [6, 3]];
      edges.forEach(([i, j], k) => beam([points[i], points[j]], step(.18 + k * .035, .39 + k * .035), color));
      points.forEach(([x, y], i) => {
        const p = step(.23, .53), q = step(.64, .94);
        fade(1 - p, () => frame(x, y, 20, 20, ice));
        if ([1, 2, 5, 6].includes(i)) beam([[x, y], points[3]], q, gold);
        gem(x, y, i === 3 ? 7 + 8 * q : 5 + i % 3, i === 3 ? gold : ice);
      });
      return phase('提取中耳图像块特征|按空间距离连接邻域|聚合邻域特征进行分类',
        'Encode CT patches|Connect spatial neighbors|Pool neighboring features');
    }
    function pressure() {
      const p = step(.1, .57);
      for (let x = 24; x <= 256; x += 8) {
        for (let y = 32; y <= 128; y += 8) {
          const a = (x - 31) % 76 - (y - 32) * .47;
          const v = Math.exp(-a * a / 105) * (.76 + .24 * Math.cos(y * .13));
          ctx.fillStyle = v > .81 ? rose : v > .55 ? gold : v > .32 ? color : v > .09 ? '#26779a' : '#1c405e';
          ctx.fillRect(x - 3.5, y - 3.5, 7, 7);
        }
      }
      const x = mix(32, 170, p);
      fade(1 - step(.54, .71), () => {
        path([[x, 28], [x, 134]], white, 2.5);
        gem(x, 25, 10, gold);
        light(x, 72, 21, ice);
      });
      fade(p, () => frame(131, 80, 76, 116, white));
      fade(step(.53, .8), () => {
        for (const [x, w] of [[20, 71], [171, 89]]) {
          ctx.fillStyle = 'rgba(7,21,37,.63)';
          ctx.fillRect(x, 28, w, 104);
        }
      });
      const trace = range(30).map(i => [106 + 1.5 * i, 32 + 3.3 * i]);
      beam(trace, step(.63, .97), white, 2.4);
      return phase('扫描食管测压图谱|定位一次吞咽|识别收缩活力类型',
        'Scan the pressure map|Isolate a swallow|Classify contraction vigor');
    }

    const draw = { urica, scar, dephn, phn, 'mesic-3d': slices, mesic, hires, scarnet, fafcnn, dadin, omcnic, 'pos-clasnet': pressure }[id];
    if (!draw) return '';
    ctx.save();
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.rect(12, 12, 256, 136);
    ctx.clip();
    const caption = draw();
    ctx.restore();
    return caption;
  };
})();
