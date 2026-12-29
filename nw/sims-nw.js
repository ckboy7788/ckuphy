// 牛頓運動定律的互動圖。載入後併進 SIMS。力紫、速度藍、加速度紅
{
const HW={nf:1,F:'f',T:'f',N:'f',f:'f',v:'v',a:'a',g:'a'},g0=9.8,n1=x=>(+x).toFixed(1),abs=Math.abs,sq=Math.sqrt,{sin,cos,tan,hypot,exp}=Math;
const sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+abs(x).toFixed(n);
const pl=(f,a,b,c,n=90,st='')=>{let d='';for(let i=0;i<=n;i++)d+=(i?'L':'M')+f(a+(b-a)*i/n).map(n1).join(' ');return`<path d="${d}" class="${c}" style="fill:none;${st}"/>`};
const clip=(id,x,y,w,h,g)=>`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${g}</g>`;
const box=(x,y,w,h,c='b1',q=0)=>`<rect x="${n1(-w/2)}" y="${n1(-h)}" width="${w}" height="${h}" rx="3" ${c==='fb'?`style="${FB}"`:`class="${c}"`} transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(q)})"/>`;
const ring=(x,y,r,c='gl')=>`<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" class="${c}" style="fill:none"/>`;
// 三種落下的物體：終端速度
const OB={rain:['雨滴',8.1],ball:['棒球',37.5],man:['跳傘的人',43]};
// 棒球 k＝0.0070 m⁻¹；st 每一步的 (x,y)
const K=.007,fly=(q,h,m=0)=>{let x=0,y=0,vx=40*cos(q),vy=40*sin(q),P=[[0,0]],t=0;while(y>=0&&t<9){const v=hypot(vx,vy),ax=-K*v*vx,ay=-g0-K*v*vy;if(m){const ux=vx+ax*h/2,uy=vy+ay*h/2,u=hypot(ux,uy);x+=ux*h;y+=uy*h;vx-=K*u*ux*h;vy-=(g0+K*u*uy)*h}else{x+=vx*h;y+=vy*h;vx+=ax*h;vy+=ay*h}t+=h;P.push([x,y])}const[a,b]=P.slice(-2);return{P,R:a[0]+(b[0]-a[0])*a[1]/(a[1]-b[1]),t}},FC={};
const ex=q=>FC[q]??=fly(rad(q),.01,1);
Object.assign(SIMS,{
frm:{side:1,cmp:1,still:1,hue:HW,h:250,seg:{k:'m',v:'g',o:[['g','站在地面看'],['c','坐在公車上看']]},ctl:[{k:'t',n:'時間 t',u:'s',min:0,max:2,step:.1,v:1},{k:'A',n:'公車的加速度 A',u:'m/s²',min:0,max:2,step:.5,v:1.5}],
 draw(s){const {t,A}=s,k=28,d=.5*A*t*t*k,gr=s.m==='g',bx=gr?20+d:70,w=218,cx=gr?210:260-d,gx=gr?0:-d;let g=seg2(0,210,360,210,'gl');
  for(let i=0;i<5;i++){const p=30+i*86+gx;if(p>-14&&p<356)g+=`<path d="M${n1(p)} 210v-150" class="gl thin" stroke-dasharray="2 5"/>`}
  g+=`<rect x="${n1(bx)}" y="86" width="${w}" height="104" rx="12" class="gl" style="fill:none;stroke-width:4"/>`+[0,1,2].map(i=>`<rect x="${n1(bx+18+i*64)}" y="98" width="50" height="30" rx="4" class="gl thin" style="fill:none"/>`).join('')+ball(bx+46,200,11,'dk')+ball(bx+w-46,200,11,'dk')+box(cx,188,26,24,'b1');
  if(A){if(gr)g+=arr(bx+w/2-A*16,70,bx+w/2+A*16,70,'a')+T(bx+w/2,56,'公車的加速度','sm');else g+=arr(cx,150,cx-A*26,150,'a')}
  return{svg:g,out:[['箱子受的水平合力','0 N'],[gr?'箱子的加速度':'看到箱子的加速度',gr?'0 m/s²':sg(-A)+' m/s²',gr?'':"a'=-A"]],say:!A?'公車等速，兩個人都看到箱子沒有加速度，都是慣性參考系。':gr?'箱子留在原地，是公車往前走了。第一定律成立。':'沒有人推箱子，它卻往後加速。這裡不是慣性參考系。'}}},
inc:{side:1,cmp:1,still:1,hue:HW,h:280,ctl:[{k:'m',n:'吊著的質量 m₂',u:'kg',min:.2,max:3,step:.1,v:1.6},{k:'q',n:'斜角 θ',u:'°',min:0,max:60,step:5,v:30}],
 draw(s){const m1=2,m2=s.m,q=rad(s.q),a=(m2-m1*sin(q))*g0/(m1+m2),F=m2*(g0-a),B=[250,96],L=205,p0=[B[0]-L*cos(q),B[1]+L*sin(q)],P=[B[0]-122*cos(q),B[1]+122*sin(q)],n=[-sin(q),-cos(q)],e=[cos(q),-sin(q)],z=2.5,c=[P[0]+n[0]*14,P[1]+n[1]*14];
  let g=`<path d="M${n1(p0[0])} ${n1(p0[1])}L${B[0]} ${B[1]}V${n1(Math.max(p0[1],B[1]+14))}${s.q?'':'H'+n1(p0[0])}z" class="gl"/>`+ring(B[0]+8,B[1]-12,12)+box(P[0],P[1],42,28,'fb',-s.q);
  const h=[B[0]+20,150+m2*4];g+=seg2(n1(c[0]+e[0]*21),n1(c[1]+e[1]*21),n1(B[0]+8+n[0]*12),n1(B[1]-12+n[1]*12),'gl thin')+seg2(h[0],B[1]-12,h[0],h[1],'gl thin')+g2(box(h[0],h[1]+24+m2*3,26+m2*3,24+m2*3,'fb'));
  g+=arr(...c,c[0]+e[0]*F*z,c[1]+e[1]*F*z,'f')+arr(...c,c[0],c[1]+m1*g0*z,'f')+arr(...c,c[0]+n[0]*m1*g0*cos(q)*z,c[1]+n[1]*m1*g0*cos(q)*z,'f');const N=m1*g0*cos(q)*z,A=[c[0]+n[0]*N,c[1]+n[1]*N],D=c[1]+m1*g0*z,E=[c[0]+e[0]*F*z,c[1]+e[1]*F*z],w=h[1]+12,U=w-F*z,V=w+m2*g0*z,G=Math.max(V,w+12);
  g+=gv(...A,46,A[1],'斜面給','end')+gv(c[0],D,46,D,'地球給','end')+gv(...E,186,22,'繩子給','middle')+g2(arr(h[0],w,h[0],U,'f')+arr(h[0],w,h[0],V,'f')+gv(h[0],U,304,Math.min(U,w-10),'繩子給')+gv(h[0],V,304,G,'地球給'));
  if(abs(a)>.15){const l=Math.min(46,10+abs(a)*5)*Math.sign(a);g+=arr(326,62-l/2,326,62+l/2,'a')+T(320,67,'a','bd','end')}
  return{svg:g,out:[['加速度 a（m₂ 向下為正）',sg(+a.toFixed(2)||0,2)+' m/s²','a=\\frac{m_2-m_1\\sin\\theta}{m_1+m_2}g'],['張力 T',f1(F)+' N','T=m_2(g-a)'],['m₂ 的重量',f1(m2*g0)+' N']],say:abs(a)<.12?'幾乎平衡，張力和 m₂ 的重量相同。':a>0?'m₂ 向下加速，張力比它的重量小。':'a 是負的，m₂ 其實向上加速，張力比它的重量大。'}}},
drg:{side:1,cmp:1,still:1,hue:HW,h:370,ctl:[{k:'q',n:'繩子的角度 θ',u:'°',min:0,max:80,step:1,v:10,pm:1},{k:'u',n:'靜摩擦係數 μₛ',u:'',min:.2,max:1,step:.1,v:.5,fmt:x=>x.toFixed(1)}],
 draw(s){const W=200,F=d=>s.u*W/(cos(rad(d))+s.u*sin(rad(d))),q=rad(s.q),f=F(s.q),N=W-f*sin(q),z=.3,x=150,y=104;
  let g=seg2(14,y,346,y,'gl')+box(x,y,64,46,'fb'),tx=x+32+f*z*cos(q),ty=y-30-f*z*sin(q),fx=x-32-s.u*N*z;
  g+=arr(x+32,y-30,tx,ty,'f')+arr(x-32,y-4,fx,y-4,'f')+arr(x-8,y,x-8,y-N*z,'f')+arr(x+8,y-23,x+8,y-23+W*z,'f')+gv(tx,ty,270,ty,'繩子給 F')+gv(fx,y-4,64,y-22,'地面給 f','end')+gv(x-8,y-N*z,64,Math.min(64,y-N*z),'地面給 N','end')+gv(x+8,y-23+W*z,270,y+30,'地球給 mg');
  const X=d=>46+d*3.6,Y=v=>302-v*.68;g+='<g transform="translate(0 40)">'+arr(46,302,352,302,'dkl')+arr(46,302,46,146,'dkl')+T(56,157,'需要的拉力 F（N）','sm','start')+T(350,322,'角度 θ','sm','end')+[0,30,60].map(d=>T(X(d),320,d+'°','sm')).join('')+[100,200].map(v=>T(40,Y(v)+5,v,'sm','end')).join('')+clip('nw-dr',40,162,312,142,pl(d=>[X(d),Y(F(d))],0,80,'ln f'))+seg2(X(s.q),302,X(s.q),Y(f))+ball(X(s.q),Y(f),6,'dk')+'</g>';
  const b=Math.atan(s.u)*180/PI;return{svg:g,out:[['需要的拉力 F',f1(f,0)+' N','F=\\frac{\\mu mg}{\\cos\\theta+\\mu\\sin\\theta}'],['正向力 N',f1(N,0)+' N','N=mg-F\\sin\\theta'],['最省力的角度',f1(b,0)+'°','\\tan\\theta=\\mu']],say:abs(s.q-b)<1?'這是最省力的角度，曲線在這裡最低。':s.q<b?'再往上拉一點，正向力變小，會更省力。':'拉得太斜，水平的分量不夠，反而更費力。'}}},
lin:{side:1,cmp:1,still:1,hue:HW,h:280,ctl:[{k:'t',n:'經過的時間 t',u:'τ',min:0,max:5,step:.1,v:1,fmt:x=>x.toFixed(1)+' τ'},{k:'u',n:'向下的初速',u:'',min:0,max:2,step:.1,v:0,fmt:x=>x.toFixed(1)+' vₜ'}],
 draw(s){const V=t=>1+(s.u-1)*exp(-t),X=t=>44+t*48,Y=v=>248-v*102,v=V(s.t);let g=arr(44,248,298,248,'dkl')+arr(44,248,44,16,'dkl')+T(54,25,'速度 v','sm','start')+T(296,268,'時間 t','sm','end')+[1,2,3,4].map(i=>T(X(i),266,i+'τ','sm')).join('')+seg2(44,Y(1),290,Y(1))+T(38,Y(1)+5,'vₜ','sm','end')+pl(t=>[X(t),Y(V(t))],0,5,'ln v')+seg2(X(s.t),248,X(s.t),Y(v))+ball(X(s.t),Y(v),6,'b1');
  g+=`<circle cx="328" cy="140" r="12" style="${FB}"/>`+arr(328,140,328,140+58,'f')+(v>.04?arr(328,140,328,140-58*v,'f'):'')+T(328,215,'地球給','sm cf')+T(328,232,'重力','sm cf')+(v>.04?T(322,Math.max(14,140-58*v-8),'空氣給阻力','sm cf'):'');
  return{svg:g,out:[['速度 v',v.toFixed(2)+' vₜ','v_t+(v_0-v_t)e^{-t/\\tau}'],['加速度 a',sg(+(1-v).toFixed(2)||0,2)+' g','a=g-\\frac{b}{m}v']],say:abs(v-1)<.01?'阻力和重力抵消，速度不再改變。':v<1?'重力比阻力大，物體加速，但是加速度愈來愈小。':'阻力比重力大，物體減速，最後還是趨近終端速度。'}}},
quad:{side:1,cmp:1,still:1,hue:HW,h:270,seg:{k:'o',v:'rain',o:[['rain','雨滴'],['ball','棒球'],['man','跳傘的人']]},ctl:[{k:'t',n:'落下的時間 t',u:'s',min:0,max:10,step:.2,v:1}],
 draw(s){const[n,vt]=OB[s.o],V=t=>vt*Math.tanh(g0*t/vt),Xx=t=>vt*vt/g0*Math.log(Math.cosh(g0*t/vt)),X=t=>50+t*29,Y=v=>236-v*4,t=s.t,v=V(t);
  let g=arr(50,236,352,236,'dkl')+arr(50,236,50,14,'dkl')+T(60,24,'速率 v（m/s）','sm','start')+T(352,256,'時間 t（s）','sm','end')+[2,4,6].map(i=>T(X(i),254,i,'sm')).join('')+[20,40].map(q=>T(44,Y(q)+5,q,'sm','end')).join('')+clip('nw-qd',50,30,304,208,pl(q=>[X(q),Y(g0*q)],0,10,'gl dash',2)+pl(q=>[X(q),Y(V(q))],0,10,'ln v'))+seg2(X(t),236,X(t),Y(v))+ball(X(t),Y(v),6,'b1');
  return{svg:g,out:[['速率 v',f1(v)+' m/s'],['沒有空氣時',f1(g0*t)+' m/s','v=gt'],['落下的距離',f1(Xx(t),v*t>99?0:1)+' m'],['終端速度',f1(vt)+' m/s','v_t=\\sqrt{\\frac{2mg}{C\\rho A}}']],say:v>.99*vt?n+'已經到達終端速度。':v>.9*g0*t?'速率還小，不計阻力的誤差在 10% 以內。':'阻力已經很明顯，兩條線分開了。'}}},
num:{side:1,cmp:1,still:1,hue:HW,h:260,ctl:[{k:'h',n:'時間間隔 Δt',u:'s',min:.05,max:1,step:.05,v:.5,fmt:x=>x.toFixed(2)+' s'},{k:'q',n:'仰角 θ',u:'°',min:20,max:65,step:1,v:45,pm:1}],
 draw(s){const E=ex(s.q),A=fly(rad(s.q),s.h),q=rad(s.q),X=x=>16+x*1.98,Y=y=>232-y*1.98,tf=80*sin(q)/g0,R0=1600*sin(2*q)/g0;
  let g=seg2(6,232,354,232,'gl')+pl(t=>[X(40*cos(q)*t),Y(40*sin(q)*t-4.9*t*t)],0,tf,'gl dash')+clip('nw-nu',0,4,360,229,`<path d="${E.P.filter((_,i)=>i%8===0||i===E.P.length-1).map((p,i)=>(i?'L':'M')+n1(X(p[0]))+' '+n1(Y(p[1]))).join('')}" class="ln x" style="fill:none"/><path d="${A.P.map((p,i)=>(i?'L':'M')+n1(X(p[0]))+' '+n1(Y(p[1]))).join('')}" class="gl thin" style="fill:none"/>`+A.P.map(p=>ball(n1(X(p[0])),n1(Y(p[1])),s.h<.15?2:4,'b1')).join(''));
  const e=(A.R/E.R-1)*100;return{svg:g,out:[['沒有阻力的射程',f1(R0,0)+' m'],['有阻力的射程（步驟很小）',f1(E.R,0)+' m'],['你的步驟算出的射程',f1(A.R,0)+' m']],say:e>2?`步驟太大，多算了 ${f1(e,0)}%。每一步都用舊的速度，來不及往下彎。`:`誤差已經很小。阻力讓射程少了 ${f1((1-E.R/R0)*100,0)}%，下降的路徑也比較陡。`}}},
ramp:{side:1,cmp:1,still:1,hue:HW,h:340,ctl:[{k:'t',n:'時間 t',u:'s',min:0,max:4,step:.1,v:1.5},{k:'c',n:'拉力每秒增加 c',u:'N/s',min:3,max:7,step:.1,v:4.9,fmt:x=>x.toFixed(1)+' N/s'}],
 draw(s){const m=2,fs=9.8,fk=7.84,c=s.c,t0=fs/c,t=s.t,on=t>t0+1e-9,V=u=>u<=t0?0:(c/2*(u*u-t0*t0)-fk*(u-t0))/m,X=u=>46+u*74,Ya=F=>164-F*4.9,Yv=v=>316-v*7,O='stroke:light-dark(#d9730d,#ffb067)',ff=on?fk:c*t,F=c*t;
  let g=arr(46,164,352,164,'dkl')+arr(46,164,46,12,'dkl')+T(56,22,'力（N）','sm','start')+T(40,Ya(9.8)+5,'9.8','sm','end')+pl(u=>[X(u),Ya(c*u)],0,4,'ln f',2)+`<path d="M46 164L${n1(X(t0))} ${n1(Ya(fs))}V${n1(Ya(fk))}H${X(4)}" class="ln" style="fill:none;${O}"/>`+seg2(46,Ya(9.8),X(t0),Ya(9.8));
  g+=arr(46,316,352,316,'dkl')+arr(46,316,46,194,'dkl')+T(56,204,'速率 v（m/s）','sm','start')+T(352,334,'時間 t（s）','sm','end')+T(40,Yv(10)+5,'10','sm','end')+[1,2,3].map(i=>T(X(i),334,i,'sm')).join('')+pl(u=>[X(u),Yv(V(u))],0,4,'ln v')+seg2(X(t),Ya(F),X(t),316)+ball(X(t),Ya(F),5,'dk')+ball(X(t),Ya(ff),5,'b2')+ball(X(t),Yv(V(t)),6,'b1');
  return{svg:g,out:[['拉力／摩擦力',`${f1(F)}／${f1(ff)} N`],['加速度 a',(on?(F-fk)/m:0).toFixed(2)+' m/s²','a=\\frac{ct-\\mu_kmg}{m}'],['速率 v',f1(V(t))+' m/s'],['開始滑動的時刻',t0.toFixed(2)+' s','t_0=\\frac{\\mu_smg}{c}']],say:!on?'拉力還沒有超過 9.8 N，靜摩擦力跟著增加，木塊不動。':t-t0<.2?'剛開始滑動，摩擦力突然變小，加速度跳到正的值。':'摩擦力固定，拉力繼續增加，加速度愈來愈大。'}}},
cap:{side:1,cmp:1,still:1,hue:HW,h:260,ctl:[{k:'n',n:'繞的圈數',u:'圈',min:.5,max:4,step:.5,v:1.5,pm:1},{k:'u',n:'靜摩擦係數 μₛ',u:'',min:.1,max:.5,step:.05,v:.3,fmt:x=>x.toFixed(2)}],
 draw(s){const ph=2*PI*s.n,r=exp(s.u*ph),O=[180,124],N=Math.round(s.n*40),P=i=>{const a=i/N,q=PI/2+a*ph,R=44+a*s.n*9;return[O[0]-R*cos(q)*1,O[1]+R*sin(q),a]};let g='';
  const op=a=>(.22+.78*(exp(s.u*ph*a)-1)/(r-1)).toFixed(2),ln=(p,q,a)=>`<path d="M${n1(p[0])} ${n1(p[1])}L${n1(q[0])} ${n1(q[1])}" class="ln f" style="stroke-linecap:butt;stroke-width:6;opacity:${op(a)}"/>`;
  g+=`<circle cx="${O[0]}" cy="${O[1]}" r="40" style="fill:light-dark(#c9d3d8,#4a5f6c);stroke:var(--ink);stroke-width:2"/>`+T(O[0],O[1]+5,'纜樁','bd');for(let i=0;i<N;i++)g+=ln(P(i),P(i+1),i/N);
  const a=P(0),b=P(N),half=s.n%1!==0,dx=half?-1:1;g+=ln(a,[42,a[1]],0)+T(40,a[1]+24,'手 100 N','sm','start');
  // 繞整數圈時由下方離開往右；多半圈時由上方離開往左
  g+=ln(b,[dx>0?330:30,b[1]],1)+T(dx>0?346:14,dx>0?b[1]+24:b[1]-12,'船','sm',dx>0?'end':'start');
  const T2=100*r;return{svg:g,out:[['接觸的角度 φ',f1(ph)+' rad'],['放大的倍數',(r<100?f1(r):Math.round(r).toLocaleString('en'))+' 倍','e^{\\mu\\varphi}'],['可以拉住的力',T2<1e4?Math.round(T2).toLocaleString('en')+' N':f1(T2/1e3,0)+' kN','T_2=T_1e^{\\mu\\varphi}']],say:r<5?'倍數還不大。再多繞一圈，倍數會乘上 '+f1(exp(s.u*2*PI))+'。':'每多繞一圈，就再乘上 '+f1(exp(s.u*2*PI))+' 倍。'}}},
bnk:{side:1,cmp:1,still:1,hue:HW,h:280,ctl:[{k:'v',n:'車速 v',u:'m/s',min:0,max:36,step:1,v:20,pm:1},{k:'q',n:'路面的傾斜角 θ',u:'°',min:0,max:30,step:5,v:15}],
 draw(s){const R=80,u=.4,q=rad(s.q),A=s.v**2/R,N=g0*cos(q)+A*sin(q),f=A*cos(q)-g0*sin(q),need=abs(f)/N,z=5.6,L=250,b=[40,238],e=[cos(q),-sin(q)],n=[-sin(q),-cos(q)],P=[b[0]+e[0]*150,b[1]+e[1]*150],c=[P[0]+n[0]*20,P[1]+n[1]*20];
  let g=`<path d="M${b[0]} ${b[1]}L${n1(b[0]+L*1.05*cos(q))} ${n1(b[1]-L*1.05*sin(q))}V${b[1]+ (s.q?0:10)}H${b[0]}z" class="gl"/>`+`<g transform="translate(${n1(P[0])} ${n1(P[1])}) rotate(${-s.q})"><rect x="-34" y="-32" width="68" height="24" rx="7" style="${FB}"/><path d="M-24 -32l6 -14h36l6 14z" style="${FB}"/><rect x="-32" y="-10" width="12" height="10" rx="2" class="dk"/><rect x="20" y="-10" width="12" height="10" rx="2" class="dk"/></g>`;
  g+=arr(...c,c[0],c[1]+g0*z,'f')+arr(...c,c[0]+n[0]*N*z,c[1]+n[1]*N*z,'f');if(abs(f)>.4)g+=arr(P[0],P[1]-0,P[0]-e[0]*f*z,P[1]-e[1]*f*z,'f');{const a=[c[0]+n[0]*N*z,c[1]+n[1]*N*z],F=[P[0]-e[0]*f*z,P[1]-e[1]*f*z];g+=gv(...a,250,Math.max(66,a[1]),'路面給正向力')+gv(c[0],c[1]+g0*z,250,262,'地球給重力')+(abs(f)>.4?gv(...F,88,Math.min(190,F[1]-20),'路面給摩擦力','end'):'')}if(A>.4)g+=arr(c[0]-40,46,c[0]-40-Math.min(110,A*z),46,'a')+T(c[0]-34,51,'加速度','sm','start');
  g+=T(20,24,'圓心在左邊','sm','start');const v0=sq(g0*R*tan(q)),bad=need>u;
  return{svg:g,out:[['需要的摩擦力',abs(f)<.05?'0':`${f1(abs(f)/g0*100,0)}% 車重，沿斜面${f>0?'向下':'向上'}`],['需要的 f/N',need.toFixed(2)+(bad?'（超過 0.40）':''),'\\frac{f}{N}'],['不需要摩擦力的車速',f1(v0)+' m/s','\\sqrt{gR\\tan\\theta}']],say:bad?(f>0?'超過最大靜摩擦力，車子會往外滑。':'超過最大靜摩擦力，車子會往內滑。'):need<.03?'重力和正向力的合力剛好指向圓心，幾乎不需要摩擦力。':f>0?'車速比較快，摩擦力沿斜面向下，幫忙轉彎。':'車速比較慢，摩擦力沿斜面向上，防止往內滑。'}}},
cat:{side:1,cmp:1,still:1,hue:HW,h:270,ctl:[{k:'d',n:'中間下垂的深度（兩端距離的幾 %）',u:'%',min:2,max:70,step:1,v:40,fmt:x=>x.toFixed(0)+'%'}],
 draw(s){const d=s.d/100;let lo=.05,hi=50;for(let i=0;i<60;i++){const c=(lo+hi)/2;c*(Math.cosh(.5/c)-1)>d?lo=c:hi=c}const c=(lo+hi)/2,S=2*c*Math.sinh(.5/c),X=x=>180+x*290,Y=y=>34+(d-y)*290,W=c/S,M=(c+d)/S;
  let g=seg2(X(-.5),18,X(-.5),252,'gl')+seg2(X(.5),18,X(.5),252,'gl')+pl(x=>[X(x),Y(4*d*x*x)],-.5,.5,'gl dash')+pl(x=>[X(x),Y(c*(Math.cosh(x/c)-1))],-.5,.5,'ln x')+ball(X(-.5),Y(d),5,'dk')+ball(X(.5),Y(d),5,'dk')+ball(180,Y(0),4,'dk');
  return{svg:g,out:[['繩長是兩端距離的',S.toFixed(3)+' 倍'],['最低點的張力',W.toFixed(2)+' 倍繩重','T_0=\\lambda gc'],['兩端的張力',M.toFixed(2)+' 倍繩重','T=\\lambda g(c+d)']],say:s.d<=8?'拉得很平，兩條曲線幾乎重合，張力卻是繩重的好幾倍。':s.d<=25?'兩條曲線還很接近，用拋物線近似就夠了。':'下垂很深時，懸鏈線的底部比拋物線平，兩側比較陡。'}}}
});
}
