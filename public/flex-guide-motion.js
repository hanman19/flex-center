// Isometric conveyor. All positions below are in the same warehouse coordinate system.
(() => {
  const canvas = document.querySelector('#art');
  const toggle = document.querySelector('#motion-toggle');
  const context = canvas.getContext('2d');
  if (!context) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const labels = {
    ko:['컨베이어 애니메이션 일시정지','컨베이어 애니메이션 재생'],
    en:['Pause conveyor animation','Play conveyor animation'],
    ja:['コンベアのアニメーションを一時停止','コンベアのアニメーションを再生'],
    'zh-CN':['暂停传送带动画','播放传送带动画'],
    'zh-TW':['暫停輸送帶動畫','播放輸送帶動畫'],
    de:['Förderband-Animation pausieren','Förderband-Animation abspielen'],
    fr:['Mettre en pause l’animation du convoyeur','Lire l’animation du convoyeur'],
    es:['Pausar animación de la cinta transportadora','Reproducir animación de la cinta transportadora'],
    ru:['Приостановить анимацию конвейера','Запустить анимацию конвейера']
  };
  let paused = false;
  let visible = false;
  let frame;
  let last = -Infinity;
  let size = 1;
  let elapsed = 0;
  let origin = 0;
  const point = (x, y, z) => [origin + x + y, 196 - .415 * x + .492 * y - z];

  function poly(points, fill, stroke, weight = 1) {
    context.beginPath();
    points.forEach(([x,y], i) => i ? context.lineTo(x,y) : context.moveTo(x,y));
    if (fill) {
      context.closePath();
      context.fillStyle = fill;
      context.fill();
    }
    if (stroke) {
      context.strokeStyle = stroke;
      context.lineWidth = weight;
      context.stroke();
    }
  }

  function block(x,y,z,w,d,h,top,front,side,edge) {
    const a = point(x,y,z+h), b = point(x+w,y,z+h);
    const c = point(x+w,y+d,z+h), e = point(x,y+d,z+h);
    poly([a,e,point(x,y+d,z),point(x,y,z)],side,edge,.7);
    poly([e,c,point(x+w,y+d,z),point(x,y+d,z)],front,edge,.7);
    poly([a,b,c,e],top,edge,.7);
  }

  function face(x,y,z,w,d,fill) {
    poly([point(x,y,z),point(x+w,y,z),point(x+w,y+d,z),point(x,y+d,z)],fill);
  }

  function packageAt(x, k) {
    const w = 73 * k, d = 58 * k, h = 60 * k, y = -d/2;
    context.save();
    context.shadowColor = '#4f352451';
    context.shadowBlur = 12 * size;
    face(x-4,y-4,5,w+6,d+10,'#46341f54');
    context.restore();
    block(x,y,6,w,d,h,'#f6d292','#dca65c','#ab7138','#fce4b844');
    const top = 6 + h;
    face(x,y+d*.4,top+.2,w,d*.2,'#ffeaac');
    poly([point(x,y+d*.4,top),point(x,y+d*.6,top),point(x,y+d*.6,top-h*.35),point(x,y+d*.4,top-h*.35)],'#d69a4f');
    poly([point(x,y+d*.5,top),point(x+w,y+d*.5,top)],null,'#91662b77',.7);
    face(x+w*.52,y+d*.08,top+.5,w*.4,d*.28,'#fffcf3');
    for (let i=0; i<10; i++) {
      face(x+w*(.56+.03*i),y+d*.10,top+.8,i%3===0?1.3:.7,d*.11,'#473623');
    }
    const edge = y+d+.3;
    poly([point(x+9,edge,top-10),point(x+w*.53,edge,top-10),point(x+w*.53,edge,top-32*k),point(x+9,edge,top-32*k)],'#fff8e6');
    for (let i=0; i<9; i++) {
      const tx=x+12+i*2.25*k;
      poly([point(tx,edge,top-14),point(tx,edge,top-25*k)],null,'#2b241d',i%2?.9:1.45);
    }
    for(const px of [x+w-18,x+w-11]){
      poly([point(px,edge,14),point(px,edge,25)],null,'#533210',1.6);
      poly([point(px-2.8,edge,22),point(px,edge,26),point(px+2.8,edge,22)],null,'#533210',1.4);
    }
    poly([point(x+w-22,edge,12),point(x+w-6,edge,12)],null,'#533210',1);
  }

  function draw() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const ratio = Math.min(2, devicePixelRatio || 1);
    if (!w || !h) return;
    size = Math.min(h/294,w/450);
    origin = w/size * .45;
    context.setTransform(ratio*size,0,0,ratio*size,0,ratio*(h-294*size)*.5);
    context.clearRect(0,-200,w/size,800);
    for (let i=-700;i<700;i+=45) {
      poly([point(i,-350,-85),point(i,350,-85)],null,'#cdb99250',.85);
      poly([point(-700,i,-85),point(700,i,-85)],null,'#cdb99250',.85);
    }
    for (let x=-440;x<=320;x+=128) {
      block(x,-44,-150,14,12,130,'#c2bcae','#948d80','#827d75');
      block(x,32,-150,14,12,130,'#cfc7b7','#b8b2a6','#87837a','#ffffff66');
    }
    block(-530,-54,-27,1030,108,27,'#928c82','#494743','#3c3935','#a59f94');
    for(let x=-522;x<510;x+=13) {
      block(x,-49,0,10,98,3,'#ded9cf','#b7b1a8','#7c7972');
      poly([point(x+3,-49,3),point(x+3,49,3)],null,'#fffdf7',1.5);
    }
    block(-530,-54,1,1030,6,6,'#cdc7bb','#77746f','#585449');
    block(-530,48,1,1030,6,6,'#ece5d8','#938b7d','#777064');
    for(let x=-433;x<470;x+=65){
      poly([point(x,54,-10),point(x+22,54,-10)],null,'#f3bc5f',2);
      poly([point(x+16,54,-6),point(x+23,54,-10),point(x+16,54,-14)],null,'#f3bc5f',2);
    }
    const gate = 17;
    block(gate,-64,-24,21,12,146,'#a38f68','#776c55','#36322a','#cdb99466');
    const offset = elapsed/50 % 174;
    for(let i=3;i>=-3;i--)packageAt(i*174 - 113 + offset, .98);
    block(gate,52,-24,21,13,146,'#958670','#45433d','#27251f','#dac39b88');
    block(gate,-65,110,21,130,14,'#e0dbcc','#59564e','#635d4f','#fff8e575');
    block(gate-1,55,73,3,6,27,'#ffe7af','#855932','#ffce64');
    context.save();
    const scanning = offset > 57 && offset < 130;
    context.shadowBlur=(scanning ? 20 : 9)*size;
    context.shadowColor='#f5a53f';
    poly([point(gate,-49,109),point(gate,50,109)],null,'#ffdb86',3);
    poly([point(gate,-49,109),point(gate,50,109),point(gate,50,4),point(gate,-49,4)],scanning?'#ffc55250':'#ffd98420');
    poly([point(gate,55,80),point(gate,55,99)],null,'#ffda7e',2.5);
    context.restore();
  }

  function animate(time) {
    if(!visible || paused || reduced.matches || document.hidden) return;
    if(time-last >= 32) {
      elapsed += Math.min(time-last,48);
      last=time;
      draw();
    }
    frame=requestAnimationFrame(animate);
  }
  function resize() {
    const dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width=canvas.clientWidth*dpr;
    canvas.height=canvas.clientHeight*dpr;
    if(canvas.width && canvas.height)draw();
  }
  function refresh() {
    cancelAnimationFrame(frame);
    if (visible && !paused && !reduced.matches && !document.hidden) {
      last = performance.now();
      frame=requestAnimationFrame(animate);
    }
  }
  function updateToggle() {
    const copy = labels[document.documentElement.lang] || labels.en;
    toggle.hidden = reduced.matches;
    toggle.dataset.paused = String(paused);
    toggle.title = copy[paused ? 1 : 0];
    toggle.setAttribute('aria-label', toggle.title);
  }
  toggle.addEventListener('click',()=>{
    paused = !paused;
    updateToggle();
    refresh();
  });
  updateToggle();
  resize();
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh();}).observe(canvas);
  reduced.addEventListener('change',()=>{updateToggle();refresh()});
  document.addEventListener('flex:languagechanged',updateToggle);
  document.addEventListener('visibilitychange',refresh);
})();
