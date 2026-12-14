// Isometric conveyor. All positions below are in the same warehouse coordinate system.
(() => {
  const canvas = document.querySelector('#art');
  const context = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let frame;
  let last = -Infinity;
  let size = 1;
  let elapsed = 0;
  let origin = 0;
  const point = (x, y, z) => [origin + x + y, 149 - .415 * x + .492 * y - z];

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
    context.shadowColor = '#000b';
    context.shadowBlur = 18 * size;
    face(x-4,y-4,5,w+6,d+10,'#100d09');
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
    size = Math.min(h/248,w/424);
    origin = w/size * .54;
    context.setTransform(ratio*size,0,0,ratio*size,0,ratio*(h-248*size)*.5);
    context.clearRect(0,-200,w/size,800);
    for (let i=-700;i<700;i+=45) {
      poly([point(i,-350,-85),point(i,350,-85)],null,'#e6bd791b',.7);
      poly([point(-700,i,-85),point(700,i,-85)],null,'#e6bd791b',.7);
    }
    for (let x=-440;x<=320;x+=128) {
      block(x,-44,-150,14,12,130,'#53514e','#21211e','#0c0c0c');
      block(x,32,-150,14,12,130,'#53514e','#33302b','#171714','#ffffff14');
    }
    block(-530,-54,-27,1030,108,27,'#373531','#302d29','#1a1918','#9d9586');
    for(let x=-522;x<510;x+=13) {
      block(x,-49,0,10,98,3,'#706b62','#4b4945','#3d3b37');
      poly([point(x+3,-49,3),point(x+3,49,3)],null,'#aca89e',1.3);
    }
    block(-530,-54,1,1030,6,6,'#918a80','#232221','#151412');
    block(-530,48,1,1030,6,6,'#c0b6a6','#47453e','#191812');
    for(let x=-433;x<470;x+=65){
      poly([point(x,54,-10),point(x+22,54,-10)],null,'#f3bc5f',2);
      poly([point(x+16,54,-6),point(x+23,54,-10),point(x+16,54,-14)],null,'#f3bc5f',2);
    }
    const gate = 17;
    block(gate,-64,-24,21,12,146,'#a38f68','#776c55','#36322a','#cdb99466');
    const offset = reduced.matches ? 0 : elapsed/77 % 174;
    for(let i=3;i>=-3;i--)packageAt(i*174 - 113 + offset, .98);
    block(gate,52,-24,21,13,146,'#958670','#45433d','#27251f','#dac39b88');
    block(gate,-65,110,21,130,14,'#e0dbcc','#59564e','#635d4f','#fff8e575');
    block(gate-1,55,73,3,6,27,'#ffe7af','#855932','#ffce64');
    context.save();
    context.shadowBlur=12*size;
    context.shadowColor='#f5a53f';
    poly([point(gate,-49,109),point(gate,50,109)],null,'#ffdb86',3);
    poly([point(gate,-49,109),point(gate,50,109),point(gate,50,4),point(gate,-49,4)],'#ffd9841f');
    poly([point(gate,55,80),point(gate,55,99)],null,'#ffda7e',2.5);
    context.restore();
  }

  function animate(time) {
    if(!visible || reduced.matches || document.hidden) return;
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
    resize();
    frame=requestAnimationFrame(animate);
  }
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh();}).observe(canvas);
  reduced.addEventListener('change',refresh);
  document.addEventListener('visibilitychange',refresh);
})();
