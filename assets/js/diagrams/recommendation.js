(() => {
  const { register } = window.PaperDiagrams;

  function pointer({ path, ink }, x, y, hue) {
    path([[x, y], [x + 5, y + 21], [x + 10, y + 15], [x + 16, y + 23],
      [x + 20, y + 20], [x + 14, y + 12], [x + 22, y + 10]], ink, 1.7, hue);
  }

  function slider({ path, circle, light, ink, white }, x, y, w, value, hue) {
    const end = x + w * value;
    path([[x, y], [x + w, y]], '#405773', 4);
    path([[x, y], [end, y]], hue, 4);
    light(end, y, 8, hue, .35);
    circle(end, y, 4, hue, 1.6, ink);
    circle(end, y, 1.7, null, 0, white);
  }

  register('dephn', [
    ['Experts', '并行专家', 'Different experts learn how user and item features interact.', '多个专家网络并行学习用户和物品特征之间的交互。'],
    ['Task gates', '任务门控', 'Clicks and purchases need different mixtures of the same experts.', '预测点击和购买时，各任务按不同权重组合专家输出。'],
    ['Gate updates', '更新门控', 'Virtual gradients use task correlations and gaps between gate weights.', '根据任务相关性和门控权重差异，用虚拟梯度调整权重。']
  ], d => {
    const { step, fade, beam, arrow, mix, box, circle, path, light, ice, rose, mint, gold, ink, white } = d;
    const rows = [34, 72, 110], hues = [ice, rose, mint];
    const adjust = step(.8, .99);

    rows.forEach((y, i) => {
      const hue = hues[i], p = step(i * .04, .25 + i * .04);
      const hidden = [[-8, 8], [-9, 0, 9], [-6, 6]][i];
      box(29, y - 15, 99, 30, hue, 1.2, ink);
      for (const h of hidden) {
        for (const a of [-7, 7]) {
          if (i === 2 && Math.sign(a) !== Math.sign(h)) continue;
          beam([[44, y + a], [79, y + h], [114, y]], p, hue, 1.4);
        }
        circle(79, y + h, 3.1, hue, 1, ink);
      }
      for (const a of [-7, 7]) circle(44, y + a, 3, null, 0, hue);
      light(114, y, 10, hue, p * .45);
      circle(114, y, 4, hue, 1.5, white);
      path([[118, y], [128, y]], hue);
    });

    [44, 100].forEach((y, j) => {
      const out = j ? mint : ice, side = j ? 1 : -1;
      const active = step(.32 + j * .06, .55 + j * .06);
      const weights = j ? [.24, .57, .9] : [.91, .34, .52];
      const ys = rows.map((_, i) => y + (i - 1) * 13);
      rows.forEach((from, i) => {
        beam([[128, from], [144, from], [184, ys[i]], [201, ys[i]]], active, hues[i], 1.6);
      });
      fade(.42 + .58 * active, () => {
        box(201, y - 22, 75, 44, out, 1.4, ink);
        ys.forEach((a, i) => {
          const v = mix(.5, weights[i], active * (.55 + .45 * adjust));
          slider(d, 214, a, 49, v, hues[i]);
          beam([[276, a], [312, y]], step(.45, .64), hues[i], 1 + v * 2.2);
        });
        circle(312, y, 5, out, 1.6, ink);
        arrow(318, y, 374, y, step(.5, .67), out);
      });
      // Feedback changes the gate weights without changing the forward path.
      const edge = y + side * 31, tip = y + side * 23;
      beam([[401, y + side * 21], [401, edge], [238, edge], [238, tip]], step(.66, .9), gold, 1.6);
      fade(.4 + .6 * adjust, () => {
        path([[234, tip + side * 4], [238, tip], [242, tip + side * 4]], gold, 2);
      });
      fade(.44 + .56 * step(.53, .68), () => {
        light(401, y, 30, out, .22);
        circle(401, y, 21, out, 2, ink);
        if (!j) {
          circle(397, y - 4, 7, out, 1.5);
          pointer(d, 396, y - 6, white);
        } else {
          path([[387, y - 10], [392, y - 10], [396, y + 4], [409, y + 4], [413, y - 6], [394, y - 6]], out, 2.3);
          for (const x of [398, 408]) circle(x, y + 10, 2.5, null, 0, white);
        }
      });
    });
  });

  register('phn', [
    ['Soft gates', '软门控', 'Soft gates choose which features each branch should emphasize.', '软门控为三个分支分别调整输入特征的权重。'],
    ['Three branches', '三路交互', 'The branches model individual values, feature fields and nonlinear links.', '三路分别学习元素交互、特征域交互和非线性组合。'],
    ['Click estimate', '点击率预测', 'The model combines all three outputs to estimate the chance of a click.', '综合三条分支的输出，估计用户点击物品的概率。']
  ], d => {
    const { step, mix, range, fade, beam, arrow, box, path, circle, frame, light, ice, gold, rose, ink, white } = d;
    const combine = step(.65, .86);
    frame(79, 72, 112, 108, ice);
    [36, 72, 108].forEach((y, i) => {
      const hue = [ice, rose, gold][i], p = step(.01 + i * .05, .23 + i * .05);
      const q = step(.33 + i * .05, .56 + i * .05);
      // Shared input features get different selection weights in each branch.
      [ice, rose, gold].forEach((c, j) => {
        const strength = mix(.55, [[1, .4, .6], [.35, 1, .5], [.6, .3, 1]][i][j], p);
        box(34 + 10 * j, y - 10, 7, 20, c, 1, ink, 1);
        box(35 + 10 * j, y + 9 - 18 * strength, 5, 18 * strength, null, 0, c, 1);
      });
      slider(d, 73, y, 48, mix(.45, [.82, .31, .66][i], p), hue);
      arrow(134, y, 181, y, step(.13 + .04 * i, .36 + .04 * i), hue);
      fade(.4 + .6 * step(.3, .43), () => {
        box(187, y - 14, 103, 28, hue, 1.25, ink);
        if (i === 0) {
          for (const s of [-1, 1]) {
            beam([[202, y + s * 7], [238, y], [274, y - s * 7]], q, hue);
            for (const x of [202, 274]) circle(x, y + s * 7, 3.5, null, 0, hue);
          }
          circle(238, y, 4, hue, 1.5, white);
        } else if (i === 1) {
          for (const s of [-1, 1]) {
            beam([[223, y + s * 5], [254, y - s * 5]], q, hue);
            for (const x of [198, 255]) {
              for (let k = 0; k < 3; k++) box(x + 9 * k, y + s * 5 - 3, 6, 6, null, 0, k === 1 ? white : hue, 1);
            }
          }
        } else {
          const wave = range(41).map(k => [199 + 2 * k, y - 8 * Math.tanh((k - 20) / 5)]);
          beam(wave, q, hue, 2.4);
        }
      });
      beam([[290, y], [316, y], [350, 72]], combine, hue);
    });
    fade(.42 + .58 * combine, () => {
      circle(350, 72, 10, ice, 1.6, ink);
      path([[345, 72], [355, 72]], white, 2);
      path([[350, 67], [350, 77]], white, 2);
      arrow(361, 72, 382, 72, step(.78, .89), ice);
      const hit = step(.85, .97);
      light(418, 72, 45, ice, .22 + hit * .17);
      for (const r of [30, 18, 6]) circle(418, 72, r, ice, 2, r === 6 ? gold : ink);
      pointer(d, mix(439, 418, hit), mix(88, 72, hit), white);
    });
  });

  register('dadin', [
    ['Two domains', '两个领域', 'Encode the same user’s activity in two different recommendation domains.', '从两个不同领域的行为记录中提取同一用户的兴趣。'],
    ['Align interests', '兴趣对齐', 'Adversarial training makes the two domains harder to tell apart.', '通过对抗训练，让分类器更难从兴趣特征判断来源领域。'],
    ['Predict clicks', '跨域推荐', 'Shared interests help predict clicks where the user has less history.', '借助共享兴趣，在用户记录较少的领域预测点击。']
  ], d => {
    const { step, mix, fade, range, polar, box, path, circle, arrow, light, frame, ice, gold, mint, white, ink } = d;
    const encode = step(0, .27), align = step(.34, .66), predict = step(.68, .95);
    // Color and shape identify the two domains even when their points overlap.
    function cloud(x, y, hue, square, spread) {
      light(x, y, 35, hue, .17);
      for (const i of range(11)) {
        const [a, b] = polar(x, y, (4 + 5.8 * Math.sqrt(i)) * spread, i * 2.4 + (square ? 1.8 : 0));
        if (square) box(a - 3, b - 3, 6, 6, hue, 1.6, ink, .7);
        else circle(a, b, 3, null, 0, hue);
      }
    }
    frame(80, 72, 114, 108, ice);
    cloud(56, 51, ice, false, mix(1.29, .88, encode));
    cloud(104, 93, gold, true, mix(1.29, .88, encode));
    fade(.65, () => path([[38, 112], [123, 31]], white, 1.2));
    arrow(143, 72, 178, 72, step(.16, .35), ice);
    fade(.43 + .57 * step(.29, .38), () => {
      frame(240, 72, 114, 108, mint);
      fade(.65 * (1 - align), () => path([[198, 112], [283, 31]], white, 1.2));
      for (const s of [-1, 1]) {
        cloud(240 + s * mix(24, 5, align), 72 + s * mix(21, 4, align), s < 0 ? ice : gold, s > 0, .88 + .5 * align);
      }
    });
    arrow(302, 72, 339, 72, step(.61, .78), mint);
    fade(.43 + .57 * step(.64, .78), () => {
      [37, 72, 107].forEach((y, i) => {
        const picked = i === 1, hue = picked ? mint : '#7f9ab4';
        if (picked) light(392, y, 46, mint, .2 * predict);
        box(346, y - 14, 103, 28, hue, picked ? 2 : 1.2, ink);
        if (picked) circle(363, y, 7, gold, 2);
        else if (!i) box(356, y - 7, 14, 14, hue, 1.6);
        else path([[356, y + 6], [363, y - 7], [370, y + 6]], hue, 1.6, ink);
        path([[380, y - 4], [426, y - 4]], hue, 2.5);
        path([[380, y + 4], [412, y + 4]], hue, 1.6);
      });
      pointer(d, mix(442, 428, predict), mix(109, 71, predict), white);
    });
  });
})();
