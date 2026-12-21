(() => {
  'use strict';

  const stage = document.querySelector('[data-flex-workflow]');
  if (!stage || !window.flexHeroMotion) return;

  const themes = {
    prep: ['#456e89', '#b0ccdc', '#e7f1f5'],
    recommerce: ['#507c6b', '#a7caba', '#e8f1ec'],
    sourcing: ['#916955', '#dabcab', '#f5ebe3'],
    import: ['#526a88', '#b8cbdd', '#edf1f6'],
  };
  const service = stage.dataset.flexWorkflow;
  const [accent, soft, tint] = themes[service];
  const stations = [123, 294, 465, 636];

  const gradient = (c, x, y, x2, y2, stops) => {
    const g = c.createLinearGradient(x, y, x2, y2);
    stops.forEach(([offset, color]) => g.addColorStop(offset, color));
    return g;
  };

  function path(c, points) {
    c.beginPath();
    points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
  }

  function line(c, points, color, width = 1) {
    path(c, points);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  }

  function polygon(c, points, fill, edge) {
    path(c, points);
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    if (edge) {
      c.strokeStyle = edge;
      c.lineWidth = 1;
      c.stroke();
    }
  }

  function rounded(c, x, y, w, h, radius, fill, edge) {
    c.beginPath();
    c.roundRect(x, y, w, h, radius);
    c.fillStyle = fill;
    c.fill();
    if (edge) {
      c.strokeStyle = edge;
      c.lineWidth = 1;
      c.stroke();
    }
  }

  function ellipse(c, x, y, w, h, color) {
    c.beginPath();
    c.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
  }

  function shadow(c, x, y, w, h, alpha = .17) {
    c.save();
    c.translate(x, y);
    c.scale(w, h);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, `rgba(38,49,57,${alpha})`);
    g.addColorStop(1, 'rgba(38,49,57,0)');
    ellipse(c, 0, 0, 1, 1, g);
    c.restore();
  }

  function block(c, x, y, w, h, depth, front, top, side, edge = '#ffffff65') {
    const dx = depth * .63;
    polygon(c, [[x+w,y-h],[x+w+dx,y-h-depth],[x+w+dx,y-depth],[x+w,y]], side, edge);
    polygon(c, [[x,y-h],[x+dx,y-h-depth],[x+w+dx,y-h-depth],[x+w,y-h]], top, edge);
    polygon(c, [[x,y-h],[x+w,y-h],[x+w,y],[x,y]], front, edge);
  }

  function parcel(c, x, y, w, h, depth, marked = false) {
    block(c,x,y,w,h,depth,gradient(c,x,y-h,x+w,y,[[0,'#e8d3ac'],[1,'#c3a378']]),'#f2e2c1','#b6956a','#9e825d55');
    const tape = x + w * .48;
    polygon(c,[[tape-4,y-h],[tape-4+depth*.63,y-h-depth],[tape+4+depth*.63,y-h-depth],[tape+4,y-h]],'#fcf4dd');
    if (marked) {
      rounded(c,x+w*.2,y-h*.65,w*.47,h*.39,2,'#fffdf5');
      for (let j = 0; j < 5; j++) {
        const x1 = x+w*.25+j*w*.07;
        line(c,[[x1,y-h*.57],[x1,y-h*.36]],'#736e62',j%2 ? 1 : 2);
      }
    }
  }

  function check(c,x,y,color = accent) {
    line(c,[[x-7,y],[x-2,y+5],[x+8,y-6]],color,2.6);
  }

  function documentCard(c,x,y,w,h,approved = false) {
    shadow(c,x+w*.55,y+h+1,w*.8,10,.13);
    rounded(c,x+4,y+4,w,h,6,'#dce3e6');
    rounded(c,x,y,w,h,6,gradient(c,x,y,x+w,y+h,[[0,'#ffffff'],[1,'#f0f3f4']]),'#c9d2d5');
    rounded(c,x+9,y+11,w*.47,4,2,soft);
    for (const [i,length] of [.68,.49,.59].entries()) rounded(c,x+9,y+24+i*8,w*length,2,1,'#b9c1c2');
    if (approved) {
      ellipse(c,x+w-15,y+h-14,12,12,tint);
      check(c,x+w-15,y+h-14);
    }
  }

  function platform(c,x,y,w=105) {
    shadow(c,x+8,y+3,w*.65,17);
    block(c,x-w/2,y,w,10,29,'#b9c2c7','#edf0f0','#929fa8');
    block(c,x-w/2,y-8,w,3,29,'#d6e0e3','#fcfdfc','#b4c0c5');
  }

  function warehouse(c,x,y,large = false) {
    const w = large ? 90 : 80;
    block(c,x-w/2,y,w,54,24,'#e7ecee','#ffffff','#a7b8c3');
    polygon(c,[[x-w/2-4,y-54],[x-6,y-77],[x+w/2+4,y-54]],'#d6e1e8','#aabdc9');
    polygon(c,[[x-6,y-77],[x+13,y-101],[x+w/2+20,y-78],[x+w/2+4,y-54]],'#f1f5f6','#d6e0e5');
    rounded(c,x-22,y-42,44,42,3,'#738895');
    for (let i=1;i<7;i++) line(c,[[x-21,y-42+i*5],[x+21,y-42+i*5]],'#a5b6bf',.8);
    rounded(c,x-w/2+5,y-45,9,14,2,tint);
    rounded(c,x+w/2-13,y-45,9,14,2,tint);
  }

  function scanDesk(c,x,y,glow) {
    block(c,x-47,y,94,18,31,'#bdc8ce','#fbfcfc','#899ca8');
    parcel(c,x-24,y-20,45,34,21);
    block(c,x-48,y-18,8,60,10,'#92a7b4','#c3d3dc','#708c9c');
    block(c,x-48,y-72,78,7,12,'#acbfca','#eaf0f3','#7992a0');
    rounded(c,x+13,y-68,12,4,1,accent);
    c.save();
    c.globalAlpha = .14 + glow*.50;
    polygon(c,[[x+15,y-66],[x+23,y-66],[x+22,y-25],[x-23,y-25]],soft);
    line(c,[[x-23,y-25],[x+22,y-25]],accent,2);
    c.restore();
  }

  function printer(c,x,y,glow) {
    block(c,x-42,y,84,45,25,'#d8e2e8','#fbfdfd','#9aacb8');
    rounded(c,x-31,y-31,62,11,4,'#475b6b');
    rounded(c,x-20,y-23,40,16+glow*14,3,'#fffdf7','#d4d4c9');
    for (let i=0;i<8;i++) line(c,[[x-15+i*4,y-19],[x-15+i*4,y-12]],'#596b70',i%3===0 ? 2 : 1);
    ellipse(c,x+32,y-38,3.5,3.5,accent);
  }

  function packing(c,x,y,glow) {
    parcel(c,x-30,y,60,43,27,true);
    const raise = (1-glow)*13;
    polygon(c,[[x-30,y-43],[x-42,y-62-raise],[x+12,y-62-raise],[x+30,y-43]],'#ead2a8','#bc9c74');
    polygon(c,[[x+30,y-43],[x+47,y-69],[x+67,y-86+raise],[x+46,y-60]],'#d6b788','#b39162');
  }

  function pallet(c,x,y) {
    block(c,x-43,y,86,8,32,'#ad8b61','#dac39c','#82694d');
    parcel(c,x-35,y-8,35,34,18,true);
    parcel(c,x+2,y-8,35,34,18,true);
    parcel(c,x-15,y-42,35,30,17,true);
  }

  function camera(c,x,y,glow) {
    documentCard(c,x+15,y-88,38,49,true);
    block(c,x-46,y-23,66,36,21,'#70828a','#c1cdd2','#455a63');
    rounded(c,x-32,y-67,25,8,3,'#a3b3bc');
    ellipse(c,x-9,y-41,15,15,'#34424a');
    ellipse(c,x-9,y-41,10,10,gradient(c,x-22,y-55,x+5,y-25,[[0,'#a1babc'],[1,'#456374']]));
    ellipse(c,x-12,y-44,4,4,'#d7eff0');
    parcel(c,x+8,y,38,25,15,true);
    c.save();
    c.globalAlpha = glow * .65;
    ellipse(c,x+13,y-55,4,4,'#fff');
    c.restore();
  }

  function sorting(c,x,y,glow) {
    for (const [i,dy] of [-30,-15,0].entries()) {
      line(c,[[x-43,y-27],[x-18,y-27],[x+19,y+dy]],i===1 ? accent : '#a6b9b2',i===1 ? 3 : 2);
      block(c,x+17,y+dy+4,26,9,13,i===1 ? soft : '#e0e8e4','#f7fbf8','#9eb7aa');
    }
    parcel(c,x-29+29*glow,y-28+11*glow,19,14,9,true);
  }

  function checkRack(c,x,y) {
    pallet(c,x-8,y);
    documentCard(c,x+27,y-89,33,48,true);
  }

  function catalog(c,x,y,glow) {
    documentCard(c,x-39,y-82,70,69);
    rounded(c,x-30,y-61,40,31,4,tint);
    parcel(c,x-21,y-37,19,15,8);
    ellipse(c,x+18,y-38+glow*4,5.5,5.5,accent);
    line(c,[[x+16,y-38+glow*4],[x+20,y-38+glow*4]],'#fff',1.5);
  }

  function supplierCards(c,x,y,glow) {
    documentCard(c,x-44,y-67,48,61);
    documentCard(c,x+5,y-81,49,65,true);
    line(c,[[x-8,y-12],[x+5,y-12+glow*5]],accent,2);
  }

  function quotation(c,x,y,glow) {
    documentCard(c,x-32,y-91,60,82,true);
    c.save();
    c.globalAlpha = .25+.75*glow;
    ellipse(c,x+27,y-21,15,15,accent);
    check(c,x+27,y-21,'#fff');
    c.restore();
  }

  function delivery(c,x,y) {
    block(c,x-48,y-8,66,42,19,'#e4edf2','#fafcfc','#a6bcc9');
    polygon(c,[[x+18,y-42],[x+41,y-42],[x+53,y-23],[x+53,y-8],[x+18,y-8]],accent,'#4e6678');
    polygon(c,[[x+24,y-37],[x+38,y-37],[x+46,y-24],[x+24,y-24]],'#d9eff6');
    rounded(c,x-37,y-39,39,17,3,'#f9fcfc');
    for (const wheel of [x-28,x+36]) {
      ellipse(c,wheel,y-6,9,9,'#34424d');
      ellipse(c,wheel,y-6,4,4,'#adbcc4');
    }
  }

  function ship(c,x,y,glow) {
    for (let j=0;j<3;j++) line(c,[[x-56+glow*8,y+1+j*5],[x+61-glow*9,y+1+j*5]],'#a2c2d3',1.4);
    polygon(c,[[x-49,y-12],[x+61,y-12],[x+44,y],[x-43,y]],'#4d6b81','#344f60');
    block(c,x-35,y-12,24,29,14,'#e9edef','#ffffff','#9db1bd');
    rounded(c,x-32,y-36,15,5,1,'#6c8a9c');
    for (const [i,col] of ['#a4bace','#d0ae87','#7794a9'].entries()) block(c,x-7+i*17,y-12,16,14,12,col,'#dae7ec','#6d8898');
  }

  function containers(c,x,y) {
    for (const [x1,y1,color] of [[x-45,y,'#9eb6c9'],[x+1,y,'#d3b790'],[x-38,y-32,'#6f92ae']]) {
      block(c,x1,y1,44,30,20,color,'#dce7ec','#607f96');
      for (let i=1;i<7;i++) line(c,[[x1+i*6,y1-27],[x1+i*6,y1-3]],'#566d7a70');
    }
  }

  const scenes = {
    prep: [scanDesk,printer,packing,pallet],
    recommerce: [(c,x,y)=>parcel(c,x-30,y,62,48,25),camera,sorting,checkRack],
    sourcing: [catalog,supplierCards,quotation,delivery],
    import: [ship,containers,quotation,delivery],
  };

  function draw(c, time) {
    const phase = (time % 10) / 2.5;
    const index = Math.floor(phase);
    const beat = phase - index;
    const motion = Math.max(0,Math.min(1,(beat-.27)/.66));
    const eased = motion*motion*(3-2*motion);
    const next = stations[index+1];
    const cx = next ? stations[index]+(next-stations[index])*eased : stations[index];

    c.save();
    c.lineJoin = c.lineCap = 'round';
    const ambient = c.createRadialGradient(388,225,20,388,225,280);
    ambient.addColorStop(0,tint);
    ambient.addColorStop(1,'#ffffff00');
    ellipse(c,388,225,330,146,ambient);
    shadow(c,385,315,350,43,.23);
    block(c,45,301,646,14,55,gradient(c,45,300,692,300,[[0,'#dce3e6'],[.5,'#f8faf9'],[1,'#aebdc5']]),'#f5f8f9','#a3b2bb','#c3cfd8');
    line(c,[[66,284],[673,284]],'#bdcbd2',2);
    line(c,[[66,277],[673,277]],'#fafcfc',3);
    for (let x=74;x<674;x+=11) line(c,[[x,278],[x+3,274]],'#a6b6bd',.75);

    for (const [i,x] of stations.entries()) {
      const active = i===index;
      const glow = active ? .5 + .5*Math.sin(beat*Math.PI) : 0;
      platform(c,x,254);
      scenes[service][i](c,x,242,glow);
      line(c,[[x,265],[x,275]],active ? accent : '#bdcbd2',active ? 2 : 1);
      ellipse(c,x,284,active ? 6 : 4,active ? 6 : 4,active ? soft : '#d8e0e3');
      if (active) ellipse(c,x,284,2.5,2.5,accent);
    }

    c.save();
    c.globalAlpha = index===3 ? 1-Math.max(0,(beat-.72)/.28) : Math.min(1,(phase+.04)*7);
    shadow(c,cx+6,276,26,9,.21);
    if (service==='sourcing') {
      rounded(c,cx-10,251,20,22,3,'#fffdfa','#c6b0a2');
      for (let y=257;y<269;y+=4) line(c,[[cx-5,y],[cx+5,y]],accent,1.2);
    } else {
      parcel(c,cx-12,271,24,18,11,index>=1);
    }
    c.restore();
    c.restore();
  }

  window.flexHeroMotion('[data-flex-workflow]',draw);
})();
