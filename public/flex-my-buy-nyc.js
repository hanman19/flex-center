(() => {
  'use strict';
  function drawNewYork(ctx,t) {
    const c=ctx, {PI,sin,cos,abs,max,min,pow}=Math,T=2*PI;
    t=((t%8)+8)%8;
    const wave=T*t/8;
    const mix=(a,b,f)=>a+(b-a)*f;
    const ease=(a,b,n=t)=>{let u=max(0,min(1,(n-a)/(b-a)));return u*u*(3-2*u)};
    const arch=(a,b,d,e,n=t)=>ease(a,b,n)*(1-ease(d,e,n));
    const gl=(g,colors)=>{colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g};
    const grad=(x,y,w,h,...cl)=>gl(c.createLinearGradient(x,y,w,h),cl);
    const glow=(x,y,r,...cl)=>gl(c.createRadialGradient(x,y,0,x,y,r),cl);
    const round=(x,y,w,h,r,col,edge,lw)=>{c.beginPath();c.roundRect(x,y,w,h,r);show(col,edge,lw)};
    function show(fill,edge,lw=1){if(fill){c.fillStyle=fill;c.fill()}if(edge){c.strokeStyle=edge;c.lineWidth=lw;c.stroke()}}
    const dot=(x,y,rx,ry,col,a=0,edge,lw)=>{c.beginPath();c.ellipse(x,y,rx,ry,a,0,T);show(col,edge,lw)};
    const path=(pts,col,edge,width)=>{c.beginPath();pts.forEach((p,i)=>i?c[p.length===6?'bezierCurveTo':p.length===4?'quadraticCurveTo':'lineTo'](...p):c.moveTo(...p));show(col,edge,width)};
    const line=(pts,col,w)=>path(pts,null,col,w);
    const shadow=(x,y,w,h,col='#58321b46')=>{c.save();c.translate(x,y);c.scale(w,h);dot(0,0,1,1,glow(0,0,1,col,'#73321400'));c.restore()};
    const polar=(x,y,a,r)=>[x+cos(a)*r,y+sin(a)*r];
    const ivory='#fff8e9',milk='#fffdf7',ink='#2a1e20',choc='#423232';
    c.save();c.lineJoin='round';c.lineCap='round';
    function backdrop(){
      dot(397,204,347,178,grad(200,95,409,341,'#fffcf2','#fff6df','#ffedcd'));
      let col=grad(145,37,359,265,'#ffe9c7','#fff9ee','#ffdfb5');
      round(124,44,230,242,[116,116,4,4],col);
      round(131,51,216,235,[108,108,1,1],'#e9ceb1');
      round(137,56,204,228,[102,102,3,3],grad(180,50,176,251,'#8cbace','#d3e8e6','#ffefd2','#fed5a0'));
      c.save();c.clip();
      dot(271,120,52,52,glow(271,120,52,'#fffff5','#fff8d700'));dot(271,120,23,23,'#fff6d5');
      for(const [x,y,s] of [[165,111,1],[280,150,.72],[162,175,.64]]){
        c.save();c.translate(x+16*sin(wave),y);c.scale(s,s);path([[-34,0],[-31,-7,-25,-8,-19,-7],[-14,-26,8,-24,15,-11],[23,-13,30,-7,31,0]],'#fffdf3ca');c.restore()
      }
      // The stepped spire of the Empire State Building against a warm Manhattan skyline.
      function tower(x,y,w,color,shadow){
        round(x,y,w,270-y,0,color);
        round(x,y,w*.22,270-y,0,shadow);
        round(x-1,y,w+2,2,0,'#ffe6ba');
        for(let col=0;col<3;col++){
          for(let j=0;j<10&&y+8+j*9<265;j++){
            round(x+w*(.32+col*.22),y+5+j*9,w*.09,4.5,.6,(j+col)%4===1?'#ffedada6':'#2e3f585f')
          }
        }
      }
      for(let i=0;i<16;i++){
        const x=131+i*12,y=181+20*sin(i*5);
        round(x,y,14,82,0,'#95767641');
        round(x+3,y-8,7,11,0,'#84627535')
      }
      tower(139,171,30,'#aaa9a3','#788693');
      tower(169,154,15,'#d4a68c','#9c7c76');
      tower(240,172,22,'#b9897d','#7a6670');
      tower(264,149,25,'#9aa9ae','#858a95');
      c.save();c.translate(211,0);
      line([[0,82],[0,117]],'#424755',2.2);
      dot(0,82,1.8,1.8,'#db653b');
      for(const [y,w] of [[102,5],[112,9],[121,14],[129,21],[141,29],[157,38],[205,46],[221,56]]){
        round(-w/2,y,w,252-y,0,grad(-w/2,y,w/2,y,'#67707e','#a3a19c','#e2c99f'));
        round(-w/2,y,w*.28,252-y,0,'#455369');
        round(-w/2,y,w,2,0,'#ffe3ac');
        for(let x=-w/2+2;x<w/2-1;x+=4.2){
          round(x,y+3,1.95,249-y,0,'#424558ba');
          for(let h=y+6;h<249;h+=9)round(x,h,1.9,3.6,0,(Math.round(x)+h)%3===0?'#ffdf8e':'#c4b29492')
        }
      }
      c.restore();
      // Brick lofts, rooftop water tank and rails.
      tower(129,230,29,'#c6895e','#81584a');
      tower(157,211,38,'#b87656','#7d4b3e');
      tower(193,242,49,'#deab7c','#905e4c');
      tower(242,204,38,'#965443','#5d4344');
      tower(280,219,41,'#ca8659','#8a5044');
      for(const x of [161,178])line([[x,195],[x,212]],'#493e3e',2);
      line([[161,196],[178,210]],'#534240',1.7);
      line([[178,196],[161,210]],'#534240',1.7);
      round(158,177,23,20,2,grad(158,177,181,177,'#684d40','#a66a40','#d2915c'));
      for(const y of [181,191,196])line([[158,y],[181,y]],'#604941',1.3);
      path([[155,178],[169,168],[184,178]],'#4d4e50');
      for(let i=0;i<3;i++){
        const y=213+16*i;line([[244,y],[271,y]],'#543839',1.6);
        line([[244,y],[260,y+16]],'#543839',1.5);
      }

      c.restore();
      line([[297,80],[297,279]],'#fff5db',6);line([[132,264],[340,264]],'#fdf2d9',7);
      for(let j=0;j<2;j++)round(107-j*8,270+j*8,258+j*11,10,5,j?'#e4c097':'#ffefd7');
      // Brass-framed clock
      shadow(541,122,57,43);dot(537,115,37,37,grad(506,91,565,146,'#f4c674','#9c5626','#e8a545'));
      dot(537,115,33,33,glow(535,123,44,'#fffdf8','#fff7e4','#c6a77c'));
      for(let i=0;i<12;i++)line([polar(537,115,i*PI/6,27),polar(537,115,i*PI/6,24)],'#917352',1.7);
      line([[525,106],[537,115],[553,101]],choc,3);
      line([[537,115],polar(537,115,Math.floor(t*3)*PI/12,24)],'#ce7134',1.6);dot(537,115,3,3,'#bd6d41');
      // Olive stems
      for(let j=0;j<4;j++){
        let x=609,y=271,X=x+[-33,3,41,71][j]+4*sin(wave+j),Y=y-[85,129,92,55][j];
        line([[x,y],[mix(x,X,.63),mix(y,Y,.34),X,Y]],'#687962',2.3);
        for(let i=1;i<6;i++){
          const k=i/5,px=mix(x,X,k),py=y+(Y-y)*k;
          c.save();c.translate(px,py);c.rotate((i%2?1:-1)*.96+.27*(j-1)+sin(2*wave+j)*.08);
          path([[0,0],[-12,-10,-9,-27,0,-32],[10,-28,13,-6,0,0]],grad(-10,-17,8,-14,'#a2b688','#54785d'));
          line([[0,-1],[0,-23]],'#e4e2af70',1);c.restore()
        }
      }
      round(580,235,59,52,[2,2,14,14],grad(580,252,639,252,'#da7c60','#e99b6c','#bc5d3e'));
      round(575,230,69,11,4,grad(575,230,642,230,'#e48453','#ffc088','#be6840'));
    }
    backdrop();
    const arrived=arch(2.05,2.83,6.21,7.6), up=arch(2.41,3.01,5.99,7.37);
    const jolt=(tm,span)=>pow(max(0,1-abs(t-tm)/span),2);
    const bounce=(tm,span)=>t<tm||t>tm+span?0:sin((t-tm)*PI/span);
    const jump=bounce(2.75,.68)+.76*bounce(3.49,.59)+.56*bounce(4.35,.68)+.35*bounce(5.32,.57);
    const open=arch(1.58,1.96,2.73,2.97);
    const breath=2.6*sin(wave*4);
    const blink=1-arch(.73,.8,.85,.92)-arch(2.51,2.6,2.73,2.79)-arch(7.15,7.22,7.26,7.32);
    const cx=382+5*sin(3*wave)-7*open,cy=168+breath-12*up-20*jump+4*jolt(2.64,.22);
    const skin=(x,y,r)=>glow(x-r*.34,y-r*.32,r*1.35,'#ffdbb5','#ffbb90','#e58c6c');
    function face(){
      c.save();c.translate(cx,cy);c.rotate(-.13+.11*up-.07*jump+.11*sin(wave*5)*up);
      const dark=glow(-24,-46,122,'#664839','#3d2925','#291d20');
      // Soft double bun and ribbon
      dot(25,-84,41,37,glow(10,-106,66,'#855e48','#4a322c','#281d20'),.35);
      line([[8,-114],[30,-116,50,-103,52,-82]],'#be856233',3);
      line([[20,-114],[35,-112,52,-100,55,-85]],'#2c1f202e',2);
      path([[36,-73],[35,-108,74,-110,67,-93],[60,-78,50,-78,36,-73]],grad(31,-75,67,-97,'#9d3128','#ee7051','#f49762'));
      path([[33,-74],[38,-110,24,-113,20,-99],[12,-87,23,-78,33,-74]],'#d04d36');
      dot(35,-77,8,9,'#bf4234');
      dot(0,-4,79,79,dark);
      dot(-70,-5,13,18,dark,.25);dot(70,-8,13,18,dark,-.25);
      for(const i of [-1,1]){
        dot(i*67,13,14,19,skin(i*67,11,17));
        dot(i*69,13,7,11,'#cb745f');
        dot(i*71,28,6.6,8,grad(65*i,21,70*i,35,'#fff7c7','#ffbb38','#99602c'));
        dot(i*69,25.5,2,2,'#fff6cf')
      }
      round(-68,-57,136,123,[55,55,60,60],glow(-17,-2,91,'#ffe2b9','#ffcca4','#efa078','#d47654'));
      dot(-2,21,63,45,glow(0,29,70,'#ffdbb3','#ffca9f','#ffbd9522'));
      // swept fringe
      path([[-68,3],[-86,-54,-33,-88,22,-65],[9,-45,-8,-33,-26,-29],[-57,-23,-47,-8,-68,3]],grad(-29,-75,-16,-10,'#684c3b','#392823','#251b1c'));
      path([[24,-66],[47,-74,80,-43,68,5],[47,-5,36,-25,24,-66]],dark);
      line([[-61,-24],[-26,-55,2,-42,24,-67]],'#a8755039',3);
      line([[-52,-35],[-26,-53,-7,-48,8,-65]],'#bb8d6335',1.5);
      line([[-40,-21],[-33,-34,-1,-28,14,-41]],'#573729',1.6);
      line([[25,-60],[43,-50,36,-28,58,-17]],'#87573e6e',2);
      const dir=4-9*ease(1.04,1.9)+5*ease(2.6,3.3);
      const joy=arch(2.62,2.94,5.66,6.13);
      c.translate(dir*.92,0);
      for(const i of [-1,1]){
        const X=i*29;
        dot(X*1.33,29,21,18,glow(X*1.33,29,19,'#f3776590','#fd91802a','#ff997600'));
        for(let j=0;j<3;j++)dot(X*1.32-6+j*5,27+j%2*3,1,1,'#b462467a');
        line([[X-9,-12-open*7-joy*4],[X,-20-open*8-joy*5,X+8,-13-open*8-joy*5]],'#593529',3.1);
        if(joy>.5||blink<.21){
          line([[X-8,11],[X,11-17*joy,X+8,11]],ink,4.7)
        } else {
          const px=X+dir*.64,py=7-2*open+2*sin(2*wave);
          dot(px,py,6.2,9.1*blink,grad(px,py-8,px,py+9,ink,'#251716','#864828'));
          dot(px-1.2,py-3*blink,1.9,2.1*blink,ivory);
        }
        dot(X,8,23,22,'#ffefcc0c',0,'#5a3932',2.8);
        line([[X-16,0],[X-13,-6,X-8,-8]],'#fff8e76e',1.8);
        line([[X+i*23,2],[i*65,0]],choc,2.8);
      }
      line([[-6,5],[0,1,6,5]],choc,2.7);
      dot(-1,19,5.5,4,grad(-1,14,-1,23,'#f8bd8b','#d97a58'));
      const happy=arch(2.63,2.94,6.35,7.19);
      if(open>.45&&happy<.25)dot(-1,36,5,8,ink);
      else if(happy>.1){
        const m=12+5*happy,d=5+16*happy+4*jump;
        path([[-m,32],[0,37,m,32],[m-1,32+d*1.35,-m+2,32+d*1.35,-m,32]],'#52251d');
        c.save();c.clip();
        dot(4,33+d,15,d*.45,'#fb8176');round(-m+3,32,m*2-6,3+happy*4,4,milk);c.restore()
      }else line([[-9,35],[-2,40,6,36,9,33]],'#8e4539',3);
      c.restore()
    }
    const shirt=grad(316,221,460,271,'#d68a25','#ffd25e','#fbb53d','#d08329');
    round(294,213,188,122,[55,55,18,18],grad(282,214,474,320,'#c27047','#ab533e'));
    round(cx-62,cy+49,124,124,[49,49,12,12],shirt);
    round(cx-24,cy+38,48,43,[8,8,20,20],skin(cx,cy+48,23));
    round(cx-30,cy+66,60,20,10,grad(cx-30,cy+63,cx+27,cy+85,'#f3ba47','#ffcf55','#d37f24'));
    for(let i=-4;i<=4;i++)line([[cx+i*5.6,cy+71],[cx+i*5.6,cy+81]],'#b268184f',1.25);
    function palm(x,y,angle,action,side){
      c.save();c.translate(x,y);c.rotate(angle);c.scale(side,1);
      const col=skin(0,-13,22);
      for(let k=-1.5;k<2;k+=1){
        let h=(14-abs(k+.1)*3)*action;
        line([[k*6,-15],[k*(6+4.8*action),-19-h]],skin(0,-20,22),7.4)
      }
      round(-13,-21,26,30,10,col);
      line([[-9,-5],[-14-action*7,-15]],skin(-15,-11,10),8.2);
      c.restore()
    }
    function arm(side){
      const f=up,w=sin(wave*10+side*.6)*f,tilt=side*f*(.27+.14*w);
      const sx=cx+side*44,sy=cy+86;
      const ex=mix(cx+side*79,cx+side*(99+w*6),f);
      const ey=mix(275,cy+34-7*jump,f);
      const hx=mix(cx+side*61,cx+side*(121+w*15),f);
      const hy=mix(cy+(side<0?66:83),cy-38-w*11-4*jump,f);
      const tube=(x,y,u,v,r)=>{
        let l=Math.hypot(u-x,v-y)||1,n=-(v-y)*r*.5/l,m=(u-x)*r*.5/l;
        const neg=m+n<0?-1:1;n*=neg;m*=neg;
        line([[x,y],[u,v]],grad(x-n,y-m,x+n,y+m,'#ffcf61','#f8b93e','#e89d29','#c77a22'),r)
      };
      tube(sx,sy,ex,ey,38);
      tube(ex,ey,hx,hy,35);
      c.save();c.translate(hx,hy);c.rotate(tilt);
      round(-18,-4,36,17,7,grad(-17,0,17,0,'#ffdb73','#fdbe42','#d9891c'));
      for(let j=-2;j<=2;j++)line([[j*5.7,0],[j*5.7,10]],'#b8651951',1.3);
      c.restore();palm(hx,hy-5,tilt+sin(wave*13)*.13*up,up,side)
    }
    arm(-1);arm(1);face();
    // Oval counter, ceramic mug and companion
    shadow(380,358,324,34,'#82441148');
    round(90,290,583,63,32,grad(100,312,677,331,'#b07947','#daa164','#b17b46'));
    dot(381,315,291,40,grad(118,293,461,340,'#ffedcd','#f8dab0','#deb17b'),0,'#ffe3b5',1.4);
    dot(381,308,291,40,grad(136,273,421,347,'#fff4db','#ffe6ba','#f1c88d'),0,'#fff2d6',1.5);
    for(let j=0;j<8;j++){const x=186+(j*71)%352,y=285+(j*11)%45;line([[x,y],[x+51,y+3,x+94,y]],'#ad6d2629',.9)}
    shadow(446,330,56,9);
    dot(443,329,41,6,ivory);
    dot(470,305,14,13,null,0,'#e9e0d4',7);
    round(415,284,56,44,[5,5,19,19],grad(418,286,468,299,'#e9ded2','#fffdf4','#f0e7db','#c5b39f'));
    dot(443,285,28,6.6,'#fffdfa');dot(443,285,23,4.7,'#94633c');dot(443,286,21,3.8,'#d9a570');
    line([[434,285],[439,280,443,290,449,285]],ivory,1.3);
    for(let j=0;j<2;j++){let q=(t/2+j/2)%1;c.save();c.globalAlpha=.6*sin(PI*q);const y=277-q*26;line([[438+j*11,y],[433+j*11,y-6,449+j*11,y-11,437+j*11,y-20]],'#fffaf2',2.4);c.restore()}
    c.save();c.font='900 13px "Segoe UI",Arial,sans-serif';c.fillStyle='#423737';c.textAlign='center';c.fillText('NYC',443,314);c.restore();
    function kitty(){
      const h=bounce(2.8,.53)+.5*bounce(3.75,.43)+.45*bounce(4.94,.46);
      shadow(555,332,83,13);
      c.save();c.translate(551,323-32*h);
      line([[18,1],[91,10,95,-20+8*cos(wave*7),89,-41+10*sin(wave*5)]],grad(560-552,-40,90,3,'#c77536','#dd8f38','#eda949'),16);
      dot(89,-41+10*sin(wave*5),8,8,ivory);
      const amber=glow(-19,-57,91,'#ffe6a5','#f8b94f','#db7936');
      dot(6,-23,46,33,amber);
      dot(0,-21,22,28,ivory);
      c.translate(0,-65-9*arrived+sin(4*wave));c.rotate(-.11-.13*open+.1*sin(wave*2));
      for(const s of [-1,1]){
        path([[s*40,-9],[s*42,-54,s*35,-47],[s*18,-34],[s*9,-20]],amber);
        path([[s*34,-18],[s*36,-39],[s*20,-28]],'#ff9771');
      }
      dot(0,0,45,34,glow(-13,-18,62,'#ffe1a0','#fcb856','#cc6b2a'));
      for(let i=-1;i<=1;i++)dot(i*10,-25,2.3,7,'#c76e29',.21*i);
      dot(-6,14,22,17,'#fff4d9');dot(-7,10,5,3,'#864035');
      const closing=arch(.25,.65,1.37,1.68)+arch(3.14,3.29,5.94,6.18);
      for(const i of [-1,1]){
        const x=i*19-5;
        if(closing>.5)line([[x-5,2],[x,-6,x+6,2]],ink,3.1);
        else{dot(x,1,4.6,5.7,ink);dot(x-1,-1,1.5,1.4,milk)}
        line([[-7,12],[-8+4*i,20,-7+9*i,14]],choc,1.5);
        for(let j=0;j<2;j++)line([[i*27-5,10+j*4],[i*52-5,7+j*12]],'#685334',1.2)
      }
      c.restore();
      for(let s of [-1,1])dot(553+s*23,325-32*h,14,8,glow(547+s*23,322-32*h,17,'#fffff7','#fff3d6','#ddae71'))
    }
    kitty();
    function packageMark(){
      const dark='#28221e';
      path([[-89,-107],[-45,-122],[94,-115],[54,-97],[-89,-107]],grad(-60,-124,27,-91,'#ffe4a3','#ffd289','#efb45e'));
      path([[54,-97],[94,-115],[94,-17],[54,2]],grad(55,-112,94,-1,'#d38b34','#b7712d','#984f22'));
      c.save();c.transform(1,.062,0,1,-89,-106);
      round(0,0,143,99,2,grad(-2,0,102,107,'#f9c371','#eeae50','#e39742'),'#ffc46a');
      round(59,0,25,23,1,'#ffdfa0');
      round(71,0,1,23,0,'#d48d46');
      c.fillStyle=dark;c.font='900 39px "Segoe UI", Arial, sans-serif';c.textAlign='center';c.fillText('FLEX',71,66);
      for(let i=0;i<15;i++)round(102+i*2.12,81,i%4?1:1.8,10,0,dark);
      for(let j=0;j<2;j++){
        const x=11+j*9;
        line([[x,90],[x,80],[x-3,84]],dark,1.5);line([[x,80],[x+3,84]],dark,1.5)
      }
      line([[7,91],[24,91]],dark,1.3);c.restore();
      path([[-30,-102],[14,-119],[39,-118],[-5,-100]],'#ffeab0');
      path([[-17,-101],[26,-119]],null,'#ba813688');
      line([[-89,-107],[54,-97],[93,-115]],'#ffe7ad',1.5);
      c.save(); c.transform(1,-.45,0,1,63,-65);
      round(0,0,24,35,1.5,ivory);
      for(let k=0;k<9;k++)round(3+k*2,5,k%3?.75:1.6,10,0,ink);
      for(let k=0;k<4;k++)round(3,19+k*3,k%2?11:17,.9,0,'#876644');c.restore()
    }
    const inF=ease(1.38,2.78),outF=ease(6.68,7.63);
    const X=-126+inF*403,Y=323-38*sin(PI*inF)-8*arch(1.7,2.65,2.78,3.04)-5*bounce(3.04,.27);
    if(inF>0&&outF<1){
      c.save();c.globalAlpha=(1-outF)*ease(70,158,X);
      shadow(X,324,135,15,'#7b48228e');
      const withdraw=ease(2.66,3.29);
      if(withdraw<1){
        c.save();c.translate(X-253*withdraw,Y-8*withdraw);
        line([[-315,-53],[-171,-30],[-109,-12]],grad(-173,-56,-176,-6,'#5b5a54','#303030','#22201e'),45);
        for(let j=0;j<2;j++)line([[-133-j*9,-43-j*2],[-144-j*9,-1-j*2]],'#e3a63b',4);
        line([[-112,-14],[-76,-5],[-23,-7]],skin(-82,-6,35),27);
        c.restore()
      }
      c.save();c.translate(X,Y+outF*6);c.rotate(.035*sin(inF*PI*2));
      packageMark();c.restore();
      if(withdraw<1){c.save();c.translate(X-253*withdraw,Y-8*withdraw);
        line([[-111,-16],[-102,-29,-94,-38,-81,-40]],skin(-92,-31,19),15);
        line([[-77,-1],[-43,1,-20,0,-6,-1]],skin(-53,0,55),11);
        c.restore()
      }
      c.restore()
    }
    // Small paper burst with gravity
    for(let j=0;j<43;j++){
      const dt=t-2.77-(j%6)*.05-(j>30?1.47:0);
      if(dt<=0||dt>2.43)continue;
      const k=dt/2.43,s=j%2?1:-1;
      const x=381+s*(49+(100+(j*101)%252)*(1-Math.exp(-1.64*dt)))+sin(7*dt+j)*12;
      const y=215-dt*(279+(j*61)%160)+dt*dt*199;
      if(x<72||x>690||y<14||y>314)continue;
      c.save();c.globalAlpha=sin(PI*pow(k,.55))*ease(14,46,y)*(1-ease(225,307,y));
      c.translate(x,y);c.rotate(dt*5+j*1.41);c.scale(.25+.75*abs(sin(dt*5+j)),1);
      round(-3,-6,6,12,1,['#f6ba32','#d57152','#b67d25','#4f6d72','#ffdf72'][j%5]);c.restore()
    }
    for(const [x,y,size,w] of [[210,181,12,0],[483,52,10,1],[596,158,11,3],[131,181,8,3.7],[299,112,9,5],[359,42,8,.4]]){
      const r=size*(.63+.37*sin(wave*7+w))*up;
      if(r<.1)continue;
      c.save();c.translate(x,y);c.scale(r,r);
      path([[0,-1.25],[.11,-.11,1,0],[.11,.11,0,1.25],[-.11,.11,-1,0],[-.11,-.11,0,-1.25]],'#ffb72d','#fffcdb',.12);c.restore();
    }
    // Soft vignette on the white homepage
    for(const x of [35,723]){
      const edge=c.createLinearGradient(x,0,x+(x<100?100:-100),0);edge.addColorStop(0,'white');edge.addColorStop(.55,'#ffffffb3');edge.addColorStop(1,'#ffffff00');c.fillStyle=edge;c.fillRect(x<100?0:620,0,140,400);
    }
    c.restore()
  }

  window.flexHeroMotion('.fc-buy-nyc', drawNewYork);
})();
