// 運動的描述的互動圖。載入後併進 SIMS。位置綠、速度藍、加速度紅
{
const HW={x1:1,x:'x',r:'x',R:'x',v:'v',V:'v',a:'a',A:'a',g:'a'},g0=9.8,n1=x=>(+x).toFixed(1),abs=Math.abs,sq=Math.sqrt,{sin,cos,tan,hypot}=Math;
const sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+abs(x).toFixed(n);
const pl=(f,a,b,c,n=90,st='')=>{let d='';for(let i=0;i<=n;i++)d+=(i?'L':'M')+f(a+(b-a)*i/n).map(n1).join(' ');return`<path d="${d}" class="${c}" style="fill:none;${st}"/>`};
const area=(f,a,b,y0,st,n=60)=>{let d='';for(let i=0;i<=n;i++)d+=(i?'L':'M')+f(a+(b-a)*i/n).map(n1).join(' ');return`<path d="${d}L${n1(f(b)[0])} ${n1(y0)}L${n1(f(a)[0])} ${n1(y0)}z" style="${st}"/>`};
const clip=(id,x,y,w,h,g)=>`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${g}</g>`;
const RA='fill:var(--a);opacity:.22',VA='fill:var(--v);opacity:.22',ring=(x,y,r,c='gl dash')=>`<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" class="${c}" style="fill:none"/>`;
Object.assign(SIMS,{
sec:{side:1,cmp:1,still:1,hue:HW,h:290,ctl:[{k:'t',n:'時刻 t',u:'s',min:0,max:3,step:.1,v:.5},{k:'d',n:'時間間隔 Δt',u:'s',min:.05,max:1,step:.05,v:1,fmt:x=>x.toFixed(2)+' s'}],
 draw(s){const f=t=>t**3-6*t*t+9*t,V=t=>3*t*t-12*t+9,X=t=>44+t*74,Y=x=>226-x*44,{t,d}=s,q=t+d,m=(f(q)-f(t))/d,v=V(t);
  let g=arr(X(0),Y(0),352,Y(0),'dkl')+arr(X(0),272,X(0),14,'dkl')+T(54,24,'位置 x（m）','sm','start')+T(352,Y(0)+20,'時間 t（s）','sm','end')+T(36,Y(4)+5,'4','sm','end')+[1,2,3].map(i=>T(X(i),Y(0)+18,i,'sm')).join('');
  g+=clip('ki-sec',44,32,310,246,pl(u=>[X(u),Y(f(u))],0,4.15,'ln x')+pl(u=>[X(u),Y(f(t)+m*(u-t))],-1,5,'gl dash',2)+pl(u=>[X(u),Y(f(t)+v*(u-t))],t-.75,t+.75,'ln v',2))+ball(X(q),Y(f(q)),5,'b2')+ball(X(t),Y(f(t)),6,'dk');
  return{svg:g,out:[['平均速度',sg(m,2)+' m/s','\\frac{\\Delta x}{\\Delta t}'],['瞬時速度 v',sg(v,2)+' m/s','v=3t^2-12t+9'],['兩者的差',sg(m-v,2)+' m/s']],say:d<=.1?'割線幾乎和切線重合，平均速度很接近瞬時速度。':'把時間間隔縮短，割線會慢慢轉向切線。'}}},
inta:{side:1,cmp:1,still:1,hue:HW,h:340,ctl:[{k:'t',n:'時間 t',u:'s',min:0,max:5,step:.1,v:3},{k:'v0',n:'初速 v₀',u:'m/s',min:-4,max:4,step:1,v:-2,fmt:x=>sg(x,0)+' m/s'}],
 draw(s){const {t,v0}=s,a=u=>4-2*u,v=u=>v0+4*u-u*u,x=v0*t+2*t*t-t**3/3,X=u=>42+u*58,Ya=q=>74-q*9,Yv=q=>258-q*7.6;
  let g=area(u=>[X(u),Ya(a(u))],0,t,Ya(0),RA)+pl(u=>[X(u),Ya(a(u))],0,5,'ln a',2)+arr(X(0),Ya(0),352,Ya(0),'dkl')+arr(X(0),134,X(0),12,'dkl')+T(52,22,'加速度 a（m/s²）','sm','start')+T(352,Ya(0)-7,'t（s）','sm','end')+T(36,Ya(4)+5,'4','sm','end');
  g+=area(u=>[X(u),Yv(v(u))],0,t,Yv(0),VA)+pl(u=>[X(u),Yv(v(u))],0,5,'ln v')+arr(X(0),Yv(0),352,Yv(0),'dkl')+arr(X(0),330,X(0),170,'dkl')+T(52,176,'速度 v（m/s）','sm','start')+T(36,Yv(v0)+5,sg(v0,0),'sm','end')+[1,2,3,4,5].map(i=>T(X(i),Yv(0)+17,i,'sm')).join('')+seg2(X(t),Ya(a(t)),X(t),Yv(v(t)))+ball(X(t),Ya(a(t)),5,'dk')+ball(X(t),Yv(v(t)),6,'b1');
  return{svg:g,out:[['紅色面積（速度的變化）',sg(4*t-t*t)+' m/s','\\int_0^ta\\,dt'],['速度 v',sg(v(t))+' m/s','v=v_0+4t-t^2'],['藍色面積（位移）',sg(x)+' m','\\int_0^tv\\,dt']],say:abs(t-2)<.05?'加速度剛好是零，速度到達最大。':t<2?'加速度是正的，速度一直增加。':'加速度變成負的，速度開始減少。'}}},
dec3:{side:1,cmp:1,still:1,hue:HW,h:310,ctl:[{k:'t',n:'時間 t',u:'s',min:0,max:20,step:.5,v:3}],
 draw(s){const t=s.t,V=[u=>Math.max(0,6-1.2*u),u=>6*Math.exp(-.2*u),u=>6/(1+.2*u)],P=[u=>{const q=Math.min(u,5);return 6*q-.6*q*q},u=>30*(1-Math.exp(-.2*u)),u=>30*Math.log(1+.2*u)],C=['ln a','ln v','ln x'],N=['固定','和 v 成正比','和 v² 成正比'],X=u=>42+u*15,Y=v=>150-v*19;
  let g=arr(42,150,352,150,'dkl')+arr(42,150,42,14,'dkl')+T(52,22,'速率 v（m/s）','sm','start')+T(352,168,'時間 t（s）','sm','end')+T(36,Y(6)+5,'6','sm','end')+T(X(5),168,'5','sm')+T(X(10),168,'10','sm')+seg2(X(t),150,X(t),30);
  V.forEach((f,i)=>g+=pl(u=>[X(u),Y(f(u))],0,20,C[i],120)+ball(X(t),Y(f(t)),4.5,'dk'));
  const Z=x=>64+x*5.6;P.forEach((p,i)=>{const y=212+i*36;g+=seg2(Z(0),y+5,350,y+5,'gl')+`<path d="M${n1(Z(p(t))-16)} ${y-6}h30l-6 10h-20z" class="${C[i].slice(3)==='a'?'b1h':C[i].slice(3)==='v'?'b1':''}" style="${i===2?'fill:var(--x)':i?'':'fill:var(--a)'}"/>`+T(8,y-14,'加速度大小'+N[i],'sm','start')});
  return{svg:g,out:[['加速度固定：速率／距離',`${f1(V[0](t))} m/s／${f1(P[0](t))} m`,'a=-1.2'],['和 v 成正比：速率／距離',`${f1(V[1](t))} m/s／${f1(P[1](t))} m`,'a=-0.20v'],['和 v² 成正比：速率／距離',`${f1(V[2](t))} m/s／${f1(P[2](t))} m`,'a=-\\frac{v^2}{30}']],say:t<5?'三艘船都在減速。速率愈小，後兩艘的加速度也愈小。':t===5?'加速度固定的船剛好停下，走了 15 m。':'紅色已經停了。藍色愈來愈接近 30 m，綠色還會繼續走下去。'}}},
vecr:{side:1,cmp:1,still:1,hue:HW,h:290,ctl:[{k:'t',n:'時間 t',u:'s',min:0,max:6.2,step:.1,v:.7}],
 draw(s){const t=s.t,k=44,X=x=>180+x*k,Y=y=>145-y*k,x=3*cos(t),y=2*sin(t),vx=-3*sin(t),vy=2*cos(t),v=hypot(vx,vy),d=(vx*-x+vy*-y)/v,A=Math.acos(d/hypot(x,y))*180/PI,q=.72;
  let g=arr(14,145,350,145,'dkl')+arr(180,280,180,12,'dkl')+T(348,164,'x','bd')+T(194,22,'y','bd')+pl(u=>[X(3*cos(u)),Y(2*sin(u))],0,2*PI,'gl dash')+arr(X(0),Y(0),X(x),Y(y),'x')+arr(X(x),Y(y),X(x+vx*q),Y(y+vy*q),'v')+arr(X(x),Y(y),X(x-x*.55),Y(y-y*.55),'a')+ball(X(x),Y(y),6,'dk');
  return{svg:g,out:[['速率 v',v.toFixed(2)+' m/s','v=\\sqrt{v_x^2+v_y^2}'],['速度和加速度的夾角',f1(A,0)+'°'],['速率的變化率',sg(+d.toFixed(2)||0,2)+' m/s²','\\frac{\\vec{v}\\cdot\\vec{a}}{v}']],say:abs(A-90)<3?'兩個箭頭幾乎垂直，這一瞬間速率幾乎不變。':A<90?'夾角小於 90°，速率正在增加。':'夾角大於 90°，速率正在減小。'}}},
proj:{side:1,cmp:1,still:1,hue:HW,h:290,ctl:[{k:'t',n:'時間 t',u:'s',min:0,max:2.6,step:.1,v:1},{k:'q',n:'仰角 θ',u:'°',min:35,max:60,step:5,v:45,pm:1}],
 draw(s){const v0=20,th=rad(s.q),tm=24/(v0*cos(th)),c=v0*cos(th),w=v0*sin(th),k=8.2,X=x=>30+x*k,Y=y=>268-y*5.6,H=24*tan(th),t=s.t,hit=t>=tm,u=Math.min(t,tm),lx=c*u,ly=w*u,y=ly-4.9*u*u,ty=H-4.9*u*u,fl=2*w/g0;
  let g=clip('ki-prj',6,8,350,266,pl(a=>[X(c*a),Y(w*a)],0,tm,'gl dash',2)+pl(a=>[X(c*a),Y(w*a-4.9*a*a)],0,Math.min(fl,38/c),'gl thin'))+seg2(6,268,354,268,'gl')+pl(a=>[X(c*a),Y(w*a-4.9*a*a)],0,Math.max(.01,u),'ln v')+seg2(X(24),Y(H),X(24),Y(ty))+ring(X(24),Y(H),9)+ball(X(24),Y(ty),9,'b2');
  if(u>.25)g+=arr(X(lx),Y(ly),X(lx),Y(y),'a');g+=ball(X(lx),Y(ly),3.5,'dk')+ball(X(lx),Y(y),6,'b1');
  return{svg:g,out:[['沿直線走的距離',f1(v0*u)+' m','v_0t'],['落下的距離',f1(4.9*u*u)+' m','\\frac{1}{2}gt^2'],['相遇的時刻',tm.toFixed(2)+' s','\\frac{24}{v_0\\cos\\theta}']],say:hit?'打中了。球和靶落下的距離完全相同。':'球離開虛線的距離，和靶落下的距離一樣多。'}}},
rel:{side:1,cmp:1,still:1,hue:HW,h:280,seg:{k:'m',v:'g',o:[['g','地面觀察者'],['c','車上觀察者']]},ctl:[{k:'t',n:'時間 t',u:'s',min:0,max:2,step:.1,v:1.3},{k:'V',n:'車速 V',u:'m/s',min:0,max:6,step:1,v:4}],
 draw(s){const {t,V}=s,gr=s.m==='g',k=18,x0=gr?48:180,cx=gr?x0+V*t*k:180,y=9.8*t-4.9*t*t,Y=q=>200-q*24,vy=9.8-9.8*t,gx=gr?0:-V*t*k;let g=seg2(0,250,360,250,'gl');
  for(let i=-2;i<9;i++){const p=((i*64+20+gx)%576+576)%576-64;if(p<352&&p>-20)g+=`<path d="M${n1(p)} 250v-12M${n1(p-7)} 238h14" class="gl"/>`}
  g+=`<rect x="${n1(cx-34)}" y="214" width="68" height="20" rx="5" class="b1"/>`+ball(cx-20,240,8,'dk')+ball(cx+20,240,8,'dk');
  g+=pl(u=>[gr?x0+V*u*k:cx,Y(9.8*u-4.9*u*u)],0,2,'gl dash')+(t?pl(u=>[gr?x0+V*u*k:cx,Y(9.8*u-4.9*u*u)],0,t,'ln x'):'');
  const px=cx,py=Y(y),q=4.6,vx=gr?V:0;if(hypot(vx,vy)>.3)g+=arr(px,py,px+vx*q*1.6,py-vy*q*1.6*.75,'v');g+=ball(px,py,7,'b2')+T(12,24,gr?'站在地面看':'站在車上看','bd','start');
  return{svg:g,out:[['水平速度',f1(vx)+' m/s','v_x'],['鉛直速度',sg(+vy.toFixed(1)||0)+' m/s','v_y=9.8-9.8t'],['加速度',g0+' m/s²，向下']],say:gr?(V?'地面看到拋物線。球和車的水平速度相同，所以會落回車上。':'車子不動，兩個觀察者看到的完全相同。'):'車上永遠看到直線，和車速無關。'}}},
circ:{side:1,cmp:1,still:1,hue:HW,h:300,ctl:[{k:'t',n:'時間 t',u:'s',min:0,max:2.5,step:.1,v:.8},{k:'al',n:'角加速度 α',u:'rad/s²',min:.5,max:3,step:.5,v:1.5}],
 draw(s){const {t}=s,al=s.al,w=al*t,q=.5*al*t*t,R=.5,k=190,O=[180,150],rr=R*k,x=O[0]+rr*cos(q),y=O[1]-rr*sin(q),at=R*al,an=R*w*w,m=hypot(at,an),z=78/Math.max(.9,m),h=[-sin(q),-cos(q)],n=[-cos(q),sin(q)];
  const a1=[x+h[0]*at*z,y+h[1]*at*z],a2=[x+n[0]*an*z,y+n[1]*an*z],aa=[a1[0]+a2[0]-x,a1[1]+a2[1]-y],V=Math.min(95,R*w*42);
  let g=ring(...O,rr,'gl')+seg2(...O,x,y)+seg2(...O,O[0]+rr,O[1])+ball(...O,3.5,'dk');if(q>.02)g+=pl(u=>[O[0]+rr*cos(u),O[1]-rr*sin(u)],0,Math.min(q,2*PI),'ln x');
  if(V>4)g+=arr(x,y,x+h[0]*V,y+h[1]*V,'v');if(an*z>5)g+=seg2(...a1,...aa)+seg2(...a2,...aa)+`<g opacity=".45">${arr(x,y,...a1,'a')+arr(x,y,...a2,'a')}</g>`;g+=arr(x,y,...aa,'a')+ball(x,y,6,'b1');
  return{svg:g,out:[['切線分量',at.toFixed(2)+' m/s²','a_t=R\\alpha'],['法向分量',an.toFixed(2)+' m/s²','a_n=R\\omega^2'],['轉過的角度',f1(q*180/PI,0)+'°','\\theta=\\frac{1}{2}\\alpha t^2']],say:!t?'還沒有速率，加速度完全沿著切線。':an<at*.95?'切線分量比較大，加速度偏向前進的方向。':an<at*1.1?'兩個分量差不多，加速度和切線夾 45°。':'法向分量比較大，加速度愈來愈指向圓心。'}}},
osc:{side:1,cmp:1,still:1,hue:HW,h:290,ctl:[{k:'x',n:'車子的水平位置 x',u:'m',min:10,max:110,step:1,v:32,pm:1,fmt:x=>x.toFixed(0)+' m'},{k:'v',n:'速率 v',u:'m/s',min:5,max:20,step:1,v:15,fmt:x=>x.toFixed(0)+' m/s'}],
 draw(s){const b=1/16,H=10,f=x=>H*sin(x*b),d=x=>H*b*cos(x*b),e=x=>-H*b*b*sin(x*b),k=3,X=x=>x*k,Y=y=>145-y*k,x=s.x,p=d(x),K=e(x)/(1+p*p)**1.5,rho=1/Math.max(1e-9,abs(K)),an=s.v**2/rho,L=hypot(1,p),n=[-p/L*Math.sign(K),1/L*Math.sign(K)],r=rho*k;
  let g='';if(r<600)g+=clip('ki-osc',2,2,356,286,ring(X(x)+n[0]*r,Y(f(x))-n[1]*r,r)+ball(X(x)+n[0]*r,Y(f(x))-n[1]*r,4,'b2'));
  g+=pl(u=>[X(u),Y(f(u))],0,120,'gl',120,'stroke-width:4')+arr(X(x),Y(f(x)),X(x)+1/L*s.v*3.2,Y(f(x))-p/L*s.v*3.2,'v');const l=an*7;if(l>5)g+=arr(X(x),Y(f(x)),X(x)+n[0]*l,Y(f(x))-n[1]*l,'a');g+=ball(X(x),Y(f(x)),7,'b1');
  return{svg:g,out:[['曲率半徑 ρ',rho>1e3?'超過 1000 m':f1(rho,0)+' m'],['法向加速度',an.toFixed(1)+' m/s²','a_n=\\frac{v^2}{\\rho}']],say:rho<27?'坡頂和谷底彎得最急。坡頂的加速度向下，谷底向上。':rho>200?'這一段幾乎是直的，加速度接近零。':'加速度永遠指向彎曲的內側，也就是圓心那一邊。'}}},
plat:{side:1,cmp:1,still:1,hue:HW,h:310,ctl:[{k:'t',n:'時間 t',u:'s',min:0,max:5,step:.1,v:2.5},{k:'w',n:'轉盤的角速度 ω',u:'rad/s',min:0,max:1.5,step:.1,v:.5}],
 draw(s){const {t,w}=s,u=1.2,k=20,O=[180,155],q=w*t,r=u*t,P=(r,q)=>[O[0]+r*k*cos(q),O[1]-r*k*sin(q)],p=P(r,q),er=[cos(q),-sin(q)],et=[-sin(q),-cos(q)],ar=-r*w*w,at=2*u*w,z=30;
  let g=`<circle cx="${O[0]}" cy="${O[1]}" r="${6*k}" class="gl"/>`+[0,1,2,3,4,5].map(i=>{const a=q+i*PI/3;return seg2(...O,...P(6,a).map(n1),i?'gl thin':'gl dash')}).join('')+(t?pl(a=>P(u*a,w*a),0,t,'ln x'):'')+ball(...O,4,'dk');
  const A=(e,m,c,f)=>abs(m*f)>4?arr(p[0],p[1],p[0]+e[0]*m*f,p[1]+e[1]*m*f,c):'';const M=Math.max(1,hypot(ar,at)/2.4),V=Math.max(1,hypot(u,r*w)/3.4);g+=A([er[0]*u+et[0]*r*w,er[1]*u+et[1]*r*w],1/V,'v',26)+A(er,ar/M,'a',z)+A(et,at/M,'a',z)+ball(...p,7,'b1');
  return{svg:g,out:[['離中心的距離 r',f1(r)+' m','r=ut'],['沿半徑的加速度',sg(+ar.toFixed(2)||0,2)+' m/s²','a_r=-r\\omega^2'],['沿切線的加速度',at.toFixed(2)+' m/s²','a_{\\theta}=2\\dot{r}\\omega']],say:!w?'轉盤不轉，路徑是直線，沒有加速度。':'走得愈遠，沿半徑的分量愈大。沿切線的分量和距離無關，一直不變。'}}},
cyc:{side:1,cmp:1,still:1,hue:HW,h:310,ctl:[{k:'q',n:'車輪轉過的角度 θ',u:'°',min:20,max:340,step:5,v:120,pm:1}],
 draw(s){const R=30,x0=84,gy=170,q=rad(s.q),P=a=>[x0+R*(a-sin(a)),gy-R*(1-cos(a))],p=P(q),c=[x0+R*q,gy-R],rho=4*sin(q/2),v=2*sin(q/2),L=hypot(1-cos(q),sin(q)),t=[(1-cos(q))/L,-sin(q)/L],n=[-t[1],t[0]],r=rho*R;
  let g=clip('ki-cyc',2,2,356,306,ring(p[0]+n[0]*r,p[1]+n[1]*r,r)+ball(p[0]+n[0]*r,p[1]+n[1]*r,4,'b2'))+seg2(4,gy,356,gy,'gl')+pl(P,0,2*PI,'ln x')+ring(...c,R,'gl')+seg2(...c,...p,'gl thin')+ball(...c,3,'dk')+arr(p[0],p[1],p[0]+t[0]*v*28,p[1]+t[1]*v*28,'v')+arr(p[0],p[1],p[0]+(c[0]-p[0])*.86,p[1]+(c[1]-p[1])*.86,'a')+ball(...p,6,'b1');
  return{svg:g,out:[['速率',v.toFixed(2)+' V','v=2V\\sin\\frac{\\theta}{2}'],['加速度的大小','V²/R，指向輪心'],['路徑的曲率半徑 ρ',rho.toFixed(2)+' R']],say:abs(s.q-180)<3?'最高點：速率是 2V，曲率半徑是輪子半徑的 4 倍。':s.q<60||s.q>300?'接近地面時速率很小，路徑彎得很急。':'路徑比輪子平緩得多，因為這一點同時跟著輪子前進。'}}}
});
}
