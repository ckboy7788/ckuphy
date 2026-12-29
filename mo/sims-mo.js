// 動量與質點系統的互動圖。載入後併進 SIMS。力與衝量紫、速度與動量藍、位置綠
{
const HW={nf:1,F:'f',J:'f',p:'v',P:'v',v:'v',u:'v',a:'a',g:'a',x:'x'},n1=x=>(+x).toFixed(1),abs=Math.abs,sq=Math.sqrt,{sin,cos,hypot,log}=Math;
const sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+abs(x).toFixed(n);
const pl=(f,a,b,c,n=90,st='')=>{let d='';for(let i=0;i<=n;i++)d+=(i?'L':'M')+f(a+(b-a)*i/n).map(n1).join(' ');return`<path d="${d}" class="${c}" style="fill:none;${st}"/>`};
const area=(f,a,b,y0,st,n=60)=>{let d='';for(let i=0;i<=n;i++)d+=(i?'L':'M')+f(a+(b-a)*i/n).map(n1).join(' ');return`<path d="${d}L${n1(f(b)[0])} ${n1(y0)}L${n1(f(a)[0])} ${n1(y0)}z" style="${st}"/>`};
const clip=(id,x,y,w,h,g)=>`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${g}</g>`;
const PF='fill:light-dark(#7336ad,#cfa2ff);opacity:.28',RED='fill:light-dark(#cf3222,#ff8a78)',BLU='fill:light-dark(#2456c8,#7db8ff)';
const rect=(x,y,w,h,st)=>`<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0,w))}" height="${n1(Math.max(0,h))}" style="${st}"/>`,disc=(x,y,r,st)=>`<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" style="${st}"/>`,ring=(x,y,r,c='gl')=>`<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" class="${c}" style="fill:none"/>`;
const av=(x,y,vx,vy,k,c='v')=>hypot(vx,vy)*k>5?arr(x,y,x+vx*k,y-vy*k,c):'';
const cart=(x,y,w,st,h=26)=>`<rect x="${n1(x-w/2)}" y="${y-h-8}" width="${n1(w)}" height="${h}" rx="4" style="${st}"/>`+ball(n1(x-w/2+9),y-5,5,'dk')+ball(n1(x+w/2-9),y-5,5,'dk');
Object.assign(SIMS,{
pulse:{side:1,cmp:1,still:1,hue:HW,h:270,ctl:[{k:'T',n:'作用時間 T',u:'ms',min:10,max:100,step:5,v:30}],
 draw(s){const J=6,Fa=J/s.T*1e3,F0=Fa*PI/2,X=t=>50+t*2.9,Y=F=>240-F*.215,f=t=>F0*sin(PI*t/s.T);
  let g=area(t=>[X(t),Y(f(t))],0,s.T,240,PF)+pl(t=>[X(t),Y(f(t))],0,s.T,'ln f')+arr(50,240,354,240,'dkl')+arr(50,240,50,12,'dkl')+T(60,22,'力 F（N）','sm','start')+T(352,260,'時間 t（ms）','sm','end')+[25,50].map(i=>T(X(i),258,i,'sm')).join('')+[300,600,900].map(q=>T(44,Y(q)+5,q,'sm','end')).join('')+seg2(X(0),Y(Fa),X(s.T),Y(Fa))+seg2(X(s.T),Y(Fa),X(s.T),240);
  return{svg:g,out:[['衝量 J（面積）','6.0 N·s','J=\\int Fdt'],['平均力',f1(Fa,0)+' N','\\frac{J}{T}'],['最大的力',f1(F0,0)+' N','F_0=\\frac{\\pi}{2}\\frac{J}{T}']],say:s.T<=20?'時間很短，力又高又窄。':s.T>=70?'時間拉長以後，力變得又低又寬，這就是緩衝。':'面積永遠是 6.0 N·s，時間和力互相消長。'}}},
expl:{side:1,cmp:1,still:1,hue:HW,h:290,ctl:[{k:'v1',n:'甲的速率（往右）',u:'m/s',min:1,max:6,step:.5,v:4},{k:'v2',n:'乙的速率',u:'m/s',min:1,max:6,step:.5,v:3},{k:'q',n:'乙的方向',u:'°',min:30,max:150,step:5,v:100}],
 draw(s){const q=rad(s.q),A=[s.v1,0],B=[s.v2*cos(q),s.v2*sin(q)],C=[-A[0]-B[0],-A[1]-B[1]],O=[130,118],k=11,r=8;let g=ring(...O,16,'gl dash');
  [[A,'甲','r'],[B,'乙','r'],[C,'丙','r']].forEach(([v,n])=>{const L=hypot(...v);if(L<.1){g+=disc(O[0],O[1],r,BLU);return}const e=[v[0]/L,v[1]/L],x=O[0]+e[0]*24,y=O[1]-e[1]*24;g+=av(x,y,v[0],v[1],k)+disc(x,y,r,BLU);const X=x+v[0]*k+e[0]*13,Y=y-v[1]*k-e[1]*13;g+=T(n1(X),n1(Y+5),n,'bd')});
  const z=9,P=[272,252],a=[P[0]+A[0]*z,P[1]],b=[a[0]+B[0]*z,a[1]-B[1]*z];g+=arr(...P,...a,'v')+arr(...a,...b,'v')+(hypot(...C)>.5?arr(...b,...P,'v'):'')+T(300,274,'頭尾相接','sm');
  const L=hypot(...C);return{svg:g,out:[['丙的速率',L.toFixed(1)+' m/s'],['丙的水平速度',sg(+C[0].toFixed(1)||0)+' m/s','-(v_{1x}+v_{2x})'],['丙的鉛直速度',sg(+C[1].toFixed(1)||0)+' m/s','-(v_{1y}+v_{2y})']],say:'三個動量加起來是零，所以頭尾相接一定回到起點。'}}},
com:{side:1,cmp:1,still:1,hue:HW,h:230,ctl:[{k:'k',n:'右邊變重的程度 k',u:'m⁻¹',min:0,max:20,step:.5,v:2}],
 draw(s){const k=s.k,x=(1/2+k/3)/(1+k/2),X=q=>40+q*280,n=28,M=1+k;let g='';for(let i=0;i<n;i++){const q=(i+.5)/n,l=(1+k*q)/M;g+=`<rect x="${n1(X(i/n))}" y="96" width="${n1(280/n+.4)}" height="26" style="fill:light-dark(#8a5a1f,#e0b070);opacity:${(.15+.85*l).toFixed(2)}"/>`}
  g+=`<rect x="40" y="96" width="280" height="26" class="gl"/><path d="M${n1(X(x))} 123l-16 30h32z" style="fill:var(--x)"/>`+seg2(X(.5),84,X(.5),134)+T(X(.5),78,'中點','sm')+seg2(X(2/3),84,X(2/3),134)+T(X(2/3)+6,60,'2/3','sm')+seg2(X(2/3),66,X(2/3),84)+T(40,150,'0','sm')+T(320,150,'1.0 m','sm')+T(X(x),174,'質心','bd');
  return{svg:g,out:[['質心的位置 x',x.toFixed(3)+' m','\\frac{\\int x\\lambda dx}{\\int\\lambda dx}'],['右端和左端的密度比',f1(1+k)+' 倍','1+k']],say:!k?'密度均勻，質心在正中間。':k<8?'右邊愈重，質心愈往右移。':'質心愈來愈接近 2/3，但是不會超過。那是左端密度為零的情形。'}}},
koe:{side:1,cmp:1,still:1,hue:HW,h:290,ctl:[{k:'a',n:'甲的速度（1.0 kg）',u:'m/s',min:-6,max:6,step:1,v:6,fmt:x=>sg(x,0)+' m/s'},{k:'b',n:'乙的速度（3.0 kg）',u:'m/s',min:-4,max:4,step:1,v:-1,fmt:x=>sg(x,0)+' m/s'}],
 draw(s){const a=s.a,b=s.b,V=(a+3*b)/4,K=.5*a*a+1.5*b*b,Kc=2*V*V,Kr=.375*(a-b)**2,k=13,w=300/44;let g=seg2(14,110,346,110,'gl')+cart(96,110,44,RED,22)+cart(240,110,74,BLU,34)+T(96,96,'甲','bd')+T(240,92,'乙','bd')+av(96,62,a,0,k)+av(240,50,b,0,k);const c=(96+3*240)/4;
  g+=`<path d="M${c} 116l-8 14h16z" style="fill:var(--x)"/>`+T(c,146,'質心','sm')+av(c+22,140,V,0,k);
  g+=T(30,186,'兩台車的總動能','sm','start')+rect(30,192,.5*a*a*w,22,RED)+rect(30+.5*a*a*w,192,1.5*b*b*w,22,BLU)+T(30,238,'質心的動能（綠）＋相對運動的動能（橘）','sm','start')+rect(30,244,Kc*w,22,'fill:var(--x)')+rect(30+Kc*w,244,Kr*w,22,'fill:light-dark(#d9730d,#ffb067)');
  return{svg:g,out:[['質心的速度',sg(+V.toFixed(2)||0,2)+' m/s','v_{cm}=\\frac{P}{M}'],['質心的動能',f1(Kc)+' J','\\frac{1}{2}Mv_{cm}^2'],['碰撞最多能用掉',f1(Kr)+' J','\\frac{1}{2}\\mu v_{rel}^2']],say:a===b?'兩台車速度相同，沒有相對運動，不會碰撞。':abs(V)<.01?'總動量是零，全部的動能都可以在碰撞中用掉。':'兩條長條一樣長。綠色那一份，碰撞碰不到。'}}},
col1:{side:1,cmp:1,still:1,hue:HW,h:270,ctl:[{k:'t',n:'時間 t',u:'s',min:-1,max:1,step:.05,v:-.6,fmt:x=>sg(x,2)+' s'},{k:'e',n:'恢復係數 e',u:'',min:0,max:1,step:.1,v:1,fmt:x=>x.toFixed(1)},{k:'m',n:'藍球的質量',u:'kg',min:1,max:5,step:1,v:3}],
 draw(s){const {t,e,m}=s,M=1+m,V=4/M,v1=t<0?4:V-e*m/M*4,v2=t<0?0:V+e/M*4,r1=11,r2=11*Math.cbrt(m),d=r1+r2,k=33,row=(y,u,o)=>{const x1=o-r1*0-d/2+(v1-u)*t*k,x2=o+d/2+(v2-u)*t*k;return seg2(10,y+r2+1,350,y+r2+1,'gl thin')+av(x1,y-r2-7,v1-u,0,12)+av(x2,y-r2-7,v2-u,0,12)+disc(x1,y,r1,RED)+disc(x2,y,r2,BLU)};
  const g=T(14,22,'地面看到的','sm','start')+row(78,0,176)+T(14,150,'質心看到的','sm','start')+row(206,V,180)+`<path d="M180 230v-48" class="gl dash"/>`;
  return{svg:clip('mo-c1',0,0,360,270,g),out:[['紅球的速度',sg(+v1.toFixed(2)||0,2)+' m/s'],['藍球的速度',sg(v2,2)+' m/s'],['質心的速度',V.toFixed(2)+' m/s','v_{cm}=\\frac{m_1u_1}{M}'],['損失的動能',f1(.5*m/M*16*(1-e*e))+' J','\\frac{1}{2}\\mu u_1^2(1-e^2)']],say:t<0?'碰撞前。質心看到兩顆球從兩邊靠近。':e===1?'質心看來，兩顆球各自用原來的速率往回走。':!e?'黏在一起，質心看來兩顆球都停下來了。':'質心看來，兩顆球的速率都變成原來的 '+e.toFixed(1)+' 倍。'}}},
col2:{side:1,cmp:1,still:1,hue:HW,h:290,ctl:[{k:'b',n:'偏離的程度（兩圓心的距離＝1）',u:'',min:0,max:.95,step:.05,v:.5,fmt:x=>x.toFixed(2)},{k:'m',n:'靶的質量是入射的幾倍',u:'',min:.5,max:3,step:.5,v:1,fmt:x=>x.toFixed(1)+' 倍'}],
 draw(s){const c=sq(1-s.b*s.b),n=[c,-s.b],m=s.m,w=2/(1+m)*c,v2=[w*n[0],w*n[1]],v1=[1-m*v2[0],-m*v2[1]],D=44,O=[196,138],A=[O[0]-n[0]*D,O[1]+n[1]*D],k=92;
  let g=seg2(8,n1(A[1]),n1(A[0]),n1(A[1]))+arr(10,A[1],70,A[1],'v')+disc(...A,D/2,RED+';opacity:.85')+disc(...O,D/2,BLU+';opacity:.85')+seg2(n1(A[0]-n[0]*12),n1(A[1]+n[1]*12),n1(O[0]+n[0]*64),n1(O[1]-n[1]*64))+av(...A,...v1,k)+av(...O,...v2,k);
  const L1=hypot(...v1),L2=hypot(...v2),an=L1<.02?null:Math.acos(Math.max(-1,Math.min(1,(v1[0]*v2[0]+v1[1]*v2[1])/L1/L2)))*180/PI;
  return{svg:clip('mo-c2',0,0,360,290,g),out:[['入射（紅）的速率',L1.toFixed(2)+' u'],['靶（藍）的速率',L2.toFixed(2)+' u'],['兩個方向的夾角',an===null?'紅球停下來':f1(an,0)+'°']],say:an===null?'質量相同又正面撞上，紅球把動量全部交給藍球。':m===1?'質量相同，不管撞得多偏，夾角都是 90°。':m<1?'靶比較輕，夾角小於 90°。':'靶比較重，夾角大於 90°。'}}},
sand:{side:1,cmp:1,still:1,hue:HW,h:280,seg:{k:'o',v:'in',o:[['in','接住沙子'],['out','漏掉沙子']]},ctl:[{k:'t',n:'時間 t',u:'s',min:0,max:8,step:.5,v:4}],
 draw(s){const i=s.o==='in',t=s.t,M=i?20+2*t:20-2*t,V=i?t=>60/(20+2*t):()=>3,v=V(t),x=i?30*log(1+t/10):3*t,X=52+x*10.4,h=5+(M-4)*.85;
  let g=seg2(6,120,354,120,'gl')+`<path d="M${n1(X-30)} 74v36h60v-36" class="gl"/>`+rect(X-28,110-h,56,h,'fill:light-dark(#c99a3f,#e0b860)')+ball(n1(X-18),114,6,'dk')+ball(n1(X+18),114,6,'dk')+av(X+32,92,v,0,14);
  for(let j=0;j<5;j++)g+=i?ball(n1(X-6+(j%3)*6),20+j*11,2,'b2'):ball(n1(X-3-(j%2)*2),113+j*1.4,1.8,'b2');
  const Tx=q=>46+q*36,Y=q=>254-q*28;g+=arr(46,254,352,254,'dkl')+arr(46,254,46,150,'dkl')+T(56,160,'車速 v（m/s）','sm','start')+T(350,272,'時間 t（s）','sm','end')+T(40,Y(3)+5,'3','sm','end')+pl(q=>[Tx(q),Y(V(q))],0,8,'ln v')+seg2(Tx(t),254,Tx(t),Y(v))+ball(Tx(t),Y(v),6,'b1');
  return{svg:g,out:[['車和沙的質量',f1(M,0)+' kg'],['車速 v',v.toFixed(2)+' m/s',i?'v=\\frac{m_0v_0}{m_0+kt}':'v=v_0'],['車的動量',f1(M*v,0)+' kg·m/s','p=mv']],say:i?'新來的沙子沒有水平速度，要由車子帶著走，所以車子變慢，動量固定。':'漏掉的沙子帶走自己的動量，速度和車子相同，車速不變。'}}},
rkt:{side:1,cmp:1,still:1,hue:HW,h:290,ctl:[{k:'t',n:'時間 t',u:'s',min:0,max:180,step:5,v:80},{k:'f',n:'燃料占總質量',u:'%',min:50,max:90,step:5,v:80,fmt:x=>x.toFixed(0)+'%'}],
 draw(s){const tb=2*s.f,D=t=>3*log(200/(200-Math.min(t,tb))),V=t=>D(t)-.0098*t,t=Math.min(s.t,tb),X=q=>50+q*1.36,Y=v=>250-v*32,m=20-t*.1;
  let g=arr(50,250,302,250,'dkl')+arr(50,250,50,12,'dkl')+T(60,22,'速率 v（km/s）','sm','start')+T(300,270,'時間 t（s）','sm','end')+[2,4,6].map(q=>T(44,Y(q)+5,q,'sm','end')).join('')+[50,100].map(q=>T(X(q),268,q,'sm')).join('')+pl(q=>[X(q),Y(D(q))],0,tb,'gl dash')+pl(q=>[X(q),Y(V(q))],0,tb,'ln v')+seg2(X(t),250,X(t),Y(V(t)))+ball(X(t),Y(V(t)),6,'b1');
  const H=120,fu=H*(m-20*(1-s.f/100))/20;g+=`<path d="M314 ${230-H}Q328 ${206-H} 342 ${230-H}V230H314z" class="gl"/>`+rect(316,229-fu,24,fu,'fill:#f08a00')+(t<tb&&t>0?`<path d="M318 232h20l-10 34z" style="fill:#f08a00"/>`:'')+T(328,284,'燃料','sm');
  const a=t<tb?300/m-9.8:-9.8;return{svg:g,out:[['剩下的質量',f1(m)+' 公噸'],['速率 v',V(t).toFixed(2)+' km/s','v=v_e\\ln\\frac{m_0}{m}-gt'],['加速度 a',sg(a)+' m/s²','a=\\frac{kv_e}{m}-g'],['燒完時的速率',V(tb).toFixed(2)+' km/s']],say:s.t>=tb?'燃料已經用完，推力消失，只剩重力。':t<40?'一開始很重，加速度不大，重力扣掉了不少。':'質量愈來愈小，推力固定，加速度愈來愈大。'}}},
hail:{side:1,cmp:1,still:1,hue:HW,h:270,seg:{k:'o',v:'s',o:[['s','黏住'],['b','原速率彈回']]},ctl:[{k:'n',n:'每秒撞上的顆數',u:'顆',min:5,max:200,step:5,v:20}],
 draw(s){const B=s.o==='b',J=B?.04:.02,N=s.n,F=N*J,w=.03,X=t=>50+t*290,M=[2,4,8,16].find(q=>q>=F*1.55+J*26),Y=f=>214-f*180/M,rn=i=>{const x=sin(i*127.1+3.7)*43758.5;return x-Math.floor(x)},hits=[...Array(N+Math.ceil(N*.1))].map((_,i)=>(i+.25+.5*rn(i))/N-.05),f=t=>{let a=0;for(const h of hits){const q=(t-h)/w;if(q>0&&q<1)a+=J/w*PI/2*sin(PI*q)}return a};
  const g=arr(50,214,354,214,'dkl')+arr(50,214,50,12,'dkl')+T(60,22,'板子受的力（N）','sm','start')+T(352,234,'時間（1 秒內）','sm','end')+[M/2,M].map(q=>T(44,Y(q)+5,q,'sm','end')).join('')+clip('mo-ha',50,26,304,190,pl(t=>[X(t),Y(f(t))],0,1,'ln f',420,'stroke-width:2'))+`<path d="M50 ${n1(Y(F))}H345" class="gl dash" style="stroke-width:2.400"/>`+T(58,258,'一次一次的力（紫）和平均（虛線）','sm','start');
  return{svg:g,out:[['每顆的動量改變',J.toFixed(3)+' kg·m/s',B?'2mv':'mv'],['平均力',F.toFixed(2)+' N','\\bar{F}=\\frac{N}{\\Delta t}\\Delta p']],say:N<30?'看得出一次一次的撞擊，中間常常沒有力。':N<110?'撞擊開始重疊，力不再降到零。':'撞擊的次數很多，力只在平均值附近小幅起伏。'}}},
defl:{side:1,cmp:1,still:1,hue:HW,h:290,ctl:[{k:'m',n:'m₂ 是 m₁ 的幾倍',u:'',min:.1,max:3,step:.1,v:.5,fmt:x=>x.toFixed(1)+' 倍'},{k:'q',n:'質心看到的轉向',u:'°',min:0,max:180,step:5,v:90}],
 draw(s){const m=s.m,V=1/(1+m),r=m/(1+m),k=150,O=[150,150],C=[O[0]+V*k,O[1]],q=rad(s.q),P=[C[0]+r*k*cos(q),C[1]-r*k*sin(q)],v=[P[0]-O[0],O[1]-P[1]],an=Math.atan2(v[1],v[0])*180/PI,L=hypot(...v)/k,one=abs(m-1)<.01,mx=m<1&&!one?Math.asin(m)*180/PI:one?90:180;
  let g=ring(...C,r*k,'gl')+seg2(14,150,346,150,'gl thin')+arr(...C,...P,'dkl')+seg2(...O,...C,'gl');if(m<1&&!one){const a=Math.asin(m),l=k*1.02;g+=seg2(...O,n1(O[0]+l*cos(a)),n1(O[1]-l*sin(a)))}
  if(L>.04)g+=arr(...O,...P,'v');g+=ball(...O,5,'dk')+ball(...C,4,'b2')+T(O[0]-8,170,'起點','sm','end');
  return{svg:g,out:[['地面看到的偏轉',L<.02?'停下來':f1(abs(an),0)+'°'],['碰撞後的速率',L.toFixed(2)+' u'],['最多的偏轉',mx===180?'180°（可以彈回）':(one?'接近 ':'')+f1(mx,0)+'°','\\sin\\theta_{max}=\\frac{m_2}{m_1}']],say:one?'質量相同，起點剛好在圓上。':m<1?'起點在圓的外面。虛線是切線，偏轉不會超過它。':'起點在圓的裡面，任何方向都可以，包括往回彈。'}}}
});
}
