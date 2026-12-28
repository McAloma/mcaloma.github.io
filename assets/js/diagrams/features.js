(() => {
  const { register } = window.PaperDiagrams;

  register('scar', [
    ['Modalities', '多模态数据', 'Group examples by modality, such as images, text and audio.', '按图像、文本和音频等不同模态整理样本。'],
    ['Four measures', '四维刻画', 'Measure scale, coverage, authenticity and richness for each modality.', '从规模、覆盖度、真实性和丰富度四个维度刻画各模态。'],
    ['Foundation data', '基础数据', 'Estimate how many samples per modality preserve generalization.', '估计维持泛化能力时，各模态至少需要多少样本。']
  ], ({ zh, step, mix, range, path, circle, box, frame, fade, light, text, arrow,
        color, ice, gold, mint, rose, white, ink }) => {
    const hues = [ice, gold, mint];
    // Reuse the same pictograms in the full dataset and its smaller subset.
    function sample(x, y, row) {
      const hue = hues[row];
      box(x - 11, y - 12, 22, 24, hue, 1.5, ink, 3);
      if (row === 0) {
        circle(x + 4, y - 5, 2, null, 0, gold);
        path([[x - 8, y + 7], [x - 3, y - 3], [x + 1, y + 2], [x + 4, y - 1], [x + 8, y + 7]], null, 0, hue);
      } else if (row === 1) {
        for (const dy of [-5, 0, 5]) path([[x - 6, y + dy], [x + (dy === 5 ? 1 : 6), y + dy]], hue, 2);
      } else {
        [2, 5, 8, 3, 5].forEach((h, i) => {
          const a = x + (i - 2) * 3.5;
          path([[a, y - h], [a, y + h]], hue, 2);
        });
      }
    }
    for (const row of range(3)) {
      const y = 35 + row * 37;
      for (const i of range(4)) {
        const p = step(.05 * row + .03 * i, .14 + .05 * row + .03 * i);
        fade(.48 + .52 * p, () => sample(36 + i * 29, y + 6 * (1 - p), row));
      }
    }
    arrow(145, 72, 172, 72, step(.23, .36));
    const names = zh ? ['规模', '覆盖度', '真实性', '丰富度'] : ['Scale', 'Coverage', 'Authenticity', 'Richness'];
    names.forEach((name, i) => {
      const y = 27 + i * 30, hue = [ice, gold, rose, mint][i];
      const p = step(.33 + i * .07, .44 + i * .07);
      fade(.49 + .51 * p, () => {
        const x = mix(195, 187, p);
        light(x, y, 18, hue, .32 + .35 * Math.sin(Math.PI * p));
        path([[x, y - 12], [x + 12, y], [x, y + 12], [x - 12, y]], hue, 1.5, ink);
        text('SCAR'[i], x, y, 14, hue);
        text(name, 251, y, 15);
      });
    });
    arrow(306, 72, 332, 72, step(.58, .7));
    fade(.47 + .53 * step(.67, .9), () => frame(400, 72, 116, 114, color));
    [2, 3, 1].forEach((count, row) => {
      const p = step(.67 + .07 * row, .84 + .07 * row);
      fade(.45 + .55 * p, () => {
        for (const i of range(count)) sample(400 + (i - (count - 1) / 2) * 29 - 12 * (1 - p), 35 + row * 37, row);
      });
    });
    fade(step(.9, 1), () => {
      circle(449, 120, 12, mint, 2, ink);
      path([[443, 120], [448, 125], [455, 115]], white, 2.5);
    });
  });

  register('scarnet', [
    ['Observations', '历史序列', 'Slide a window over a series whose fluctuations change over time.', '沿历史序列移动窗口，观察不同阶段的波动幅度。'],
    ['Conv. pyramid', '卷积金字塔', 'Stack convolutions to capture trends and cycles over longer intervals.', '逐层堆叠一维卷积，提取不同时间跨度的趋势与周期。'],
    ['Forecast', '预测未来', 'Decode the features to predict the next value or several future steps.', '解码提取的特征，预测下一个数值或未来多个时间点。']
  ], ({ ctx, step, range, path, circle, beam, box, light, fade, arrow, ice, mint, gold, white, ink }) => {
    // Schematic signal. The right plot repeats the most recent observations.
    const signal = range(37).map(i => 82 - .62 * i + (8 + i * .64) * Math.sin(.56 * i) + 5 * Math.sin(i * 2.2));
    function axes(x) {
      for (const y of [41, 67, 93]) path([[x, y], [x + 112, y]], '#314460', 1);
      path([[x, 22], [x, 120], [x + 116, 120]], '#91a4bf', 1.5);
      path([[x + 111, 116], [x + 116, 120], [x + 111, 124]], '#91a4bf', 1.5);
    }
    axes(21);
    const trace = signal.map((y, i) => [25 + i * 3, y]);
    const p = step(0, .31), left = 24 + p * 85;
    box(left, 24, 25, 89, gold, 1.4, '#ffcc631c', 2);
    path(trace, ice, 1.9);
    trace.forEach(([x, y]) => {
      if (x >= left && x <= left + 25) circle(x, y, 2.6, ink, 1, gold);
    });
    arrow(145, 72, 171, 72, step(.24, .35));
    // Each higher activation combines a local group from the preceding row.
    [9, 7, 5, 3].forEach((width, row) => {
      const y = 117 - row * 30, hue = [ice, ice, mint, gold][row];
      const progress = step(.32 + row * .07, .44 + row * .07);
      for (const i of range(width)) {
        const x = 240 + (i - (width - 1) / 2) * 13;
        if (row) {
          for (const dx of [-13, 0, 13]) beam([[x + dx, y + 23], [x, y + 7]], progress, hue, 1.15);
        }
        fade(.42 + .58 * progress, () => box(x - 5, y - 7, 10, 14, hue, 1.4, i % 2 ? ink : hue, 2));
      }
      light(240, y, 34, hue, .58 * Math.sin(Math.PI * progress));
    });
    arrow(306, 72, 333, 72, step(.59, .7));
    fade(.45 + .55 * step(.66, .79), () => {
      axes(344);
      path(trace.slice(-17).map(([, y], i) => [348 + i * 3, y]), ice, 2);
      ctx.setLineDash([3, 4]);
      path([[396, 22], [396, 116]], white, 1.3);
      ctx.setLineDash([]);
      const future = [[396, signal[36]], [406, 73], [416, 48], [426, 37], [436, 53], [446, 78], [456, 66]];
      const q = step(.7, .99);
      beam(future, q, gold, 2.4);
      future.forEach(([x, y], i) => circle(x, y, 3.3, gold, 1.6, i <= q * 6 ? gold : ink));
    });
  });

  register('fafcnn', [
    ['Patient records', '临床记录', 'Start with clinical features, some of which may be missing.', '读取每位患者的临床特征，部分字段可能缺失。'],
    ['Shared leaves', '共享叶节点', 'Find patients who reach the same leaves in pretrained decision trees.', '通过预训练决策树，找出落在相同叶节点的患者。'],
    ['Feature fusion', '特征融合', 'Align and fuse patient similarities with clinical features to classify.', '用对抗训练对齐相似性与临床特征，融合后进行分类。']
  ], ({ step, range, mix, path, circle, box, light, fade, text, arrow, beam, ice, mint, gold, rose, white, ink }) => {
    const hues = [ice, gold, rose];
    hues.forEach((hue, i) => {
      const y = 45 + i * 34, p = step(.07 * i, .15 + .07 * i);
      fade(.55 + .45 * p, () => {
        box(22, y - 14, 112, 28, hue, 1.3, ink);
        circle(37, y - 4, 4.5, null, 0, hue);
        path([[29, y + 8], [31, y + 3], [37, y + 1], [43, y + 3], [45, y + 8]], null, 0, hue);
        for (const j of range(4)) {
          const x = 60 + j * 20;
          if (j === 2 - i) text('?', x, y, 17, white);
          else box(x - 6, y - 7, 12, 14, hue, 1.3, (j + i) % 2 ? ink : hue, 2);
        }
      });
    });
    arrow(140, 78, 169, 78, step(.23, .34));
    // The original features bypass the trees and join the leaf-based features.
    beam([[78, 31], [78, 16], [363, 16], [363, 48]], step(.23, .72), ice, 1.8);
    const root = [240, 39], forks = [[206, 74], [274, 74]], leaves = [188, 224, 256, 292];
    for (const [i, x] of leaves.entries()) {
      const route = [root, forks[Math.floor(i / 2)], [x, 110]];
      path(route, '#54728c', 2);
      if (i === 1 || i === 3) beam(route, step(.34, .59), i === 1 ? mint : rose, 2.5);
      box(x - 13, 100, 26, 21, i === 1 ? mint : '#66859d', 1.5, ink);
    }
    for (const [x, y] of [root, ...forks]) circle(x, y, 6.5, ice, 1.9, ink);
    hues.forEach((hue, i) => {
      const p = step(.34 + i * .035, .57 + i * .035);
      const x = i < 2 ? 218 + i * 12 : 292;
      const forkX = i < 2 ? 206 : 274;
      const a = p < .5 ? mix(240, forkX, p * 2) : mix(forkX, x, 2 * p - 1);
      fade(.48 * (1 - p), () => circle(x, 110, 4.7, ink, 1, hue));
      circle(a, mix(39, 110, p), 4.7, ink, 1, hue);
    });
    fade(.46 + .54 * step(.55, .68), () => {
      path([[218, 114], [218, 126], [308, 126], [308, 103], [352, 103]], mint, 1.8);
      path([[230, 114], [230, 126]], mint, 1.8);
    });
    const align = step(.67, .86), predict = step(.83, .99);
    fade(.45 + .55 * step(.64, .8), () => {
      for (const [y, hue] of [[48, ice], [103, mint]]) {
        box(347, y - 10, 32, 20, hue, 1.6, ink);
        for (const k of range(3)) circle(354 + k * 9, y, 2.7, null, 0, hue);
        beam([[379, y], [404, 76]], align, hue);
      }
      light(404, 76, 22, mint, .6 * align);
      circle(404, 76, 11, mint, 1.8, ink);
      text('+', 404, 76, 18);
      for (const y of [50, 102]) {
        const chosen = y === 50;
        const hue = chosen ? gold : '#7890b1';
        arrow(416, 76, 442, y, chosen ? predict : 1, hue);
        circle(454, y, 10, hue, 2, ink);
        if (chosen) fade(predict, () => path([[449, 50], [453, 54], [460, 46]], gold, 2.5));
      }
    });
  });
})();
