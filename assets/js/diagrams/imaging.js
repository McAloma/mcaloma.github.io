// Schematic temporal-bone sections and pressure maps, drawn without patient data.
(() => {
  const { register } = window.PaperDiagrams;

  function section({ctx, path, circle, ink, white}, x, y, w, h, depth = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(w / 100, h / 90);
    const d = depth * 3;
    path([[-47,9],[-39,-17],[-25,-28],[-5,-33],[13,-37],[33,-29],[46,-13],
      [41,3],[26,6],[17,19],[-4,34],[-23,36],[-38,28]], '#b2cde4', 3, '#57728f');
    path([[-40,4],[-27,-16],[-9,-17+d],[8,-28],[26,-26],[39,-10],[16,1],
      [9,14],[-14,30],[-31,24]], white, 2, '#c8d9e3');
    path([[-40,9],[-26,0],[-17,1],[-7,-8+d],[4,-5],[6,6],[-9,13],[-20,9]], ink, 2, ink);
    for (const [a,b,r] of [[-25,17,5],[-15,23,4],[-7,18,3],[1,14,2],[24,-9,6],[30,-15,3]]) {
      circle(a, b, r, '#6b859b', 2, ink);
    }
    circle(10, -14+d, 8, ink, 4);
    path([[-14,-4],[-8,0],[-2,-2],[1,5]], white, 3);
    ctx.restore();
  }

  function locate(g, landmark = false) {
    const {step, mix, path, box, light, frame, fade, arrow, ice, gold, ink, white} = g;
    const p = step(.06, .27), y = mix(24, 122, step(0, .25));
    box(26, 21, 108, 102, ice, 1.4, ink, 8);
    section(g, 80, 72, 106, 100);
    fade(1 - step(.19,.26), () => {
      path([[30,y],[130,y]], ice, 2);
      light(80, y, 46, ice, .35);
    });
    const x = landmark ? 91 : 77, cy = landmark ? 56 : 71;
    const size = mix(86, landmark ? 28 : 56, p);
    light(x, cy, 23, gold, .28 * p);
    frame(mix(80,x,p), mix(72,cy,p), size, size, gold);
    if (landmark) fade(p, () => g.circle(x, cy, 8, white, 2));
    arrow(143, 72, 172, 72, step(.24, .35), ice);
  }

  function classes({beam, circle, light, mint, gold, rose, ink, step}, x, start) {
    [mint, gold, rose].forEach((hue, i) => {
      const y = 37 + i * 35;
      const p = step(start + i * .018, .96 + i * .018);
      beam([[x,72],[x+9,72],[437,y],[450,y]], p, hue, 2);
      light(450, y, 16, hue, .48 * p);
      circle(450, y, 8, hue, 2, ink);
      circle(450, y, 4, null, 0, hue);
    });
  }

  register('mesic', [
    ['Landmark', '定位标志', 'Find the horizontal semicircular canal in a temporal bone CT scan.', '在颞骨 CT 中定位水平半规管，作为选取层面的参照。'],
    ['Five views', '选取五个层面', 'Use this landmark to select five views of the middle ear.', '以水平半规管为参照，选出五个有代表性的中耳层面。'],
    ['Classification', '综合分类', 'Combine the five views to distinguish two diseases and normal anatomy.', '综合五个层面，区分中耳炎、胆脂瘤和正常中耳。']
  ], g => {
    const {fade, step, range, path, circle, box, beam, arrow, ice, gold, ink, white} = g;
    locate(g, true);
    fade(.44 + .56 * step(.28,.39), () => {
      range(5).forEach(i => {
        const y = 24 + i * 24, hue = i === 2 ? gold : ice;
        const p = step(.33 + .046 * i, .43 + .046 * i);
        beam([[180,72],[190,y],[209,y]], p, hue, 1.5);
        beam([[271,y],[288,y],[298,72]], step(.48 + i*.02,.65), hue, 1.5);
        const x = 240 - 6 * (1-p);
        box(x-31, y-10, 62, 20, hue, 1.3, ink);
        section(g, x, y, 52, 20, i-2);
      });
    });
    arrow(304, 72, 332, 72, step(.61,.7), ice);
    fade(.44 + .56 * step(.64,.74), () => {
      const rows = [30,51,72,93,114];
      const features = [42,72,102];
      rows.forEach((y,i) => {
        features.forEach((v,j) => {
          if (Math.abs(i - 2*j) <= 2) beam([[346,y],[380,v]], step(.68+i*.02,.81+i*.02), ice, 1.3);
        });
        box(340, y-5, 12, 10, ice, 1.6, ink, 2);
        path([[343,y],[349,y]], white, 2);
      });
      features.forEach(y => {
        beam([[380,y],[407,72]], step(.82,.91), gold);
        circle(380, y, 7, gold, 2, ink);
      });
      classes(g, 407, .89);
      circle(407, 72, 5, white, 2, ink);
    });
  });

  register('mesic-3d', [
    ['Locate', '定位中耳', 'Locate the middle ear in each CT scan before comparing slices.', '在每次 CT 扫描中定位中耳区域，准备比较不同切片。'],
    ['Siamese match', '孪生匹配', 'Two branches with shared weights match slices to reference views.', '孪生网络的两个分支共享权重，比较候选切片与参考层面。'],
    ['3D convolution', '三维卷积', 'A 3D network reads the matched slices together to classify the ear.', '将匹配的切片堆叠起来，用三维卷积网络识别中耳疾病。']
  ], g => {
    const {fade, step, range, path, box, circle, beam, arrow, ice, mint, gold, ink, mix} = g;
    locate(g);
    fade(.44 + .56 * step(.28,.38), () => {
      for (const y of [43,101]) {
        const hue = y === 43 ? ice : gold;
        box(181, y-23, 47, 46, hue, 1.5, ink);
        section(g, 205, y, 46, 46, y === 43 ? -2 * (1-step(.33,.47)) : 0);
        beam([[228,y],[250,y],[288,72]], step(.37,.59), hue);
        box(242,y-20,16,40,ice,1.4,ink);
        range(4).forEach(i => box(246,y-15+i*8,8,6,null,0,[mint,ice,gold,ice][i],1));
      }
      circle(288,72,11,mint,2,ink);
      beam([[283,72],[287,76],[294,67]], step(.54,.64), mint, 2.6);
    });
    arrow(305,72,333,72,step(.6,.7),ice);
    fade(.44 + .56 * step(.64,.75), () => {
      const plane = y => [[342,y],[400,y-22],[458,y],[400,y+22]];
      range(4).forEach(i => {
        const y = 103-i*21 - 8 * (1-step(.66+i*.04,.78+i*.04));
        path(plane(y), ice, 1.6, '#1b3b59');
        section(g, 400, y, 71, 31, i-2);
      });
      const x = mix(374,425,step(.79,.99)), y = 35 + Math.abs(x-400)*.36;
      const face = v => [[x-16,v],[x,v-7],[x+16,v],[x,v+7]];
      path(face(y+46), gold, 1.6, 'rgba(255,204,99,.15)');
      face(y).forEach(([a,b]) => path([[a,b],[a,b+46]], gold, 1.5));
      path(face(y), gold, 2, 'rgba(255,204,99,.4)');
    });
  });

  register('omcnic', [
    ['Middle ear', '定位中耳', 'Locate the middle ear and isolate its structure in the CT image.', '在 CT 图像中定位中耳区域，保留其中的解剖结构。'],
    ['Pixel graph', '像素建图', 'Use pixel positions and intensities to build a graph of the region.', '用像素的位置和灰度值构建中耳区域的空间关系图。'],
    ['Aggregation', '邻域聚合', 'Combine neighboring features to distinguish three middle ear classes.', '汇集相邻节点的特征，区分中耳炎、胆脂瘤与正常中耳。']
  ], g => {
    const {step, fade, mix, light, circle, beam, arrow, gold, ice, mint, ink, white} = g;
    locate(g);
    const nodes = [[0,0],[-26,-22],[13,-32],[34,1],[12,30],[-24,23],[-48,5],[-8,-51],[49,-28],[44,39],[-15,52]];
    const edges = [[1,6],[5,6],[1,7],[2,7],[2,8],[3,8],[3,9],[4,9],[4,10],[5,10]];
    const neighbors = nodes.slice(1,6);
    fade(.44 + .56 * step(.28,.38), () => {
      fade(.6 - .44 * step(.36,.59), () => section(g,240,72,120,116));
      const points = nodes.map(([x,y]) => [240+x,72+y]);
      neighbors.forEach((_,i) => edges.push([0,i+1],[i+1,(i+1)%5+1]));
      edges.forEach(([a,b],i) => beam([points[a],points[b]], step(.34+i*.009,.46+i*.009), mint, 1.5));
      points.forEach(([x,y],i) => circle(x,y, i ? 5 : 8, i ? ice : gold, 1.8, [white,ink,'#759cb7'][i%3]));
    });
    arrow(303,72,333,72,step(.61,.71),mint);
    fade(.44 + .56 * step(.63,.73), () => {
      neighbors.forEach((_,i) => {
        const [a,b] = g.polar(376,72,32,(.43 + .285*i)*Math.PI);
        const hue = [mint,ice,white][i%3];
        beam([[a,b],[376,72]], step(.68+i*.02,.82+i*.02), hue, 2.5);
        circle(a,b,7,hue,2,ink);
        circle(a,b,3,null,0,hue);
      });
      const p = step(.77,.91);
      classes(g, 393, .88);
      light(376,72,26,gold,.64*p);
      circle(376,72,mix(9,15,p),gold,2,ink);
      circle(376,72,mix(4,9,p),null,0,gold);
    });
  });

  // Each diagonal ridge represents pressure traveling down the esophagus.
  function pressure({ctx, box, ice}, x, y, w, h, count, strength = 1) {
    const cols = Math.ceil(w/3), rows = Math.ceil(h/3);
    const colors = ['#1b3f72','#145e99','#1688bc','#28c5c5','#60de91','#fae36e','#ff9955','#ff647c'];
    for (let j=0; j<rows; j++) {
      const v = (j+.5)/rows;
      for (let i=0; i<cols; i++) {
        const u = ((i+.5)*count/cols)%1;
        const r = (u-.18-.59*v+.04*Math.sin(v*8))*6;
        const ridge = strength*Math.exp(-r*r)*(.8+.19*Math.cos(v*11));
        const band = .54*Math.exp(-Math.pow((v-.91)*18,2));
        ctx.fillStyle = colors[Math.min(7, Math.floor(8*Math.max(ridge,band)))];
        ctx.fillRect(x+i*w/cols, y+j*h/rows, w/cols+.3, h/rows+.3);
      }
    }
    box(x,y,w,h,ice,1.3,null,2);
  }

  register('pos-clasnet', [
    ['Pressure map', '测压图谱', 'Follow the pressure changes along the esophagus during swallowing.', '从高分辨率食管测压图中观察吞咽时压力的变化。'],
    ['Swallow crop', '截取吞咽区域', 'Locate a swallow and crop the pressure pattern around it.', '定位一次吞咽，截取对应时间内的食管压力图谱。'],
    ['Vigor class', '收缩活力分类', 'Distinguish normal, weak and failed contractions from pressure patterns.', '根据压力分布区分正常收缩、弱收缩和失收缩。']
  ], g => {
    const {range, mix, step, fade, path, beam, arrow, frame, light, white, gold, mint, ice} = g;
    pressure(g,23,25,114,94,3);
    const x = mix(24,99,step(0,.23));
    fade(1-step(.21,.29), () => {
      path([[x,24],[x,120]],white,2);
      light(x,72,24,ice);
    });
    frame(80,72,mix(120,41,step(.13,.29)),100,gold);
    arrow(143,72,173,72,step(.24,.35),gold);
    fade(.44 + .56 * step(.28,.39), () => {
      const w = mix(65,94,step(.34,.47));
      pressure(g,240-w/2,21,w,102,1);
      frame(240,72,w+7,109,gold);
      const ridge = range(32).map(i => {
        const v = i/31;
        return [240+w*(-.32+.59*v-.04*Math.sin(v*8)),21+102*v];
      });
      beam(ridge,step(.44,.64),white,2);
    });
    arrow(305,72,334,72,step(.61,.71),mint);
    fade(.44 + .56 * step(.63,.73), () => {
      [1,.55,.06].forEach((strength,i) => {
        const y = 31+i*41, p = step(.67+i*.08,.8+i*.08);
        beam([[342,72],[357,y],[376,y]],p,mint);
        fade(.65+.35*p, () => pressure(g,376,y-16,77,32,1,strength));
      });
    });
  });
})();
