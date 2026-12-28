(() => {
  const {register} = window.PaperDiagrams;

  // Repeatable gland-like motifs for the two pathology schematics.
  function gland(d, x, y, r, kind) {
    const {circle, polar, range, tau, path} = d;
    const shade = ['#993f85', '#bb5376', '#6f4aa6', '#cf578b'][kind];
    const ring = range(18).map(i => {
      const a = i * tau / 18;
      return polar(x, y, r * (1 + .2 * Math.sin((kind + 2) * a)), a);
    });
    path(ring, shade, 3, '#ffede5');
    for (let k = 0; k < 34; k++) {
      const p = polar(x, y, r + 2 + (k * 5) % 16, k * 2.4);
      circle(...p, .72 + k % 3 * .46, null, 0, k % 2 ? '#794d99' : shade);
    }
  }

  register('urica', [
    ['Query patches', '拆解区域', 'Divide the outlined tissue into patches and mark their anchors.', '将圈出的组织区域拆成图块，标记各自的锚点。'],
    ['Anchor vectors', '组合向量', 'Connect the anchors with vectors to encode their spatial layout.', '用锚点之间的向量描述图块的相对位置。'],
    ['Region match', '匹配区域', 'Keep matches that agree on a common rotation and scale.', '在切片库中找出旋转角度和缩放比例一致的匹配区域。']
  ], d => {
    const {ctx, step, path, circle, fade, frame, arrow, beam, mix, light, white, gold, ink, mint, ice} = d;
    const anchors = [[-23, -13], [13, -20], [-13, 17], [22, 10]];
    const pieces = [
      [[-40,-5],[-33,-28],[-14,-35],[-4,-28],[2,-6],[-19,2],[-36,4]],
      [[-4,-28],[8,-37],[24,-34],[34,-18],[28,-4],[14,0],[2,-6]],
      [[-36,4],[-19,2],[2,-6],[6,21],[-8,35],[-27,28]],
      [[2,-6],[14,0],[28,-4],[40,5],[34,24],[20,31],[6,21]]
    ];
    function region(x, y, scale, angle, spread, variant = 0) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(scale, scale);
      pieces.forEach((shape, i) => {
        const k = (i + variant) % 4;
        const [a,b] = anchors[i];
        ctx.save();
        ctx.translate(a * spread, b * spread);
        path(shape, white, .9, ['#dc8cc4', '#f1a9b8', '#c78ed3', '#ffb9cc'][k]);
        ctx.clip();
        gland(d, a, b, [7,10,5,8][k], k);
        ctx.restore();
      });
      ctx.restore();
    }
    function vectors(x, y, scale, angle, progress) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      ctx.rotate(angle);
      for (const [i,j] of [[0,1],[0,2],[1,3],[2,3]]) {
        const a = anchors[i], b = anchors[j];
        path([a,b], ink, 3.6);
        arrow(...a, ...b, progress, gold, 1.45);
      }
      anchors.forEach(p => circle(...p, 2.9, ink, 1.2, white));
      ctx.restore();
    }
    const spread = .48 * step(.03,.24);
    region(80,72,1.08,0,spread);
    fade(step(.15,.28), () => {
      for (const [x,y] of anchors) circle(80 + x*1.08*(1+spread), 72 + y*1.08*(1+spread), 4, ink, 2, gold);
    });
    arrow(141,72,176,72,step(.23,.36));
    const encode = step(.34,.6);
    fade(.38 + .62 * encode, () => {
      light(240,72,69,ice,.19);
      frame(240,72,115,110,ice);
      fade(.3, () => region(240,72,1.4,0,.42));
      vectors(240,72,2,0,encode);
    });
    arrow(304,72,333,72,step(.58,.7));
    const match = step(.84,.96);
    const candidates = [[370,41],[431,41],[370,103],[431,103]];
    candidates.forEach(([x,y],i) => {
      fade((.58 + .42 * step(.6,.71)) * (i===3 ? 1 : 1-.46*match), () => {
        region(x,y,.57,i===3 ? .72 : i-.45,0,(i+1)%4);
        frame(x,y,54,54,i===3 && match ? mint : ice);
      });
    });
    const move = step(.67,.91);
    fade(step(.66,.7), () => {
      vectors(mix(240,431,move), mix(72,103,move), mix(2,.63,move), .72*move, 1);
    });
    fade(match, () => {
      circle(452,82,10,mint,1.6,'#125142');
      beam([[447,82],[451,86],[457,78]],match,white,2.5);
    });
  });

  register('hires', [
    ['Tile neighbors', '相似图块', 'Link similar tissue patches at the same magnification.', '在相同倍率下，连接形态相似的组织图块。'],
    ['Scale links', '跨层连接', 'Link each fine patch to its parent region at lower magnification.', '把高倍图块连接到包含它的低倍区域，构建分层索引。'],
    ['Local context', '局部与整体', 'Follow both types of links to retrieve the detail and its surroundings.', '沿两类连接检索局部细节，并保留周围的组织结构。']
  ], d => {
    const {ctx, step, path, circle, fade, frame, arrow, beam, light, box, mix, white, gold, color, ink, ice} = d;
    const cells = [[0,1,3],[1,2,1],[2,3,0]];
    function tile(x,y,size,k) {
      ctx.save();
      ctx.translate(x,y);
      ctx.scale(size/32,size/32);
      box(-16,-16,32,32,null,0,['#efa1c5','#f6c2ba','#c899e3','#dc8ec8'][k],1);
      ctx.clip();
      gland(d,0,0,6+k,k);
      ctx.restore();
    }
    cells.forEach((row,i) => row.forEach((k,j) => {
      const x=80+36*(j-1), y=72+36*(i-1);
      fade(k===1 ? 1 : .82-.52*step(.02,.23), () => tile(x,y,32,k));
      if (k===1) fade(step(.06*i,.12+.06*i), () => frame(x,y,34,34,gold));
    }));
    arrow(141,72,172,72,step(.22,.35));
    const layers = [0,1,2].map(i => {
      const grid = (a,b) => [240+(a-b)*27,32+i*40+(a+b-2)*10];
      const center = grid(1,1);
      fade(.42+.58*step(.29+i*.09,.43+i*.09), () => {
        path([grid(0,0),grid(2,0),grid(2,2),grid(0,2)],color,1.5,'#153f45');
        for (let n=0;n<3;n++) {
          path([grid(n,0),grid(n,2)],'#458b85',1);
          path([grid(0,n),grid(2,n)],'#458b85',1);
          for (let m=0;m<3;m++) circle(...grid(n,m),2.5,null,0,ice);
        }
        beam([grid(0,1),center,grid(2,1)],step(.29+i*.09,.43+i*.09),gold);
      });
      return center;
    });
    beam(layers,step(.39,.65),color,3);
    layers.forEach((p,i) => circle(...p,5,ink,1.6,i*.1+.4<d.t ? gold : white));
    arrow(307,72,336,72,step(.6,.73));
    const zoom=step(.68,.94);
    fade(.5 + .5*zoom, () => {
      cells.forEach((row,i) => row.forEach((k,j) => tile(379+25*(j-1),52+25*(i-1),25,k)));
      frame(404,52,25,25,gold);
      const x=mix(404,424,zoom),y=mix(52,99,zoom),r=mix(14,33,zoom);
      light(x,y,r*1.45,color);
      ctx.save();
      circle(x,y,r,white,2,ink);
      ctx.clip();
      tile(x,y,2*r,1);
      ctx.restore();
      circle(x,y,r,gold,2.5);
    });
  });
})();
