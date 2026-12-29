// 角動量的互動圖。載入後併進 SIMS。角動量綠、力與力矩紫、速度與角速度藍
{
const HW={p:'v',L:'x',F:'f',tau:'f',J:'f',v:'v',omega:'v',Omega:'v',g:'a',a:'a'},g0=9.8,n1=x=>(+x).toFixed(1),abs=Math.abs,sq=Math.sqrt,{sin,cos,hypot,exp}=Math;
const sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+abs(x).toFixed(n);
const pl=(f,a,b,c,n=90,st='')=>{let d='';for(let i=0;i<=n;i++)d+=(i?'L':'M')+f(a+(b-a)*i/n).map(n1).join(' ');return`<path d="${d}" class="${c}" style="fill:none;${st}"/>`};
const poly=(P,st)=>`<path d="M${P.map(p=>p.map(n1).join(' ')).join('L')}z" style="${st}"/>`;
const ring=(x,y,r,c='gl')=>`<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" class="${c}" style="fill:none"/>`,disc=(x,y,r,st)=>`<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" style="${st}"/>`,rect=(x,y,w,h,st)=>`<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0,w))}" height="${n1(h)}" style="${st}"/>`,ell=(x,y,a,b,st,c='')=>`<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(a)}" ry="${n1(b)}" class="${c}" style="${st}"/>`;
const GF='fill:var(--x);opacity:.25',MET='fill:light-dark(#c9d6dc,#46555f);stroke:var(--ink);stroke-width:2',RED='fill:light-dark(#cf3222,#ff8a78)',ORG='fill:light-dark(#d9730d,#ffb067)';
const spin=(x,y,r,q,n=3)=>[...Array(n)].map((_,i)=>{const a=q+i*PI/n;return seg2(n1(x-r*cos(a)),n1(y+r*sin(a)),n1(x+r*cos(a)),n1(y-r*sin(a)),'gl thin')}).join('');
// 出紙面 ⊙、入紙面 ⊗
const out=(x,y,s,r=11)=>s?ring(x,y,r,'ln x')+(s>0?`<circle cx="${n1(x)}" cy="${n1(y)}" r="3.500" style="fill:var(--x)"/>`:seg2(n1(x-r*.7),n1(y-r*.7),n1(x+r*.7),n1(y+r*.7),'ln x')+seg2(n1(x-r*.7),n1(y+r*.7),n1(x+r*.7),n1(y-r*.7),'ln x')):'';
// 書的三個角速度：RK4
const EI=[293,580,865],EU={};
const eul=k=>EU[k]??=(()=>{let w=[.12,.12,.12],P=[];w[k]=12;const f=w=>[(EI[1]-EI[2])*w[1]*w[2]/EI[0],(EI[2]-EI[0])*w[2]*w[0]/EI[1],(EI[0]-EI[1])*w[0]*w[1]/EI[2]],h=.005,ad=(a,b,c)=>a.map((x,i)=>x+b[i]*c);for(let i=0;i<=600;i++){P.push(w);const a=f(w),b=f(ad(w,a,h/2)),c=f(ad(w,b,h/2)),d=f(ad(w,c,h));w=w.map((x,j)=>x+h/6*(a[j]+2*b[j]+2*c[j]+d[j]))}return P})();
Object.assign(SIMS,{
crs:{side:1,cmp:1,still:1,hue:HW,h:290,ctl:[{k:'q',n:'由 A 轉到 B 的角度 φ',u:'°',min:0,max:360,step:10,v:60},{k:'b',n:'B 的長度',u:'',min:1,max:4,step:.5,v:3,fmt:x=>x.toFixed(1)}],
 draw(s){const q=rad(s.q),k=30,O=[140,148],A=[O[0]+4*k,O[1]],B=[O[0]+s.b*k*cos(q),O[1]-s.b*k*sin(q)],C=[A[0]+B[0]-O[0],B[1]],z=4*s.b*sin(q),d=abs(z)<.01?0:Math.sign(z);
  let g=(d?poly([O,A,C,B],GF):'')+(d?seg2(n1(A[0]),n1(A[1]),n1(C[0]),n1(C[1]))+seg2(n1(B[0]),n1(B[1]),n1(C[0]),n1(C[1])):'')+arr(...O,...A,'dkl')+arr(...O,...B,'dkl')+T(A[0]+12,A[1]+(d>0?18:-8),'A','bd')+T(n1(O[0]+(s.b*k+15)*cos(q)),n1(O[1]-(s.b*k+15)*sin(q)+5+(s.q%360===0?-14:0)),'B','bd')+ball(...O,4,'dk');
  g+=out(40,40,d,14)+T(62,46,d>0?'穿出畫面':d<0?'穿入畫面':'外積是零','sm','start');
  return{svg:g,out:[['外積的大小（面積）',f1(abs(z)),'AB\\sin\\phi'],['z 分量',sg(+z.toFixed(1)||0),'A_xB_y-A_yB_x']],say:!d?'兩個向量在同一直線上，圍不出面積。':abs(abs(z)-4*s.b)<.01?'互相垂直，面積最大。':d>0?'由 A 逆時針轉到 B，拇指朝向你。':'φ 超過 180°，由 A 順時針轉到 B 比較近，方向反過來。'}}},
lpr:{side:1,cmp:1,still:1,hue:HW,h:290,ctl:[{k:'t',n:'時間 t',u:'s',min:0,max:2.45,step:.05,v:1.2,fmt:x=>x.toFixed(2)+' s'}],
 draw(s){const t=s.t,X=x=>30+x*7.6,Y=y=>122-y*11.5,p=t=>[X(16*t),Y(12*t-4.9*t*t)],P=p(t),v=12-9.8*t,L=15.68*t*t,x=16*t,Tx=t=>46+t*116,Yl=l=>262-l*.95;
  let Q=[[30,122]];for(let i=0;i<=30;i++)Q.push(p(t*i/30));let g=seg2(14,122,346,122,'gl')+poly(Q,GF)+pl(p,0,2.449,'gl dash')+seg2(30,122,...P.map(n1),'gl')+ball(30,122,4,'dk')+T(30,140,'原點','sm')+disc(...P,8,FB)+arr(...P,P[0]+16*1.9,P[1]-v*1.9,'v')+arr(...P,P[0],P[1]+40,'f')+T(P[0]+(x>34?-8:16),P[1]+30,'地球給','sm cf',x>34?'end':'start');
  g+=arr(46,262,346,262,'dkl')+arr(46,262,46,158,'dkl')+T(56,166,'順時針的角動量','sm','start')+T(346,281,'時間 t（s）','sm','end')+[1,2].map(q=>T(Tx(q),280,q,'sm')).join('')+T(41,Yl(94)+5,'94','sm','end')+pl(t=>[Tx(t),Yl(15.68*t*t)],0,2.449,'ln x')+seg2(Tx(t),262,Tx(t),Yl(L))+ball(Tx(t),Yl(L),6,'dk');
  return{svg:g,out:[['重力的力矩 τ',f1(.2*g0*x)+' N·m','mgx'],['角動量 L',f1(L)+' kg·m²/s','\\frac{1}{2}mgv_xt^2']],say:!t?'剛拋出時通過原點，角動量是零。':abs(t-1.2)<.06?'接近最高點，速度水平，角動量是動量乘以高度。':t<1.2?'球離原點的水平距離變大，力矩跟著變大。':'力矩繼續增加，L 對時間的曲線愈來愈陡。'}}},
sys:{side:1,cmp:1,still:1,hue:HW,h:290,ctl:[{k:'b',n:'原點在質心路徑的下方',u:'m',min:-.6,max:1.2,step:.1,v:.8,fmt:x=>sg(+x.toFixed(1)||0)+' m'},{k:'w',n:'逆時針的角速度',u:'rad/s',min:0,max:15,step:1,v:5}],
 draw(s){const a=-3*s.b,c=.16*s.w,L=a+c,O=[70,98+s.b*80],C=[210,98],q=.7,d=36,X=v=>190+v*36;
  let g=seg2(10,98,350,98)+seg2(n1(C[0]-d*cos(q)),n1(C[1]+d*sin(q)),n1(C[0]+d*cos(q)),n1(C[1]-d*sin(q)),'gl')+disc(C[0]-d*cos(q),C[1]+d*sin(q),10,RED)+disc(C[0]+d*cos(q),C[1]-d*sin(q),10,RED)+ball(...C,4,'dk')+arr(...C,C[0]+66,C[1],'v')+arr(...O,...C,'dkl')+ball(...O.map(n1),6,'b2')+T(O[0]-10,O[1]+5,'原點','sm','end');
  if(s.w)g+=`<path d="M${C[0]+52} 70A60 60 0 0 0 ${C[0]+16} 41" class="ln v"/><path d="M${C[0]+4} 38l13 -4l-3 13z" class="hd v"/>`;
  const bar=(y,v,n,st)=>T(66,y+14,n,'sm','end')+rect(Math.min(190,X(v)),y,abs(v)*36,20,st);
  g+='<g transform="translate(0 6)">'+seg2(190,196,190,274,'gl')+bar(200,a,'質心','fill:var(--v)')+bar(225,c,'繞質心',ORG)+bar(250,L,'總和','fill:var(--x)')+T(72,192,'順時針','sm','start')+T(350,192,'逆時針','sm','end')+'</g>';
  return{svg:g,out:[['質心那一份',sg(+a.toFixed(2)||0,2)+' kg·m²/s','\\vec{r}_{cm}\\times\\vec{P}'],['繞質心那一份',c.toFixed(2)+' kg·m²/s','I_{cm}\\omega'],['總角動量 L',sg(+L.toFixed(2)||0,2)+' kg·m²/s']],say:abs(L)<.11?'兩份幾乎抵消，總角動量接近零。':abs(s.b)<.05?'原點在質心的路徑上，只剩繞質心的那一份。':'移動原點，只有藍色那一份會改變。'}}},
whl:{side:1,cmp:1,still:1,hue:HW,h:290,seg:{k:'o',v:'s',o:[['s','輪緣側面接觸'],['c','同軸貼合']]},ctl:[{k:'t',n:'接觸的時間 t',u:'s',min:0,max:3,step:.1,v:1}],
 draw(s){const S=s.o==='s',u=t=>Math.min(1,t/2),a=t=>S?60-30*u(t):60-48*u(t),b=t=>S?-15*u(t):12*u(t),L=t=>.02*a(t)+.08*b(t),t=s.t,X=t=>50+t*92,Y=w=>232-w*1.3,int=f=>{let z=0;for(let i=0;i<40;i++)z+=f(t*(i+.5)/40)*t/40;return z*.12};
  let g=S?ring(150,60,24)+spin(150,60,24,int(a))+ring(222,60,48)+spin(222,60,48,int(b))+ball(150,60,4,'dk')+ball(222,60,4,'dk')+T(112,64,'甲','bd')+T(286,64,'乙','bd'):ring(180,60,48)+spin(180,60,48,int(b))+disc(180,60,24,'fill:light-dark(#fff8e0,#24333d)')+ring(180,60,24)+spin(180,60,24,int(a))+ball(180,60,4,'dk')+T(116,64,'甲在上，','sm','end')+T(244,64,'乙在下','sm','start');
  g+=arr(50,232,346,232,'dkl')+arr(50,260,50,132,'dkl')+T(60,140,'角速度 ω（rad/s）','sm','start')+T(346,S?224:250,'時間 t（s）','sm','end')+T(44,Y(60)+5,'60','sm','end')+T(44,237,'0','sm','end')+[1,2].map(q=>T(X(q),S?224:250,q,'sm')).join('')+[a,b].map((f,i)=>`<path d="M${X(0)} ${Y(f(0))}L${X(2)} ${Y(f(2))}H${X(3)}" class="ln ${i?'':'v'}" style="fill:none;${i?'stroke:light-dark(#d9730d,#ffb067)':''}"/>`).join('')+ball(X(t),Y(a(t)),6,'b1')+ball(X(t),Y(b(t)),6,'b2')+T(X(2.7),Y(a(3))-10,'甲','sm')+T(X(2.7),S?Y(b(3))+20:Y(12)+18,S?'乙':'','sm');
  return{svg:g,out:[['甲的角速度',f1(a(t),0)+' rad/s'],['乙的角速度',sg(+b(t).toFixed(0)||0,0)+' rad/s'],['總角動量 L',sg(+L(t).toFixed(2)||0,2)+' kg·m²/s','I_1\\omega_1+I_2\\omega_2']],say:t<2?(S?'還在打滑。軸承擋住輪子，總角動量一直改變。':'還在打滑，但是總角動量一直是 1.20。'):(S?'輪緣的速率相同，不再打滑。總角動量連正負號都變了。':'一起以 12 rad/s 轉動，總角動量仍然是 1.20。')}}},
tub:{side:1,cmp:1,still:1,hue:HW,h:290,ctl:[{k:'r',n:'小球離軸的距離 r',u:'m',min:.1,max:.5,step:.02,v:.3,fmt:x=>x.toFixed(2)+' m'}],
 draw(s){const m=.2,w=r=>.62/(.06+m*r*r),vr=r=>sq(Math.max(0,2*(3.1-.31*w(r))/m)),r=s.r,k=220;let q=0;for(let i=0,x=.1,h=(r-.1)/200;i<200&&r>.1;i++){const y=.1+h*(i+.5);q+=w(y)/vr(y)*h}q+=.0;const O=[180,140],e=[cos(q),-sin(q)],n=[-sin(q),-cos(q)],B=[O[0]+e[0]*r*k,O[1]+e[1]*r*k],R=.5*k;
  const path=(()=>{let d=`M${n1(O[0]+22)} ${O[1]}`,a=0;for(let i=0,h=(r-.1)/200;i<200&&r>.1;i++){const y=.1+h*(i+.5);a+=w(y)/vr(y)*h;const z=.1+h*(i+1);d+=`L${n1(O[0]+z*k*cos(a))} ${n1(O[1]-z*k*sin(a))}`}return d})();
  let g=ring(...O,R,'gl dash')+`<g transform="translate(${O}) rotate(${n1(-q*180/PI)})"><rect x="${-R}" y="-11" width="${2*R}" height="22" style="fill:light-dark(#dfe7ea,#3a4850);stroke:var(--ink);stroke-width:2"/></g>`+`<path d="${path}" class="ln x" style="fill:none;stroke-dasharray:3 5"/>`+ball(...O,5,'dk')+disc(...B,9,RED)+arr(B[0],B[1],B[0]+n[0]*r*w(r)*15,B[1]+n[1]*r*w(r)*15,'v')+(vr(r)>.1?arr(B[0],B[1],B[0]+e[0]*vr(r)*15,B[1]+e[1]*vr(r)*15,'v'):'');
  return{svg:`<clipPath id="am-tb"><rect width="360" height="290"/></clipPath><g clip-path="url(#am-tb)">${g}</g>`,out:[['角速度 ω',f1(w(r))+' rad/s','\\frac{L}{I+mr^2}'],['沿管子的速率',f1(vr(r))+' m/s'],['轉動的動能',(.31*w(r)).toFixed(2)+' J','\\frac{L^2}{2(I+mr^2)}'],['沿管子的動能',(3.1-.31*w(r)).toFixed(2)+' J']],say:r<.11?'剛放開，小球還沒有往外的速度。':r>.49?'到達管口。綠線是小球在地面看來走過的路徑。':'兩份動能加起來一直是 3.10 J。'}}},
dor:{side:1,cmp:1,still:1,hue:HW,h:270,ctl:[{k:'x',n:'打中的位置離門軸',u:'m',min:.05,max:.9,step:.05,v:.8,fmt:x=>x.toFixed(2)+' m'}],
 draw(s){const x=s.x,w=3*x/3.24,P=5*x,H=P-3,O=[50,150],k=290,X=O[0]+x*k,z=17;
  let g=`<rect x="${O[0]}" y="${O[1]-7}" width="${.9*k}" height="14" rx="3" style="${FB}"/>`+ball(...O,8,'dk')+T(O[0]-6,O[1]+28,'門軸','sm')+arr(X,O[1]+7+3*z,X,O[1]+7,'f')+gv(X,O[1]+7+3*z,Math.max(110,Math.min(300,X)),236,'子彈給 3.0 N·s','middle')+T(O[0]+.45*k,O[1]+26,'質心','sm')+ball(O[0]+.45*k,O[1],4,'dk');
  if(abs(H)>.06)g+=arr(O[0],O[1],O[0],O[1]-H*z*1.4,'f')+gv(O[0],O[1]-H*z*1.4,130,H>0?72:210,'門軸給','middle');
  g+=arr(O[0]+.45*k,O[1]-12,O[0]+.45*k,O[1]-12-P*z*.8,'v')+T(O[0]+.45*k+10,Math.max(24,O[1]-12-P*z*.8),'門的動量','sm','start');
  return{svg:g,out:[['門的角速度 ω',w.toFixed(2)+' rad/s','\\frac{Jx}{I}'],['門的動量',f1(P,2)+' N·s','M\\frac{w}{2}\\omega'],['門軸給的衝量',abs(H)<.06?'0':abs(H).toFixed(2)+' N·s，'+(H>0?'和子彈同方向':'和子彈反方向')]],say:abs(H)<.06?'打在 0.60 m，門寬的三分之二，門軸不必出力。':H>0?'打得比較遠，門軸要往前拉，門才不會脫離。':'打得比較近，門軸要擋住門。'}}},
dmb:{side:1,cmp:1,still:1,hue:HW,h:290,ctl:[{k:'q',n:'桿子和軸的夾角 θ',u:'°',min:0,max:90,step:5,v:60}],
 draw(s){const q=rad(s.q),O=[150,150],d=92,e=[sin(q),-cos(q)],L=4*sin(q),n=[-cos(q),-sin(q)],z=27,U=[O[0]+n[0]*L*z,O[1]+n[1]*L*z],Lp=L*cos(q),t=100*Lp;
  let g=seg2(150,14,150,276,'gl')+seg2(n1(O[0]-e[0]*d),n1(O[1]-e[1]*d),n1(O[0]+e[0]*d),n1(O[1]+e[1]*d),'gl')+disc(O[0]+e[0]*d,O[1]+e[1]*d,13,RED)+disc(O[0]-e[0]*d,O[1]-e[1]*d,13,RED)+rect(138,22,24,12,MET)+rect(138,258,24,12,MET)+ball(...O,4,'dk');
  if(L>.2){g+=(Lp>.1?ell(150,U[1],Lp*z,Lp*z*.24,'fill:none','gl dash'):'')+arr(...O,...U,'x')}
  g+=`<path d="M274 60A26 8 0 1 0 300 66" class="ln v"/><path d="M308 60l-12 0l5 12z" class="hd v"/>`+T(286,94,'角速度 ω','sm')+T(286,150,'綠：角動量','sm')+T(170,33,'軸承','sm','start');
  return{svg:g,out:[['角動量 L',L.toFixed(1)+' kg·m²/s','2md^2\\omega\\sin\\theta'],['垂直軸的分量',Lp.toFixed(1)+' kg·m²/s','L\\cos\\theta'],['軸承要給的力矩',f1(t,0)+' N·m','\\omega L_{\\perp}']],say:s.q===90?'桿子和軸垂直，左右對稱，角動量沿著軸，不需要力矩。':!s.q?'兩顆球都在軸上，沒有角動量。':s.q===45?'45° 需要的力矩最大。':'角動量垂直桿子，尖端繞著軸畫圓，軸承會搖晃。'}}},
gyr:{side:1,cmp:1,still:1,hue:HW,h:300,ctl:[{k:'w',n:'自轉的角速度 ω',u:'rad/s',min:80,max:400,step:20,v:200},{k:'q',n:'軸的斜角 θ',u:'°',min:5,max:50,step:5,v:25},{k:'t',n:'時間 t',u:'s',min:0,max:2,step:.05,v:0,fmt:x=>x.toFixed(2)+' s'}],
 draw(s){const I=3.125e-5,Om=.0294/I/s.w,q=rad(s.q),a=Om*s.t,O=[170,246],D=[sin(q)*cos(a),sin(q)*sin(a),cos(q)],pr=(v)=>[O[0]+v[0],O[1]-v[2]*.96-v[1]*.28],pt=l=>pr(D.map(x=>x*l)),C=pt(100),E=pt(200);
  const u=[cos(q)*cos(a),cos(q)*sin(a),-sin(q)],w=[-sin(a),cos(a),0];let P=[];for(let i=0;i<40;i++){const f=i/40*2*PI;P.push(pr([0,1,2].map(j=>D[j]*100+44*(u[j]*cos(f)+w[j]*sin(f)))))}
  let g=ell(O[0],O[1]+4,120,22,'fill:light-dark(#d8b98a,#5a4a34)')+ell(O[0],O[1]-200*cos(q)*.96,200*sin(q),200*sin(q)*.28,'fill:none','gl dash')+seg2(170,20,170,246)+seg2(...O,...C.map(n1),'gl')+poly(P,FB)+arr(...C,...E,'x')+T(n1(E[0]+(E[0]<170?-10:10)),n1(E[1]+4),'L','bd cx',E[0]<170?'end':'start');
  g+=arr(...C,C[0],C[1]+44,'f')+arr(...O,O[0],O[1]-44,'f')+gv(C[0],C[1]+44,C[0]<170?70:290,214,'地球給','middle')+gv(O[0],O[1]-44,C[0]<170?270:70,190,'桌面給','middle');
  return{svg:g,out:[['進動的角速度 Ω',Om.toFixed(1)+' rad/s','\\frac{mgr}{I\\omega}'],['重力的力矩 τ',(.0294*sin(q)*1e3).toFixed(1)+'×10⁻³ N·m','mgr\\sin\\theta'],['已經轉過',f1(a/2/PI,2)+' 圈']],say:s.w<=120?'自轉慢，進動快。再慢下去就會開始搖晃。':s.t?'軸的尖端沿著水平的圓前進，沒有往下掉。':'改變斜角，力矩會變，進動的角速度不變。'}}},
fly:{side:1,cmp:1,still:1,hue:HW,h:290,seg:{k:'o',v:'l',o:[['l','左轉'],['r','右轉']]},ctl:[{k:'w',n:'轉彎的角速度 Ω',u:'rad/s',min:0,max:.6,step:.05,v:.3,fmt:x=>x.toFixed(2)+' rad/s'}],
 draw(s){const S=s.o==='l'?1:-1,q=s.w*1.1*S,O=[110,214],l=122,A=[O[0],O[1]-l],B=[O[0]-l*sin(q),O[1]-l*cos(q)],t=2304*s.w,tl=-s.w*30*1;
  let g=`<g transform="translate(110 214)" style="${MET}"><path d="M-7 -44h14l5 70h-24zM-62 -14h124v18h-124zM-24 34h48v10h-48z"/><path d="M-26 -48h52" class="gl"/></g>`+arr(...O,...A,'x')+T(A[0]+(S>0?10:-10),A[1]+6,'原來的 L','sm cx',S>0?'start':'end');
  if(s.w)g+=arr(...O,...B,'x')+arr(...A,...B,'ln x f')+T(110,64,'角動量的變化','sm')+T(110,18,'由上往下看','sm');else g+=T(110,18,'由上往下看','sm');
  g+=T(282,96,'由左側看','sm')+`<g transform="translate(284 170) rotate(${n1(s.w?S*(6+s.w*22):0)})"><path d="M-52 -6Q0 -20 50 -4V8H-46zM40 -4l14 -24h8l-2 34z" style="${MET}"/><path d="M-56 -28V30" class="gl"/></g>`+seg2(222,170,346,170)+(s.w?arr(222,170,222,170-S*(20+s.w*40),'f'):'')+T(282,238,s.w?(S>0?'機頭往上抬':'機頭往下沉'):'機頭保持水平','bd');
  return{svg:g,out:[['螺旋槳的角動量 L','2300 kg·m²/s','I\\omega'],['螺旋槳給機身的力矩',f1(t,0)+' N·m','\\tau=\\Omega L']],say:!s.w?'直線飛行，角動量的方向不變，沒有額外的力矩。':S>0?'角動量的變化指向左邊，螺旋槳反過來把機頭往上推。':'角動量的變化指向右邊，機頭被往下壓。'}}},
rkt2:{side:1,cmp:1,still:1,hue:HW,h:280,seg:{k:'o',v:'2',o:[['1','沿長邊'],['2','沿寬邊'],['3','垂直封面']]},ctl:[{k:'t',n:'時間 t',u:'s',min:0,max:3,step:.05,v:.6,fmt:x=>x.toFixed(2)+' s'}],
 draw(s){const k=+s.o-1,P=eul(k),X=t=>46+t*98,Y=w=>146-w*7,C=['light-dark(#0c7a55,#5fd0a0)','light-dark(#2456c8,#7db8ff)','light-dark(#cf3222,#ff8a78)'],N=['沿長邊','沿寬邊','垂直封面'],i=Math.round(s.t/.005),w=P[i];
  let g=arr(46,146,352,146,'dkl')+arr(46,250,46,24,'dkl')+T(56,22,'三個方向的角速度（rad/s）','sm','start')+T(40,Y(12)+5,'12','sm','end')+T(40,Y(-12)+5,'−12','sm','end')+[1,2,3].map(q=>T(X(q),164,q+' s','sm')).join('');
  [0,1,2].forEach(j=>{g+=`<path d="${P.filter((_,m)=>m%4===0).map((p,m)=>(m?'L':'M')+n1(X(m*.02))+' '+n1(Y(p[j]))).join('')}" class="ln" style="fill:none;stroke:${C[j]};stroke-width:2.4"/>`+disc(X(s.t),Y(w[j]),5,'fill:'+C[j])+disc(70+j*100,266,6,'fill:'+C[j])+T(80+j*100,271,N[j],'sm','start')});g+=seg2(X(s.t),40,X(s.t),250);
  return{svg:g,out:N.map((n,j)=>[n,sg(+w[j].toFixed(1)||0)+' rad/s']),say:k!==1?'偏差只會小幅來回，不會變大，這條軸是穩定的。':s.t<.4?'偏差正在以指數變大，但是還看不出來。':w[1]<0?'主要的角速度變成負的，書已經翻身了。':'偏差變得很大，書開始翻身。'}}}
});
}
