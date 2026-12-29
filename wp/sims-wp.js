// 功與位能的互動圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。力與功紫、動能與速度藍、位能綠、總能量橘
{
const HW={K:1,v:'v',U:'x',F:'f',W:'f',E:'r'},g0=9.8,n1=x=>(+x).toFixed(1),abs=Math.abs,sq=Math.sqrt;
const sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+abs(x).toFixed(n);
const pl=(f,a,b,c,n=90,st='')=>{let d='';for(let i=0;i<=n;i++)d+=(i?'L':'M')+f(a+(b-a)*i/n).map(n1).join(' ');return`<path d="${d}" class="${c}" style="fill:none;${st}"/>`};
const area=(f,a,b,y0,st,n=60)=>{let d='';for(let i=0;i<=n;i++)d+=(i?'L':'M')+f(a+(b-a)*i/n).map(n1).join(' ');return`<path d="${d}L${n1(f(b)[0])} ${n1(y0)}L${n1(f(a)[0])} ${n1(y0)}z" style="${st}"/>`};
const PF='fill:light-dark(#7336ad,#cfa2ff);opacity:.28',GR='fill:light-dark(#c9d3d8,#33495a);opacity:.7',clip=(id,x,y,w,h,g)=>`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${g}</g>`;
const ORG='stroke:light-dark(#d9730d,#ffb067);stroke-width:3',GRN='stroke:var(--x);stroke-width:3.4',rect=(x,y,w,h,st)=>`<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0,w))}" height="${n1(Math.max(0,h))}" style="${st}"/>`;
const smp=(f,a,b,n=400)=>{let s=0,h=(b-a)/n;for(let i=0;i<n;i++)s+=f(a+h*(i+.5));return s*h};
// 兩條路徑的功：力場 F(x,y)，路徑 y=p(x)
const WP=(F,p,a,b,n=400)=>{let w=0;for(let i=0;i<n;i++){const x0=a+(b-a)*i/n,x1=a+(b-a)*(i+1)/n,y0=p(x0),y1=p(x1),f=F((x0+x1)/2,(y0+y1)/2);w+=f[0]*(x1-x0)+f[1]*(y1-y0)}return w};
const LF={even:()=>[.8,-.5],cen:(x,y)=>[-1.2*(x+.5),-1.2*(y+.7)],rot:(x,y)=>[-1.1*y,1.1*x]};
Object.assign(SIMS,{
lint:{side:1,cmp:1,still:1,hue:HW,h:300,ctl:[{k:'x',n:'走到的位置 x',u:'m',min:.05,max:1,step:.05,v:.6},{k:'n',n:'路徑 y＝xⁿ 的次方 n',u:'',min:1,max:4,step:1,v:2,pm:1}],
 draw(s){const X=x=>50+x*230,Y=y=>258-y*215,p=x=>x**s.n,F=(x,y)=>[y,2*x];let g='';
  for(let i=0;i<=4;i++)for(let j=0;j<=4;j++){const x=i/4,y=j/4,f=F(x,y),k=17;g+=`<g opacity=".38">${arr(X(x),Y(y),X(x)+f[0]*k,Y(y)-f[1]*k,'f')}</g>`}
  g+=arr(X(0),Y(0),350,Y(0),'dkl')+arr(X(0),Y(0),X(0),14,'dkl')+T(348,278,'x','bd')+T(36,24,'y','bd')+T(X(1),278,'1','sm')+T(36,Y(1)+5,'1','sm')+pl(t=>[X(t),Y(p(t))],0,1,'gl dash')+pl(t=>[X(t),Y(p(t))],0,s.x,'ln x');
  const x=s.x,y=p(x),f=F(x,y),k=34,W=1/(s.n+1)*x**(s.n+1)+2*s.n/(s.n+1)*x**(s.n+1),d=s.n*x**(s.n-1);
  g+=arr(X(x),Y(y),X(x)+f[0]*k,Y(y)-f[1]*k,'f')+ball(X(x),Y(y),7,'dk');
  return{svg:g,out:[['位置',`（${x.toFixed(2)}，${y.toFixed(2)}）m`],['到目前為止的功 W',W.toFixed(2)+' J','W=\\int(F_x+F_y\\frac{dy}{dx})dx'],['走完全程的功',((2*s.n+1)/(s.n+1)).toFixed(2)+' J']],say:x>.99?'同樣到達（1，1），換一條路徑，功就不同。':'每走一小步，加上力沿著路徑方向的部分。'}}},
fx:{side:1,cmp:1,still:1,hue:HW,h:340,ctl:[{k:'x',n:'位置 x',u:'m',min:0,max:3.4,step:.1,v:1.2}],
 draw(s){const X=x=>50+x*80,Yf=f=>78-f*4.2,Yk=k=>318-k*6.6,f=x=>12-3*x*x,K=x=>Math.max(0,12*x-x**3),x=s.x;
  let g=clip('wp-fx',0,8,360,170,area(t=>[X(t),Yf(f(t))],0,x,Yf(0),PF)+pl(t=>[X(t),Yf(f(t))],0,3.47,'ln f'))+arr(X(0),Yf(0),350,Yf(0),'dkl')+arr(X(0),178,X(0),8,'dkl')+T(60,20,'力 F（N）','sm','start')+T(42,Yf(12)+5,'12','sm','end')+T(X(2),Yf(0)-8,'2','sm')+T(350,Yf(0)-8,'x（m）','sm','end');
  g+=arr(X(0),318,350,318,'dkl')+arr(X(0),318,X(0),200,'dkl')+T(60,206,'動能 K（J）','sm','start')+pl(t=>[X(t),Yk(K(t))],0,3.46,'ln v')+T(42,Yk(16)+5,'16','sm','end')+seg2(X(0),Yk(16),X(2),Yk(16))+seg2(X(x),Yf(f(x)),X(x),318)+ball(X(x),Yf(f(x)),5,'dk')+ball(X(x),Yk(K(x)),6,'b1');
  return{svg:g,out:[['力 F',sg(f(x))+' N','F=12-3x^2'],['合力的功 W',f1(K(x))+' J','W=12x-x^3'],['速率 v',f1(sq(K(x)))+' m/s','v=\\sqrt{\\frac{2W}{m}}']],say:abs(x-2)<.01?'力剛好是零，動能到達最大。':x<2?'力是正的，面積一直增加，動能也增加。':'力變成負的，橫軸下面的面積要扣掉，動能減少。'}}},
pow:{side:1,cmp:1,still:1,hue:HW,h:290,ctl:[{k:'t',n:'時間 t',u:'s',min:0,max:15,step:.5,v:4},{k:'P',n:'功率 P',u:'kW',min:20,max:100,step:10,v:60}],
 draw(s){const P=s.P*1e3,m=1200,v=t=>sq(2*P*t/m),a=v(10)/10,X=t=>46+t*19,Y=u=>196-u*3.2,t=s.t,xp=2/3*v(t)*t,xc=a*t*t/2,L=Math.max(xp,xc,60),car=(x,y,c)=>`<g transform="translate(${n1(x)} ${y})"><path d="M-20 0V-9L-10 -11L-5 -19H8L14 -11L20 -9V0z" class="${c}"/><circle cx="-11" cy="1" r="4.500" class="dk"/><circle cx="11" cy="1" r="4.500" class="dk"/></g>`;
  let g=arr(X(0),Y(0),350,Y(0),'dkl')+arr(X(0),Y(0),X(0),14,'dkl')+T(56,22,'速率 v（m/s）','sm','start')+T(350,214,'時間 t（s）','sm','end')+[20,40].map(u=>T(40,Y(u)+5,u,'sm','end')).join('')+T(X(10),214,'10','sm')+pl(q=>[X(q),Y(v(q))],0,15,'ln v',120)+pl(q=>[X(q),Y(a*q)],0,15,'gl dash')+seg2(X(t),Y(0),X(t),Y(Math.max(v(t),a*t)))+ball(X(t),Y(a*t),5,'dk')+ball(X(t),Y(v(t)),6,'b1');
  const q=x=>34+x/L*290;g+=seg2(14,250,350,250,'gl')+seg2(14,284,350,284,'gl')+car(q(xp),246,'b1')+car(q(xc),280,'b2');
  return{svg:g,out:[['功率固定：速率',f1(v(t))+' m/s','v=\\sqrt{\\frac{2Pt}{m}}'],['功率固定：加速度',t?f1(P/v(t)/m)+' m/s²':'很大','a=\\frac{P}{mv}'],['走過的距離（功率固定／力固定）',`${f1(xp,0)}／${f1(xc,0)} m`]],say:!t?'剛起步時，計算出的力非常大。真實的車會被輪胎的摩擦力限制。':t<10?'功率固定的車（藍）先衝出去，加速度卻愈來愈小。':t===10?'速率相同，不過藍車領先很多。':'後來固定的力反而比較快，因為它的功率一直在增加。'}}},
loop:{side:1,cmp:1,still:1,hue:HW,h:290,seg:{k:'m',v:'cen',o:[['even','處處相同的力'],['cen','指向固定點的力'],['rot','繞圈的力']]},ctl:[{k:'a',n:'上面那條路彎多少',u:'m',min:0,max:1,step:.1,v:.8,fmt:x=>x.toFixed(1)+' m'},{k:'b',n:'下面那條路彎多少',u:'m',min:0,max:1,step:.1,v:.4,fmt:x=>x.toFixed(1)+' m'}],
 draw(s){const F=LF[s.m],X=x=>180+x*122,Y=y=>145-y*118,p=h=>x=>h*(1-x*x),A=WP(F,p(s.a),-1,1),B=WP(F,p(-s.b),-1,1);let g='';
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){if(!j&&abs(i)>1)continue;const x=i*.65,y=j*.52,f=F(x,y),k=15;g+=`<g opacity=".5">${arr(X(x)-f[0]*k/2,Y(y)+f[1]*k/2,X(x)+f[0]*k/2,Y(y)-f[1]*k/2,'f')}</g>`}
  if(s.m==='cen')g+=ball(X(-.5),Y(-.7),5,'b2');
  g+=pl(t=>[X(t),Y(p(s.a)(t))],-1,1,'ln v')+pl(t=>[X(t),Y(p(-s.b)(t))],-1,1,'ln a')+ball(X(-1),Y(0),6,'dk')+ball(X(1),Y(0),6,'dk')+T(X(-1)-14,Y(0)+5,'A','bd','end')+T(X(1)+14,Y(0)+5,'B','bd','start');
  const d=A-B,z=abs(d)<.005;return{svg:g,out:[['沿上面的路（藍）',sg(A,2)+' J'],['沿下面的路（紅）',sg(B,2)+' J'],['下去上回，繞一圈',sg(z?0:B-A,2)+' J','\\oint\\vec{F}\\cdot d\\vec{r}']],say:s.m==='rot'?(s.a+s.b?'兩條路的功不同，差別和圍住的面積成正比。這不是保守力。':'兩條路重合，當然一樣。讓它們分開看看。'):'不管怎麼彎，兩條路的功都相同，繞一圈是零。這是保守力。'}}},
slope:{side:1,cmp:1,still:1,hue:HW,h:270,ctl:[{k:'x',n:'位置 x',u:'m',min:-1.6,max:1.6,step:.1,v:-1.4}],
 draw(s){const U=x=>x**4-2*x*x+.4*x+1.6,D=x=>4*x**3-4*x+.4,X=x=>180+x*92,Y=u=>200-u*48,x=s.x,F=-D(x),k=78/sq(1+(D(x)*48/92)**2);
  let g=clip('wp-sl',0,6,360,198,pl(t=>[X(t),Y(U(t))],-1.75,1.75,'ln x',140))+arr(20,200,348,200,'dkl')+T(346,190,'x','bd')+T(180,22,'位能 U','sm');
  const dy=D(x)*48/92*k;g+=seg2(X(x)-k,Y(U(x))+dy,X(x)+k,Y(U(x))-dy)+seg2(X(x),Y(U(x)),X(x),236)+ball(X(x),Y(U(x)),6,'dk')+ball(X(x),236,8,'b1');
  const L=Math.sign(F)*Math.min(84,8+abs(F)*8);if(abs(F)>.05)g+=arr(X(x),236,X(x)+L,236,'f')+lab(X(x)+L/2,262,'力 {F}','f','middle');
  return{svg:g,out:[['曲線的斜率',sg(D(x))+' J/m','\\frac{dU}{dx}'],['力 F',sg(+F.toFixed(1)||0)+' N','F=-\\frac{dU}{dx}']],say:abs(F)<.45?'斜率接近零，力也接近零，這裡靠近平衡點。':F>0?'往右是下坡，所以力指向右邊。':'往左是下坡，所以力指向左邊。'}}},
ledger:{side:1,cmp:1,still:1,hue:HW,h:290,ctl:[{k:'c',n:'彈簧的壓縮量 x',u:'m',min:.05,max:.2,step:.01,v:.15,fmt:x=>x.toFixed(2)+' m'},{k:'u',n:'動摩擦係數 μ<sub>k</sub>',u:'',min:0,max:.6,step:.05,v:.3,fmt:x=>x.toFixed(2)}],
 draw(s){const E=400*s.c*s.c,Q0=s.u*.5*g0*2,Q=Math.min(E,Q0),R=E-Q,h=R/4.9,d=Q0>E?2*E/Q0:2,gy=150,rx=t=>230+t*110,ry=t=>gy-t*t*112*1,hm=3.3,xx=R>0?sq(Math.min(1,h/hm)):0;
  let g=`<path d="M14 ${gy}H230${[...Array(21)].map((_,i)=>`L${n1(rx(i/20))} ${n1(ry(i/20))}`).join('')}" class="gl"/>`+rect(110,gy,110,8,'fill:light-dark(#b98a4a,#8a6a3c)')+T(165,gy+26,'粗糙，2.0 m','sm')+seg2(14,gy-40,14,gy,'gl')+spr(14,62,gy-12,6)+T(40,gy-40,'彈簧','sm');
  const px=R>0?rx(xx):110+d/2*110,py=R>0?ry(xx):gy,q=R>0?Math.atan2(2*xx*112,110)*180/PI:0;g+=`<g transform="translate(${n1(px)} ${n1(py)}) rotate(${n1(-q)})"><rect x="-11" y="-22" width="22" height="21" rx="3" class="b1"/></g>`;
  if(R>0&&h>.15)g+=seg2(px,py,350,py)+T(px-22,py-6,h.toFixed(2)+' m','bd','end');else if(R<=0)g+=T(px,gy-32,'停在這裡','bd');
  const M=16,w=300/M,y=214;g+=rect(30,y,E*w,26,'fill:light-dark(#d9730d,#ffb067)')+T(30,y-7,'開始：彈性位能','sm','start')+rect(30,y+46,Q*w,26,'fill:light-dark(#cf3222,#ff8a78)')+rect(30+Q*w,y+46,R*w,26,'fill:var(--x)')+T(30,y+41,'最後：熱能（紅）＋重力位能（綠）','sm','start');
  return{svg:g,out:[['彈簧原有的位能',f1(E)+' J','\\frac{1}{2}kx^2'],['產生的熱能',f1(Q)+' J','f_kd'],['上升的高度 h',h.toFixed(2)+' m','h=\\frac{E-f_kd}{mg}']],say:R<=0?'能量在粗糙平面上就用完了，木塊到不了斜坡。':!s.u?'沒有摩擦，全部變成重力位能。':'兩條長條一樣長。能量沒有不見，只是換了地方。'}}},
well:{side:1,cmp:1,hue:HW,h:320,ctl:[{k:'E',n:'總能量 E',u:'J',min:.5,max:7,step:.5,v:1}],on(k,s){s.p=s.w=undefined},
 step(s,dt){const F=x=>-16*x*(x*x-1),U=x=>4*(x*x-1)**2;if(s.p===undefined){s.p=1;s.w=sq(s.E)}dt*=.55;for(let i=0;i<20;i++){const h=dt/20;s.w+=F(s.p)/2*h/2;s.p+=s.w*h;s.w+=F(s.p)/2*h/2}const K=s.E-U(s.p);if(K>.02)s.w=Math.sign(s.w||1)*sq(K)},
 draw(s){const U=x=>4*(x*x-1)**2,X=x=>180+x*102,Y=u=>262-u*29,E=s.E,o=sq(1+sq(E)/2),i=E<4?sq(1-sq(E)/2):0,x=s.p??1.05,K=Math.max(0,E-U(x));
  const no=(a,b)=>rect(X(a),14,X(b)-X(a),248,GR);let g=no(-1.62,-o)+no(o,1.62)+(i?no(-i,i):'');
  g+=clip('wp-we',14,14,332,250,pl(t=>[X(t),Y(U(t))],-1.7,1.7,'ln x',160))+arr(14,262,352,262,'dkl')+T(350,282,'x（m）','sm','end')+[-1,0,1].map(q=>T(X(q),282,sg(q,0),'sm')).join('')+`<path d="M15 ${n1(Y(E))}H345" style="${ORG};stroke-dasharray:9 5"/>`+T(20,Y(E)-7,'E','bd cr','start');
  g+=`<path d="M${n1(X(x))} ${n1(Y(U(x)))}V${n1(Y(E))}" class="ln v" style="stroke-width:5"/>`+ball(X(x),Y(U(x)),6,'dk')+ball(X(x),304,8,'b1')+seg2(20,313,340,313,'gl thin');
  for(const q of i?[-o,-i,i,o]:[-o,o])g+=ball(X(q),Y(E),4.5,'b2');
  return{svg:g,out:[['位能 U',f1(Math.min(E,U(x)))+' J','U=4(x^2-1)^2'],['動能 K',f1(K)+' J','K=E-U'],['右邊的活動範圍',i?`${i.toFixed(2)} 到 ${o.toFixed(2)} m`:`−${o.toFixed(2)} 到 ${o.toFixed(2)} m`]],say:E<4?'總能量比小丘低，物體困在一邊的山谷。黃點是折返點。':E===4?'剛好和小丘一樣高。物體會愈來愈慢地接近頂端。':'總能量超過 4 J，物體在兩個山谷之間來回，經過小丘時比較慢。'}}},
top:{side:1,cmp:1,hue:HW,h:338,ctl:[{k:'e',n:'總能量是小丘高度的幾倍',u:'',min:.8,max:1.5,step:.05,v:1.1,fmt:x=>x.toFixed(2)+' 倍'}],on(k,s){s.t=0},
 // 單位質量，U＝4.9 exp(−x²)，E＝e×4.9；先算好 x(t)
 path(e){this.c??={};if(this.c[e])return this.c[e];const U0=4.9,F=x=>2*x*U0*Math.exp(-x*x),P=[];let x=-2.4,v=sq(2*(e*U0-U0*Math.exp(-x*x))),h=.0025,one=abs(e-1)<.001;for(let i=0;i<=2400;i++){if(i%8===0)P.push(x);if(one){v=sq(2*U0*(1-Math.exp(-x*x)));x+=v*h}else{v+=F(x)*h/2;x+=v*h;v+=F(x)*h/2}}return this.c[e]=P},
 step(s,dt){s.t=(s.t||0)+dt;if(s.t>5.9)s.t=0},
 draw(s){const P=this.path(s.e),t=s.t??1,x=P[Math.min(300,Math.round(t/.02))],X=x=>180+x*66,Y=u=>140-u*78,U=x=>Math.exp(-x*x),in1=q=>abs(q)<2.45;
  let g=pl(q=>[X(q),Y(U(q))],-2.5,2.5,'ln x')+`<path d="M15 ${n1(Y(s.e))}H345" style="${ORG};stroke-dasharray:9 5"/>`+T(18,Y(s.e)-6,'總能量 E','sm','start')+(in1(x)?ball(X(x),Y(U(x))-7,7,'b1'):'')+T(340,Y(0)-6,'位能 U','sm','end');
  const Yx=q=>240-q*30,Tx=q=>40+q*50;g+=arr(40,312,350,312,'dkl')+arr(40,312,40,160,'dkl')+seg2(40,Yx(0),345,Yx(0))+T(48,170,'位置 x','sm','start')+T(350,328,'時間 t','sm','end')+T(343,Yx(0)-6,'山頂','sm','end');
  let d='',on=0;P.forEach((q,i)=>{if(!in1(q)){on=0;return}d+=(on?'L':'M')+n1(Tx(i*.02))+' '+n1(Yx(q));on=1});g+=`<path d="${d}" class="ln v" style="fill:none"/>`+(in1(x)?ball(Tx(t),Yx(x),5,'dk'):'');
  const one=abs(s.e-1)<.001,over=s.e>1&&!one,k=P.findIndex(q=>q>2.4);
  return{svg:g,out:[['結果',one?'到不了，也不回頭':over?'越過小丘':'折返'],['由左端走到右端的時間',over?f1(k*.02,2)+' s':'—']],say:one?'剛好相等：每次把剩下的距離縮成十分之一，都要花同樣的時間。':over?(s.e<1.15?'只比小丘高一點點，在頂端附近停留很久。':'能量愈多，在頂端停留的時間愈短。'):'能量不夠，在折返點被推回去。'}}},
mol:{side:1,cmp:1,still:1,hue:HW,h:340,ctl:[{k:'r',n:'兩個原子的距離 r',u:'r₀',min:.9,max:2,step:.01,v:1.25,pm:1,fmt:x=>x.toFixed(2)+' r₀'}],
 draw(s){const u=r=>r**-12-2*r**-6,f=r=>12*(r**-13-r**-7),X=r=>40+(r-.85)*255,Y=v=>205-v*92,r=s.r,F=f(r),c=180,D=r*70,x1=c-D/2,x2=c+D/2,L=Math.min(58,10+abs(F)*16),k=Math.sign(F),y=56;
  let g=seg2(x1,y,x2,y)+ball(x1,y,26,'mol')+ball(x2,y,26,'mol')+(abs(F)>.04?arr(x1,y,x1-k*L,y,'f')+arr(x2,y,x2+k*L,y,'f'):'')+T(c,102,F>.04?'互相排斥':F<-.04?'互相吸引':'剛好平衡','bd');
  g+=clip('wp-mo',30,116,326,210,pl(q=>[X(q),Y(u(q))],.86,2.1,'ln x',160))+arr(40,205,352,205,'dkl')+arr(40,320,40,118,'dkl')+T(50,130,'位能 U','sm','start')+T(350,224,'距離 r','sm','end')+seg2(40,Y(-1),X(1),Y(-1))+T(34,Y(-1)+5,'−ε','sm','end')+seg2(X(1),205,X(1),Y(-1))+T(X(1)+4,198,'r₀','sm','start')+ball(X(r),Y(Math.min(u(r),.95)),6,'b1');
  return{svg:g,out:[['位能 U',sg(u(r),2)+' ε'],['力 F（正的是排斥）',sg(+F.toFixed(2)||0,2)+' ε/r₀','F=-\\frac{dU}{dr}']],say:abs(r-1)<.006?'谷底：斜率是零，力是零。':r<1?'靠得太近，曲線很陡，排斥力很大。':abs(r-1.11)<.012?'曲線在這裡最陡，吸引力最大。':r<1.11?'吸引力隨距離增加而變大。':'過了 1.11 r₀，離得愈遠，吸引力愈小。'}}},
hole:{side:1,cmp:1,still:1,hue:HW,h:290,ctl:[{k:'d',n:'圓心到原點的距離',u:'m',min:0,max:2,step:.1,v:1.5},{k:'R',n:'圓形路徑的半徑',u:'m',min:.35,max:1.05,step:.1,v:.75,fmt:x=>x.toFixed(2)+' m'}],
 draw(s){const O=[124,145],k=68,F=(x,y)=>{const q=x*x+y*y;return[-y/q,x/q]};let g='';
  for(let i=-1;i<=3;i++)for(let j=-1;j<=1;j++){const x=i*.95+.25,y=j*1.15+.2,f=F(x,y),L=15/sq(Math.hypot(...f)),z=[f[0]*L*1.5,f[1]*L*1.5];g+=`<g opacity=".5">${arr(O[0]+x*k-z[0]/2,O[1]-y*k+z[1]/2,O[0]+x*k+z[0]/2,O[1]-y*k-z[1]/2,'f')}</g>`}
  const cx=O[0]+s.d*k,r=s.R*k,edge=abs(s.d-s.R)<.02,inn=s.d<s.R;g+=`<circle cx="${n1(cx)}" cy="${O[1]}" r="${n1(r)}" class="ln v" style="fill:none"/><path d="M${n1(cx+r)} ${O[1]-9}l-6 12h12z" class="hd v"/>`+ball(cx,O[1],3.5,'dk')+ball(...O,6,'b1')+T(O[0]-12,O[1]+20,'原點','sm','end');
  return{svg:g,out:[['繞一圈的功',edge?'沒有定義':inn?'2π＝6.28 J':'0 J','\\oint\\vec{F}\\cdot d\\vec{r}'],['原點在圈子裡面嗎',edge?'剛好在圈上':inn?'在':'不在']],say:inn?'只要包住原點，半徑多大都一樣是 2π。':'沒有包住原點，去和回的功剛好抵消。'}}}
});
}
