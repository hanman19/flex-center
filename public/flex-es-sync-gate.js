(() => {
  'use strict';
  function drawGates(ctx, t) {
    const c = ctx, tau = Math.PI * 2;
    const P = (x,y,z) => [380+.875*x+.485*y,268-.17*x+.31*y-.935*z];
    const pos = ((t%12+12)%12)*60;
    const cargo = [pos, pos-360, pos-720].filter(x=>Math.abs(x)<292);
    const smooth = (a,b,x) => {let r=Math.max(0,Math.min(1,(x-a)/(b-a))); return r*r*(3-2*r)};
    const fade = x=>1-smooth(210,292,Math.abs(x));
    const pulse = x=>1-smooth(58,106,Math.min(...cargo.map(v=>Math.abs(v-x))));
    const gradient = (x,y,u,v,...colors) => {
      const g = c.createLinearGradient(x,y,u,v);
      colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col)); return g;
    };
    const path = pts => {
      c.beginPath(); pts.forEach((v,i)=>i?c.lineTo(...v):c.moveTo(...v));
    };
    const line = (pts, color, w=1) => {
      path(pts); c.strokeStyle=color; c.lineWidth=w; c.stroke();
    };
    const poly = (pts, color, stroke, w=.8) => {
      path(pts);c.closePath();c.fillStyle=color;c.fill();
      if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
    };
    const rect = (x,y,w,h,color) => {c.fillStyle=color;c.fillRect(x,y,w,h)};
    const tile = (x,y,w,h,r,color,stroke) => {
      c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill();
      if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke()}
    };
    function plane(orientation,x,y,z,fn){
      c.save();const o=P(x,y,z);
      const axes=orientation==='top'?[.875,-.17,.485,.31]:
        orientation==='side'?[.485,.31,0,.935]:[.875,-.17,0,.935];
      c.transform(...axes,...o);fn();c.restore();
    }
    function shade(x,y,w,h,alpha,rot=-.17,rgb='73,54,32'){
      c.save();c.translate(x,y);c.rotate(rot);c.scale(w,h);
      const g=c.createRadialGradient(0,0,0,0,0,1);
      g.addColorStop(0,'rgba('+rgb+','+alpha+')');
      g.addColorStop(.58,'rgba('+rgb+','+(alpha*.38)+')');
      g.addColorStop(1,'rgba('+rgb+',0)');
      rect(-1,-1,2,2,g);c.restore();
    }
    function slab(x,y,z,w,d,h,top,front,side){
      const p=(u,v,k)=>P(x+w*u,y+d*v,z+h*k);
      poly([p(0,0,1),p(0,1,1),p(0,1,0),p(0,0,0)],side,side,.6);
      poly([p(0,1,1),p(1,1,1),p(1,1,0),p(0,1,0)],front,front,.6);
      poly([p(0,0,1),p(1,0,1),p(1,1,1),p(0,1,1)],top,'#ffffff85');
    }
    c.save();
    c.lineJoin='round'; c.lineCap='round';
    shade(393,309,344,59,.115);
    shade(383,301,310,48,.165);
    for (const x of [-152,152]) shade(...P(x+12,25,-22),151,69,.1);

    // Laminated, rounded base. The return track sits in a recess under the upper skin.
    for(const [z,color] of [
      [-22,'#ded9ce'],[-20,'#c8c3b9'],[-18,'#9f9c95'],[-14,'#a6a39f'],[-12,'#c9c8c2'],
      [-10,'#e1ded7'],[-8,'#cdcac2'],[-6,'#a3a098'],[-4,'#d8d4cc'],[-2,'#ebe8df'],[0,'#fffefa']
    ]){
      plane('top',0,0,z,()=>{
        tile(-328,-106,656,212,28,gradient(-320,0,324,0,color,'#fffdf7',color,color,'#eeece7'));
      });
    }
    plane('top',0,0,.25,()=>{
      tile(-324,-102,648,204,25,gradient(-190,-120,40,114,'#dddbd4','#faf9f6','#edece8','#fffefa'),'#eeece5');
      tile(-313,-81,626,162,17,'#999993');
      tile(-312,-80,624,161,16,gradient(-314,0,314,0,'#efebe1','#a7a59f','#b5b2ab','#e5e2dd','#b9b8b4','#e5ded2'));
      tile(-310,-77,620,155,13,gradient(-245,-140,215,78,'#e8e7e2','#f5f4f0','#eeeae1','#ebeae6','#faf9f6'));
      for(const sign of [-1,1]){
        const y=sign*88;
        tile(-296,y-1.7,592,3.4,1.7,'#b4ada1');
        tile(-296,y-1,592,1.8,.9,'#d0aa6f');
        for(let i=-4;i<=4;i++){
          let x=i*90+pos%90-42;
          if(Math.abs(x)>300)continue;
          let op=1-smooth(238,300,Math.abs(x));c.save();c.globalAlpha*=op;
          rect(x-38,y-1.6,39,3.2,gradient(x-38,0,x,0,'#ffba4600','#ffb53f','#fffce5'));
          c.restore();
        }
        for(let i=-285;i<=285;i+=10){
          rect(i,sign*68,1.6,sign*(i%5===0&&i%50===5?5.5:2.4),'#b6b3aa');
        }
      }
      for(let i=-320;i<322;i+=36){
        const x=i+pos%36;
        if(Math.abs(x)>=293)continue;
        c.save(); c.globalAlpha*=(1-smooth(251,293,Math.abs(x)))*.62;
        line([[x-9,-10],[x+1,0],[x-9,10]],'#ba9858',2.9);
        c.restore();
      }
      for(const x of [-152,152]){
        rect(x-45,-75,111,151,gradient(x-45,0,x+66,0,'#69583800','#6f583041','#745b2400'));
        rect(x-2,-78,4,156,'#fcb247');
      }
    });
    plane('front',0,106,-5,()=>{
      tile(-291,0,582,2,1,'#afaba5');
      tile(-288,1,576,1,.5,'#fffcf3');
      for(let j=0;j<7;j++) tile(244+6*j,5.4,3,6,1.5,'#8a8881');
      for(let j=0;j<3;j++)tile(-282+8*j,5,5,4,1.5,'#ffb844');
      for(let j=-2;j<=1;j++) {
        let x=pos%240+j*240;
        if(Math.abs(x)>270)continue;
        c.save();c.globalAlpha*=1-smooth(215,270,Math.abs(x));
        rect(x-46,-.55,57,2.7,gradient(x-46,0,x+11,0,'#eca20f00','#f3b43f','#fffad9'));
        c.restore();
      }
    });
    function arch(x,dark,near){
      const lo=x-20,hi=x+20,active=pulse(x);
      const shell=dark?['#777670','#474641','#2d2d2c','#383732','#232321']:
        ['#fffef8','#edece7','#d3d0c8','#f1f0ec','#deded8'];
      const face=dark?['#4e4d4b','#222220','#2f2e2b','#191918']:['#f9f7f3','#dedcd5','#f7f6f3','#f4f2ed'];
      const edge=dark?'#89847a':'#c2bdb1';
      const trim=dark?'#a77a34':'#b4a686';
      const nearFace=(u,v)=>P(lo,u,v);
      if(!near){
        slab(x-26,-119,0,52,30,9,'#c4bcae','#877d70','#a59a89');
        plane('front',lo,-94,165,()=>{
          rect(0,0,40,157,gradient(0,0,40,0,'#595751','#2f2e2a','#6a6761','#3a3832'));
          rect(16,0,8,156,'#a97720');rect(18,0,4,152,'#fff3b6');
        });
        poly([nearFace(-116,6),nearFace(-94,6),nearFace(-94,155),nearFace(-116,155)],
          gradient(...nearFace(-106,163),...nearFace(-106,0),...face),edge);
        // Scan plane behind the package.
        c.save();c.globalAlpha*=.24+.76*active;
        plane('side',x,-94,171,()=>{
          rect(0,0,188,170,gradient(0,0,0,170,'#ffb1156b','#ffd88115','#ffc95420','#ffbd4945'));
          for(let j=7;j<188;j+=12) for(let k=5;k<=165;k+=12){
            rect(j,k,1.55,1.35,'#e5a53191');
          }
          const h=81+72*Math.sin(t*tau/3);
          rect(0,h-7,188,14,gradient(0,h-7,0,h+7,'#ffc95500','#ffc95572','#ffc95500'));
          rect(0,h,188,1.7,'#ffdc7b');
        });
        c.restore();return;
      }
      // Rounded wraparound sheet-metal casing, with a continuous highlight over its bend.
      const side=(u,v)=>P(hi,u,v);
      const point=(i,q)=>[q*86+30*Math.cos(i),164+30*Math.sin(i)];
      const outer=[];
      for(let i=24;i>=0;i--)outer.push(point(Math.PI*i/24,i>12?-1:1));
      for(let i=0;i<24;i++){
        const a=outer[i],b=outer[i+1];
        const m=dark?45+48*Math.sin((i+.2)*Math.PI/24):203+47*Math.sin((i+.2)*Math.PI/24);
        const col='rgb('+m+','+(m-1)+','+(m-5)+')';
        poly([nearFace(...a),side(...a),side(...b),nearFace(...b)],col,col,1.1);
      }
      const skin=gradient(...P(lo,116,0),...P(hi,116,0),...shell);
      poly([nearFace(116,164),side(116,164),side(116,4),nearFace(116,4)],skin,skin);
      const silhouette=[[-116,153],...outer,[116,5],[94,5],[94,162]];
      for(let i=0;i<=8;i++)silhouette.push([84+10*Math.cos(i*Math.PI/16),162+10*Math.sin(i*Math.PI/16)]);
      for(let i=8;i<=16;i++)silhouette.push([-84+10*Math.cos(i*Math.PI/16),162+10*Math.sin(i*Math.PI/16)]);
      silhouette.push([-94,153]);
      poly(silhouette.map(p=>nearFace(...p)),gradient(...P(lo,0,202),...P(lo,0,2),...face),edge,.85);
      line(outer.map(p=>nearFace(...p)),dark?'#aaa69d':'#fffefc',1.15);
      line([nearFace(-86,175),nearFace(83,175),nearFace(97,162),nearFace(97,8)],trim,2);
      line([nearFace(-82,174),nearFace(83,174),nearFace(95,161),nearFace(95,8)],'#ffe2a1',1.35);
      plane('top',lo,-85,194,()=>{
        rect(0,0,40,169,gradient(0,0,40,0,...shell));
        rect(4,0,1.5,170,trim);
        rect(5.5,0,1,170,'#ffdf90');
        for(let j=0;j<5;j++) tile(22,13+5*j,10,2,1,dark?'#262522':'#b1ada4');
        tile(14,116,12,41,5,dark?'#292927':'#bcb8b0');
        tile(16,118,8,37,4,'#30302d');
        tile(18,120,4,33,2,'#e1a036');
        c.save();c.globalAlpha*=.21+.79*active;tile(18,120,4,33,2,'#fff5b2');c.restore();
      });
      plane('front',lo,116,164,()=>{
        rect(2,0,1,158,dark?'#898680':'#ffffff');
        rect(4,0,1.7,158,trim);rect(5.7,0,1,158,'#f8d995');
        tile(13,13,18,52,8,dark?'#5f5c52':'#b9b6ae');
        tile(14,14,16,50,7,'#22211f');
        tile(16,16,12,46,5,gradient(16,17,26,61,'#484741','#151617','#292926'));
        tile(19,21,6,6,3,'#facc65');
        for(let j=0;j<6;j++)rect(19,55-j*4,6,2,j<1+5*active?'#ffce62':'#62605a');
        for(let j=0;j<5;j++)tile(15,123+j*5,15,1.85,.8,dark?'#181818':'#a09f98');
        rect(0,150,40,1.1,dark?'#181816':'#aaa79f');
      });
      slab(x-25,91,0,50,29,8,dark?'#55534e':'#eeebe4',dark?'#30302d':'#c3c0b9','#958971');
      if(active>0)shade(...P(lo,95,121),23,74,.19*active,.05,'254,185,53');
    }
    arch(-152,true,false);arch(152,false,false);
    function barcode(x,y,w,h){
      for(let i=0;i<62;i++){
        const r=(i*29+i*i*13)%23;
        if(r<10||i===0||i===61)rect(x+i*w/62,y,w/62+.07,h,'#292821');
      }
    }
    function box(mid){
      const x=mid-75,y=-62,z=2,h=116;
      c.save();c.globalAlpha*=fade(mid);
      shade(...P(mid+9,14,0),135,44,.28);
      shade(...P(mid,37,1),100,25,.26);
      poly([[x,y],[x+151,y],[x+151,64],[x,64]].map(a=>P(...a,0)),'#8e683956','#754b2742',3);
      function scan(height){
        for(const gate of [-152,152]){
          const k=gate-x;
          if(k<-39||k>189)continue;
          c.save();c.beginPath();c.rect(0,0,150,height);c.clip();
          const s=gate>0?1:-1;
          rect(k,0,s*155,height,'#66431026');
          rect(k-23,0,46,height,gradient(k-23,0,k+23,0,'#ffbc1d00','#ffcc498d','#fff9c6','#ffc443a4','#ffb60000'));
          c.save();c.beginPath();c.rect(k,0,42*s,height);c.clip();
          for(let i=0;i<151;i+=12)rect(i,0,1,height,'#fff4ba9f');
          for(let j=0;j<height;j+=12)rect(0,j,150,1,'#fff4ba9f');
          c.restore(); rect(k-1.4,0,2.8,height,'#fff9df');c.restore();
        }
      }
      plane('side',x,y,z+h,()=>{
        rect(0,0,124,h,gradient(0,0,65,h,'#cd904e','#bd7c38','#a5652b'));
        rect(52,0,20,34,'#ca984e');rect(53,0,17,33,'#edbf73');rect(61,0,1,31,'#a67033');
        tile(13,43,66,48,2,'#fff7e6');
        rect(18,49,19,3,'#755f4a');rect(18,55,39,1.5,'#826f57');
        rect(18,60,29,1.15,'#7d705b');barcode(19,68,52,16);
        for(let j of [95,107]){
          line([[j,95],[j,79]],'#624227',2);
          poly([[j-4,81],[j,74],[j+4,81]],'#624227');
        }
        rect(89,98,24,2,'#624227');rect(121,0,3,h,'#f9c3794a');
      });
      plane('front',x,62,z+h,()=>{
        rect(0,0,150,h,gradient(14,0,113,122,'#ebbc76','#e5b16a','#cd914b'));
        for(let i=0;i<124;i++){
          const px=(31*i+17*i*i)%145,py=(11*i+13*i*i)%114;
          rect(px,py,3+(i%3),.52,i%2?'#75491229':'#fff5dc44');
        }
        rect(2,0,1,h,'#f7d494');rect(146,0,2,h,'#a966273a');
        rect(0,111,150,1,'#77431230');
        c.fillStyle='#211e19';c.font='900 36px "Segoe UI", Arial, sans-serif';
        c.textAlign='center';c.textBaseline='middle';c.fillText('FLEX',74,56,114);
        barcode(111,93,28,9);
        scan(h);
      });
      plane('top',x,y,z+h,()=>{
        rect(0,0,150,124,gradient(0,123,130,0,'#f3c987','#f8d79c','#ffdfa5'));
        rect(0,52,150,20,gradient(0,52,0,72,'#efbc67','#fff1bd','#ffdf97','#eed289'));
        rect(0,61.5,150,1.3,'#c58e40');
        rect(0,1,150,1.4,'#fff0c9');rect(0,121,150,2,'#fff0ca');
        c.save();c.translate(82,9);c.rotate(.035);
        tile(0,0,56,35,2,'#fffcf2');rect(4,4,14,3,'#4a4035');
        rect(4,10,24,1.5,'#736555');rect(4,14,28,1.25,'#786654');
        rect(42,4,9,10,'#453c36');barcode(4,20,47,10);c.restore();
        scan(124);
      });
      line([P(x,y,z+h),P(x,62,z+h),P(x+150,62,z+h)],'#fff0c4',1.2);
      c.restore();
    }
    cargo.forEach(box);
    arch(-152,true,true);arch(152,false,true);
    c.restore();
  }

  window.flexHeroMotion('.es-sync-gate', drawGates);
})();
