(() => {
  'use strict';
  function drawCities(c,sec){
   const {sin,cos,PI:p,min,max,pow,exp}=Math,T=2*p,t=(sec%8+8)%8,phase=T*t/8;
   const sat=x=>max(0,min(1,x)),mix=(a,b,k)=>a+(b-a)*k;
   function step(a,b,x){let u=sat((x-a)/(b-a));return u*u*(3-2*u)}
   const between=(a,b,d,e,x)=>step(a,b,x)*(1-step(d,e,x));
   function stops(g,cs){cs.forEach((v,i)=>g.addColorStop(i/(cs.length-1),v));return g}
   function grad(x,y,v,w,...cs){return stops(c.createLinearGradient(x,y,v,w),cs)}
   function rad(x,y,r,...cs){return stops(c.createRadialGradient(x,y,0,x,y,r),cs)}
   function finish(fill,stroke,width){if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=width||1;c.strokeStyle=stroke;c.stroke()}}
   function oval(x,y,w,h,col,rot=0,stroke,width){c.beginPath();c.ellipse(x,y,w,h,rot,0,T);finish(col,stroke,width)}
   function rect(x,y,w,h,r,col,str,l){c.beginPath();c.roundRect(x,y,w,h,r);finish(col,str,l)}
   function path(v,col,str,l){
     c.beginPath();
     for(let j=0;j<v.length;j++){
      const a=v[j];if(a==='z'){c.closePath();continue}
      c[j===0?'moveTo':a.length===2?'lineTo':a.length===4?'quadraticCurveTo':'bezierCurveTo'](...a)
     }
     finish(col,str,l)
   }
   function line(v,col,w){path(v,null,col,w)}
   function star(x,y,r,col,rot=0){
     c.save();c.translate(x,y);c.rotate(rot);c.scale(r,r);
     path([[0,-1],[.08,-.13,.85,0],[.1,.06,0,1],[-.08,.11,-.85,0],[-.11,-.09,0,-1]],col);c.restore()
   }
   function blur(x,y,w,h,col){c.save();c.translate(x,y);c.scale(w,h);oval(0,0,1,1,rad(0,0,1,col,col.slice(0,7)+'00'));c.restore()}
   function arch(y){c.beginPath();c.roundRect(-105,y,210,323-y,[105,105,22,22])}
   function place(i){
    const y=i===1?22:43;
    blur(0,327,128,18,'#825e3428');
    c.save();arch(y);c.clip();
    const sky=[['#97c9db','#d8e9e9','#fff4df','#eae3c7'],['#ffd49a','#ffe1b8','#ffe6c9','#fffef1'],['#262e49','#53628a','#af99ae','#f9b69d']][i];
    rect(-106,0,212,340,0,grad(0,y,0,265,...sky));
    const x=[28,-25,-34][i];
    if(i===2){
     for(let j=0;j<23;j++){
      let a=-92+(j*101)%177,b=62+(j*19)%126;
      oval(a,b,.65+sin(j)**2*.5,1,'rgba(255,251,212,'+(.62+.30*sin(phase*2+j))+')')
     }
     blur(x,99,34,34,'#faf0af51');oval(x,99,12,12,'#fff7c9');oval(x+5,95,11,11,'#454f72')
    }else{
     const a=i?91:109;
     blur(x,a,58,58,'#fff6ceec');oval(x,a,i?22:19,i?22:19, i?'#fff7de':'#fff6d5');
     for(let k=0;k<4;k++){
      let cx=(k%2?1:-1)*(55+sin(phase+k*2)*11)+k*4,cy=92+k*19;
      path([[cx-28,cy],[cx-28,cy-7,cx-14,cy-5],[cx-10,cy-24,cx+14,cy-18,cx+14,cy-6],[cx+24,cy-7,cx+30,cy],[cx-28,cy]],'#fffdf5a0')
     }
    }
    if(!i){
     path([[-121,209],[-105,203,-74,205,-36,173],[3,150],[13,150],[46,177,82,183,119,189],[115,230],[-125,228]],'#9ebac9');
     path([[-30,170],[3,150],[13,150],[44,171],[23,166],[26,172],[7,161],[-8,171],[-7,164]],'#fffefe')
    }
    function skyline(layer){
      let palette=i===0?['#98afbb','#607e90']:i===1?['#e0ad92','#ad7461']:['#636886','#343953'];
      for(let j=0;j<14;j++){
       const x=-114+j*17,ht=174+layer*36+Math.round(19*sin(j*77+layer+i*2));
       rect(x,ht,16,136,0,palette[layer]);
       if((j%3===2)&&i!==1)rect(x+4,ht-7,9,10,0,palette[layer]);
       if(i===1){
         path([[x-1,ht],[x+3,ht-13],[x+13,ht-13],[x+17,ht]],layer?'#805c58':'#d79b81');rect(x+10,ht-16,3,10,0,palette[layer])
       }
       for(let a=0;a<3;a++)for(let b=0;b<14;b++){
        if((b*11+a*31+7*j)%5!==4)rect(x+a*4.4+2.5,ht+5+b*8,2.5,4,0,i===2?((a+b+j)%3===1?'#ffe19e':'#e9c59955'):'#ffffff5a')
       }
      }
    }
    skyline(0);
    if(i<2){
      c.save();c.translate(i?54:-55,i?74:82);c.scale(i?.87:.82,i?.85:.91);
      const ink=i?'#70534c':'#d45e3d',pale=i?'#9f7860':'#fff8e4';
      line([[0,2],[0,44]],ink,2.6);oval(0,2,1.8,1.8,ink);
      for(let s of [-1,1]){
       c.save();c.scale(s,1);
       path([[0,24],[4,24],[7,112,25,143,41,170],[26,170],[2,120,1,56,0,24]],ink);
       line([[0,29],[4,94,9,118,33,165]],ink,2);
       for(let a=0;a<8;a++)line([[0,39+12*a],[3+pow(a,2)*.23,45+12*a],[0,51+12*a]],i?ink:a%2?ink:pale,1.2);
       c.restore()
      }
      line([[-22,151],[0,116,22,151]],ink,5);
      for(let [h,w,b] of i?[[24,6,5],[94,14,6],[124,24,8]]:[[32,6,10],[79,12,12],[112,18,7]]){
        rect(-w,h,w*2,b,1,ink);rect(-w,h+2,w*2,b*.34,0,pale)
      }c.restore()
    }else{
      c.save();c.translate(49,72);line([[0,0],[0,58]],'#f5d092',1.5);
      for(let [y,w] of [[22,5],[33,10],[43,16],[54,23],[72,33],[105,47]]){
       rect(-w/2,y,w,150-y,1,'#44455e');
       for(let u=-w/2+2;u<w/2-1;u+=4)rect(u,y+2,1.4,16,0,'#ffdd92');
      }c.restore()
    }
    skyline(1);
    rect(-105,253,210,91,0,grad(0,253,0,335,'#713e2900','#38262266'));
    c.restore();
    arch(y);finish(null,'#95795e23',1);
   }
   const skin=[['#ffdcc1','#f3b38a','#d67f61','#ff927b'],['#ce8557','#a25935','#71321f','#d2624a'],['#ffdfc6','#f8bd90','#cc7658','#f88a75']];
   const shirts=[['#ffdf86','#fabc3e','#de831a','#b85810'],['#fffefa','#f8efdc','#d9c7ad','#977e63'],['#5b978b','#357568','#215751','#143536']];
   function face(i,u,joy,win,smile,lean){
    const skinT=skin[i],hue=skinT[1],hDark=skinT[2];
    const dark=i===1?'#281812':'#2b1f21';
    const locks=[['#554740','#302829','#19191c'],['#654237','#3c261f','#211817'],['#a65b32','#763920','#4d251b']][i];
    const hair=rad(-24,-41,95,...locks);
    c.save();
    if(i===0){
     oval(-2,-34,63,50,hair);
     for(const sign of [-1,1]){
       c.save();c.scale(sign,1);
       path([[26,-37],[66,-42,62,13,54,37],[51,45,42,55,31,57],[38,45,31,36,26,30]],hair);
       c.restore()
     }
     oval(-24,-72,27,24,rad(-38,-83,38,...locks));
     line([[-47,-72],[-33,-61,-8,-67]],'#e9b143',5)
    }
    if(i===1){
     oval(1,-12,68,52,hair);
     for(let j=0;j<16;j++){
      if(j>1&&j<7)continue;
      let a=j*T/16,xx=56*cos(a),yy=51*sin(a)-10;
      oval(xx,yy,16+3*cos(j*4),17+3*sin(j*5),rad(xx-6,yy-11,29,...locks))
     }
    }
    if(i===2){oval(-2,-9,56,58,hair);oval(-48,-9,9,22,locks[2]);oval(48,-8,9,22,locks[2])}
    for(const s of [-1,1]){
     oval(s*49,6,10,13,rad(s*51,1,17,hue,hDark));oval(s*51,7,4.3,7,hDark);
     if(i<2){
      if(i===1)oval(s*54,23,6,9,null,0,'#ffcf5c',3);
      else oval(s*52,17,3.6,3.8,rad(s*52,15,6,'#fff8cf','#f6b730','#9b5619'))
     }
    }
    path([[-50,-4],[-50,-39,-33,-54,0,-53],[39,-53,50,-28,50,1],[50,33,31,51,0,52],[-33,52,-51,35,-50,-4]],rad(-16,-20,75,skinT[0],hue,hue,hDark));
    // Slight face turn as the parcel approaches.
    c.save();c.translate(lean*5,2*smile);
    for(const s of [-1,1]){
     blur(s*30,15,18,11,skinT[3]+'cc');
     if(i===2)for(let j=0;j<3;j++)oval(s*(24+5*j),16+sin(2*j)*2,1.1,1.1,'#ad674a90')
    }
    for(const s of [-1,1]){
     c.save();c.scale(s,1);
     const blink=(1-between(.38,.46,.49,.585,u)*.99)*(1-between(1.44,1.52,1.58,1.67,u)*.99)*(1-between(6.99,7.06,7.1,7.2,u)*.99);
     const brow=-11-3*joy-2*win+sin(phase+s)*1.6;
     line([[11,brow],[19,brow-5,29,brow-.5]],locks[2],i===2?4.8:3.4);
     const close=step(.22,.69,smile);
     const eye=1+2.3*win-1.8*lean*lean;
     if(close<1){
      c.globalAlpha=1-close;const x=20+lean*s*2;
      oval(x,eye,4.7,7.1*blink+.14,dark);
      if(blink>.6){oval(x-s*1.5,eye-2.6,1.55,1.68,'#fff6e6');oval(x+s*1.3,eye+3.4,.7,.7,'#ffdaba')}
      c.globalAlpha=1
     }
     if(close>0){
      c.globalAlpha=close;line([[12,3],[20,-7,28,3]],dark,3.65);c.globalAlpha=1
     }
     if(i===2){
      oval(21,2,16.8,15.8,'#ffffff09',0,'#302827',3);
      line([[37,1],[50,-1]],'#352d27',2.5);line([[25,-8],[29,-7,31,-3]],'#fff3d88c',1.6)
     }
     c.restore()
    }
    if(i===2)line([[-4,0],[0,-3,4,0]],'#302827',2.7);
    oval(0,12.3,4.8,3.9,grad(0,9,0,17,hue,hDark));
    oval(-1.4,10.1,2.1,1,skinT[0]+'b5');
    const mouthW=10+6*joy-4*win, opening=14*joy+7*win+2.5*smile;
    c.save();c.translate(0,23);
    const lips=[[-mouthW,0],[0,4.7-opening*.13,mouthW,0],
     [mouthW*.78,6+opening, -mouthW*.63,7+opening, -mouthW,0]];
    path(lips,'#52261d','#44211c',1.2);c.clip();
    if(opening>3){oval(0,6+opening*.8,mouthW*.72,7,'#ef8274');rect(-mouthW+1,-1,2*mouthW-2,4+joy*3,2.8,'#fffcf2')}
    c.restore();c.restore();
    if(i===0){
     path([[-54,9],[-64,-59,-19,-78,23,-60],[49,-52,62,-33,55,12],[42,-5,37,-10,31,-35],[20,-20,-12,-18,-34,-19],[-25,-23,-20,-29,-17,-33],[-27,-24,-37,-20,-44,-19],[-47,-12,-49,-3,-54,9]],hair);
     line([[-38,-36],[-21,-52,0,-51]],'#fff7de28',4);
     path([[39,-33],[45,-5,59,34,41,48],[50,30,40,9,37,-24]],locks[1])
    }else if(i===1){
     for(let j=0;j<11;j++){
      const a=p*(.03+.094*j),xx=49*cos(a),yy=-14-33*sin(a)+3*sin(j*4);
      oval(xx,yy,12+sin(j*2),14+cos(j),rad(xx-7,yy-7,22,...locks))
     }
     c.save();c.translate(-5,-55);c.rotate(-.12);rect(0,-25,7,11,3,'#9a4126');
     path([[-66,11],[-78,-6,-35,-22,-1,-21],[30,-20,63,-6,63,10],[46,4,-52,-1,-66,11]],grad(0,-23,0,10,'#f47d58','#d95836','#94321f'));
     path([[-59,10],[-30,-3,50,-1,57,10],[57,16],[15,7,-18,7,-59,16]],'#ad3b22');c.restore()
    }else{
     path([[-52,3],[-69,-45,-41,-64,-9,-62],[14,-66,36,-78,48,-62],[49,-58,48,-54,46,-50],[62,-51,62,-32,49,4],[44,-10,36,-20,34,-36],[10,-19,-21,-21,-30,-29],[-37,-28,-44,-7,-52,3]],hair);
     line([[-23,-39],[5,-36,31,-47,38,-57]],'#ffbf804b',3.7);
     line([[5,-33],[19,-34,33,-41]],'#ffaa7430',2)
    }
    c.restore()
   }
   function gift(x,y,tilt,scale){
    c.save();c.translate(x,y);c.rotate(tilt);c.scale(scale,scale);
    blur(0,0,84,12,'#603d184a');
    const top=grad(-29,-89,44,-62,'#ffe0a0','#ecb866','#ffda95');
    path([[-57,-65],[-41,-82],[42,-82],[57,-65]],top,'#d4a15b',.8);
    rect(-57,-65,114,65,2,grad(-13,-65,0,0,'#f7c274','#eab262','#de9c4d'),'#ba7838',.9);
    path([[-8,-65],[-6,-82],[6,-82],[8,-65]],'#50443a');
    path([[-8,-65],[-8,-46],[-4,-48],[0,-46],[5,-48],[8,-46],[8,-65]],'#302d29');
    line([[-55,-64],[56,-64]],'#fff6ce96',1.2);
    rect(-46,-77,24,8,1.6,'#fffcf2');for(let j=0;j<8;j++)rect(-42+j*2,-76,1,4,0,'#7d684b');
    c.fillStyle='#231e19';c.textAlign='center';c.font='900 24px "Segoe UI",Arial,sans-serif';c.fillText('FLEX',0,-18);
    for(let j=0;j<10;j++)rect(32+j*1.7,-12,j%3===0?1.2:.7,7,0,'#704324');
    c.restore()
   }
   function palm(i,cheer,fold,rot){
    const [hl,main,dark]=skin[i];
    c.save();c.rotate(rot);
    const open=cheer*(1-fold);
    const mat=grad(-10,-8,10,10,hl,main,dark);
    for(let k=0;k<4;k++){
      c.save();c.translate(-6.7+4.7*k,-5);
      c.rotate((k-1.5)*(.045+.21*open));
      let length=5+open*[8,11,9,6][k];
      rect(-3.05,-length,6.1,length+7,3,grad(-3,0,3,0,hl,main,dark));c.restore()
    }
    oval(0,0,10,10,mat);oval(-8,0,4.6,8,mat,-.57);
    c.restore()
   }
   function celebrate(i,u){
    const joy=between(2.05,2.49,5.35,5.97,u),win=between(1.66,1.98,2.02,2.32,u);
    const smile=between(2.13,2.58,6.25,6.97,u),fold=between(5.27,6.07,6.76,7.49,u);
    const lift=between(1.53,2.16,6.48,7.11,u);
    const move=joy*(.5+.5*cos((u-2.62)*T*1.26));
    const arrive=step(1.55,2.13,u);
    const bounce=(u>=2.1&&u<3.1)?sin((u-2.1)*p*3)*exp(-4*(u-2.1))*16:0;
    const wait=sin(2*phase+i*1.4),look=sin(phase*2+i);
    const dx=3*wait+joy*4*sin(u*7+i),dy=213+wait*2-joy*(18+13*move)+win*5+fold*2;
    const lean=sin(phase+i)*.48+between(.05,1,1.36,1.92,u)*.55;
    const tone=shirts[i],skinTone=skin[i];
    let y=347-19*(1-lift)-bounce-fold*17;
    let x=(1-arrive)*13-3*fold+dx*fold;
    c.save();c.translate(dx,dy);
    const body=grad(-57,76,57,94,...tone);
    if(!i){oval(0,63,48,24,grad(0,45,0,80,...tone))}
    path([[-53,142],[-50,96,-56,57,-21,52],[15,50],[52,56,51,83,54,152]],body);
    rect(-13,36,26,29,10,grad(0,39,0,64,skinTone[2],skinTone[1]));
    line([[-19,53],[0,83,19,53]],tone[2],5);
    if(i===0){
     for(const a of [-1,1]){line([[a*15,64],[a*10,84,a*13,94]],'#fff5dc',2.2);rect(a*13-1,93,3,5,1,'#996137')}
    }else if(i===1){
      for(let j=0;j<4;j++)line([[-46,77+j*16],[0,84+j*16,47,77+j*16]],'#24364a',5.5)
    }else{
      line([[0,66],[0,146]],'#e2d8ad',2);
      for(const k of [-1,1]){line([[k*23,57],[k*20,73],[k*4,69]],tone[0],3)}
    }
    let arms=[];
    for(let d of [-1,1]){
     const beat=sin((u-2.52)*T*1.26+d*.5+i*.6);
     const up=sat(joy*(.98+.02*beat)),cheek=win*.44;
     let ex=53+up*15+fold*10+cheek*30,ey=97-up*68+12*up*beat;
     let wx=44+up*(41+6*beat)+fold*6+cheek*27,wy=92-up*(137+10*beat)-cheek*120+fold*(y-dy-32-92);
     const cuff=[mix(ex,wx,.71),mix(ey,wy,.71)];
     const fore=grad(ex-9,0,ex+10,0,tone[2],tone[1],tone[0]);
     c.save();c.scale(d,1);
     const points=[[37,70],[ex,ey],cuff];
     line([cuff,[wx,wy]],skinTone[1],14);
     line([points[0],[ex,ey]],body,31);line([[ex,ey],cuff],fore,26);
     const angle=atan(ex,ey,wx,wy);function atan(a,b,c,d){return Math.atan2(d-b,c-a)+p/2}
     c.save();c.translate(...cuff);c.rotate(angle);
     rect(-13,-4,26,10,3,grad(-13,0,13,0,tone[2],tone[1],tone[0]));
     if(i===1)rect(-12,0,24,4,1,'#2a3547');c.restore();
     c.restore();arms.push([d,wx,wy,angle,beat])
    }
    c.save();c.rotate(.045*look+joy*.095*sin(u*6.2+i)+fold*.16*(i===1?-1:1));face(i,u,joy,win,smile,lean);c.restore();c.restore();
    if(lift>0)gift(x,y,.09*(1-lift)+fold*.07*(i===1?-1:1),lift);
    for(const [d,wx,wy,angle,beat] of arms){
     c.save();c.translate(dx+wx*d,dy+wy);c.scale(d,1);
     palm(i,joy,fold,angle+joy*beat*.28);c.restore()
    }
   }
   function cheers(i,u){
    for(let j=0;j<42;j++){
     const st=u-2.27-(j%3)*.089-(j>=26?1.22:0);
     if(st<=0||st>=2.4)continue;
     const v=st*(.6+.2*sin(11*j));
     const x=(j%2===0?1:-1)*(43+sin(37*j)*17+(21+52*(.5+.5*sin(29*j+i)))*v);
     const y=168+sin(31*j)*29-(243+48*sin(j*57+1))*v+141*v*v;
     if(y<14||y>300||Math.abs(x)>117)continue;
     c.save();c.globalAlpha=between(0,.12,1.1,2.16,st)*step(12,33,y)*step(117,99,Math.abs(x));
     const color=['#e89417','#e96444','#318479','#ffce61','#fff2c2','#40322b'][j%6];
     if(j%4===0)star(x,y,7.5+sin(st*8)*2,color,st);
     else{c.translate(x,y);c.rotate(st*(j%5+1)+j);rect(-2,-4,4*max(.22,Math.abs(cos(st*5+j))),9,1,color)}
     c.restore()
    }
   }
   function flight(){
     const v=sat((t-.03)/2.55),x=-9+790*v;
     if(v<=0||v>=1)return;
     const y=(a)=>108-75*sin(p*a);
     c.save();c.globalAlpha=between(0,.06,.92,1,v);
     c.setLineDash([6,8]);c.lineDashOffset=-v*83;
     let track=[];for(let i=0;i<=60;i++){let k=max(0,v-.236+i*.236/60);track.push([-9+790*k,y(k)])}
     line(track,grad(x-189,0,x,0,'#e7ae4100','#d89925','#9d5c13'),2);c.setLineDash([]);
     c.translate(x,y(v));c.rotate(Math.atan(-75*p/790*cos(p*v))-.10);
     path([[-26,-9],[28,-6],[-10,7]],'#fac055','#fff4d1',1);
     path([[-10,7],[-8,17],[28,-6]],'#8b5817');path([[-6,5],[28,-6],[5,20]],'#e79612','#fff0cc',1);
     path([[-10,7],[28,-6],[-6,5],[-8,17]],'#f7d583');c.restore()
   }
   c.save();c.lineCap='round';c.lineJoin='round';
   for(let i=0;i<3;i++){
     c.save();c.translate(144+236*i,0);
     const u=(t+8-i*.42)%8;
     place(i);
     c.save();c.beginPath();c.roundRect(-117,0,234,323,[0,0,22,22]);c.clip();celebrate(i,u);c.restore();
     rect(-109,319,218,9,4.5,grad(0,319,0,328,'#fffdf4','#ede5d7','#cec4b5'));
     if(u>1.53&&u<7.11){
       c.save();c.beginPath();c.rect(-90,319,180,43);c.clip();
       const f=between(5.27,6.07,6.76,7.49,u),lift=between(1.53,2.16,6.48,7.11,u);
       const bounce=(u>=2.1&&u<3.1)?sin((u-2.1)*p*3)*exp(-4*(u-2.1))*16:0;
       gift((1-step(1.55,2.13,u))*13-3*f+(3*sin(2*phase+i*1.4))*f,347-19*(1-lift)-bounce-f*17,.09*(1-lift)+f*.07*(i===1?-1:1),lift);c.restore()
     }
     cheers(i,u);
     c.textAlign='center';c.fillStyle='#35312e';c.font='700 18px "Segoe UI",Arial,sans-serif';
     if('letterSpacing'in c)c.letterSpacing='2.2px';
     c.fillText(['TOKYO','PARIS','NEW YORK'][i],0,379);
     c.restore()
   }
   flight();c.restore()
  }

  window.flexHeroMotion('.fc-ship-cities', drawCities);
})();
