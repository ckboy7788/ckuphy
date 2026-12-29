// 流體的互動圖。載入後併進 SIMS。壓力與力紫、流速藍、位置綠、水用淡藍
{
const HW={gas:1,P:'f',F:'f',v:'v',Q:'v',a:'a',g:'a',y:'x',h:'x',r:'x'},g0=9.8,n1=x=>(+x).toFixed(1),abs=Math.abs,sq=Math.sqrt,{sin,cos,hypot,exp}=Math;
const sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+abs(x).toFixed(n);
const pts=(f,a,b,n=80)=>[...Array(n+1)].map((_,i)=>f(a+(b-a)*i/n)),pd=P=>'M'+P.map(p=>p.map(n1).join(' ')).join('L');
const pl=(f,a,b,c,n=80,st='')=>`<path d="${pd(pts(f,a,b,n))}" class="${c}" style="fill:none;${st}"/>`,poly=(P,st)=>`<path d="${pd(P)}z" style="${st}"/>`;
const WA='fill:light-dark(#a9d4e6,#27566b)',MET='fill:light-dark(#c9d6dc,#46555f);stroke:var(--ink);stroke-width:2',BRN='fill:light-dark(#8a5a1f,#e0b070)';
const rect=(x,y,w,h,st)=>`<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0,w))}" height="${n1(Math.max(0,h))}" style="${st}"/>`,disc=(x,y,r,st)=>`<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" style="${st}"/>`;
// 雷諾數的例子：[名稱, 大小 m, η/ρ, 速率上限 m/s, 說明用的單位倍數, 單位]
const RE={b:['水裡的細菌',2e-6,1e-6,5e-5,1e6,'μm/s'],m:['糖漿裡的鋼珠',.01,2e-3,.1,100,'cm/s'],f:['水裡的魚',.2,1e-6,2,1,'m/s'],c:['空氣中的汽車',4,1.5e-5,35,1,'m/s']};
const sup=n=>String(n).replace(/./g,c=>({'-':'⁻'})[c]||'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]),sci=x=>{const e=Math.floor(Math.log10(x)+1e-9);return e>-3&&e<4?String(+x.toPrecision(2)):(x/10**e).toFixed(1)+'×10'+sup(e)};
Object.assign(SIMS,{
atm:{side:1,cmp:1,still:1,hue:HW,h:280,ctl:[{k:'y',n:'高度 y',u:'km',min:0,max:20,step:.5,v:4,fmt:x=>x.toFixed(1)+' km'}],
 draw(s){const H=8.59,X=y=>50+y*14.4,Y=p=>238-p*200,p=exp(-s.y/H),lin=1-s.y/H;let g=arr(50,238,352,238,'dkl')+arr(50,238,50,14,'dkl')+T(60,24,'壓力（地面＝1）','sm','start')+T(352,274,'高度 y（km）','sm','end')+[5,10,15].map(q=>T(X(q),256,q,'sm')).join('')+[.5,1].map(q=>T(44,Y(q)+5,q,'sm','end')).join('')+seg2(X(0),Y(1),X(H),Y(0))+pl(y=>[X(y),Y(exp(-y/H))],0,20,'ln x')+seg2(X(s.y),238,X(s.y),Y(p))+ball(X(s.y),Y(p),6,'b1');
  for(let i=0;i<150;i++){const a=sin(i*91.7)*4375.5,b=sin(i*37.3+2)*9137.7,u=a-Math.floor(a),w=-H*Math.log(1-(b-Math.floor(b))*(1-exp(-20/H)));g+=`<circle cx="${n1(X(w))}" cy="${n1(38+u*20)}" r="1.300" class="dk" style="opacity:.55"/>`}
  g+=T(348,80,'點的疏密：空氣的密度','sm','end');
  return{svg:g,out:[['壓力（溫度固定）',p.toFixed(2)+' 倍','e^{-y/H}'],['壓力（密度固定）',lin>0?lin.toFixed(2)+' 倍':'算出負值，不能用','1-\\frac{y}{H}']],say:s.y<=1?'高度很小時，兩種算法幾乎相同。':s.y<8.6?'兩條線分開了。空氣愈來愈稀薄，壓力降得比較慢。':'密度固定的算法說這裡沒有空氣，但是客機就在 10 公里高飛行。'}}},
win:{side:1,cmp:1,still:1,hue:HW,h:290,ctl:[{k:'h',n:'窗戶中心的深度',u:'m',min:.5,max:5,step:.1,v:1,fmt:x=>x.toFixed(1)+' m'}],
 draw(s){const h=s.h,F=9800*h*PI*.25,d=.25/4/h,k=130,cy=160,x=200,Y=y=>cy+(y-h)*k,p=y=>y*96/(h+.5),top=Y(0);let g=rect(20,Math.max(6,top),x-20,278-Math.max(6,top),WA)+(top>20?seg2(20,n1(top),x,n1(top),'gl')+T(30,top-8,'水面','sm','start'):T(30,24,'水面在上方 '+f1(h)+' m','sm','start'))+seg2(x,6,x,278,'gl')+rect(x-5,cy-65,10,130,FB);
  for(let i=0;i<=8;i++){const y=h-.5+i/8;if(y>.02)g+=arr(x-7-p(y),Y(y),x-7,Y(y),'f')}
  g+=`<path d="M${n1(x-7-p(h-.5))} ${cy-65}L${n1(x-7-p(h+.5))} ${cy+65}" class="ln f dash"/>`+seg2(x+4,cy,330,cy)+T(262,cy-8,'窗戶的中心','sm','start')+arr(x+72,Y(h+d),x+7,Y(h+d),'dkl')+T(x+76,Y(h+d)+(d>.1?5:17),'合力的作用點','sm','start')+T(104,266,'水給的','sm cf');
  return{svg:g,out:[['合力',(F/1e4).toFixed(2)+'×10⁴ N','\\rho gh_cA'],['作用點比中心低',f1(d*100)+' cm','\\frac{R^2}{4h_c}']],say:h<.6?'窗戶的上緣剛好在水面，壓力由零開始，作用點偏低最多。':h>3?'上下的壓力差不多，作用點很接近中心。':'下面的壓力比較大，合力的作用點比中心低。'}}},
lay:{side:1,cmp:1,still:1,hue:HW,h:300,ctl:[{k:'m',n:'方塊的質量',u:'kg',min:1.01,max:1.09,step:.01,v:1.05,fmt:x=>x.toFixed(2)+' kg'},{k:'d',n:'推離停留處（往下為正）',u:'cm',min:-20,max:20,step:2,v:0,fmt:x=>sg(x,0)+' cm'}],
 draw(s){const y0=(s.m-1)*10,y=Math.max(.05,Math.min(.95,y0+s.d/100)),k=240,Y=q=>34+q*k,B=(1+y/10)*g0,W=s.m*g0,F=B-W,c=[150,Y(y)];let g='';for(let i=0;i<12;i++)g+=`<rect x="50" y="${n1(Y(i/12))}" width="200" height="${n1(k/12+.5)}" style="fill:light-dark(#2f8fb8,#4fb0d8);opacity:${(.16+i*.05).toFixed(2)}"/>`;
  g+=`<path d="M50 20V274H250V20" class="gl"/>`+seg2(50,34,250,34,'gl')+seg2(50,Y(y0),250,Y(y0))+T(44,Y(y0)+5,'停留處','sm','end')+[0,.5,1].map(q=>T(258,Y(q)+5,(1000+100*q)+'','sm','start')).join('')+T(258,20,'密度（kg/m³）','sm','start');
  g+=rect(c[0]-13,c[1]-13,26,26,FB)+arr(c[0]-5,c[1],c[0]-5,c[1]-B*4.2,'f')+arr(c[0]+5,c[1],c[0]+5,c[1]+W*4.2,'f')+gv(c[0]-5,c[1]-B*4.2,100,Math.max(50,c[1]-B*4.2),'水給','end')+gv(c[0]+5,c[1]+W*4.2,196,Math.min(262,c[1]+W*4.2),'地球給');
  if(abs(F)>.005)g+=net(226,c[1],226,c[1]-Math.sign(F)*(14+abs(F)*110));
  return{svg:g,out:[['停留的深度',y0.toFixed(1)+' m'],['浮力',B.toFixed(2)+' N','\\int\\rho gdV'],['重量',W.toFixed(2)+' N'],['合力',abs(F)<.005?'0':abs(F).toFixed(3)+' N，向'+(F>0?'上':'下')]],say:abs(F)<.005?'排開的平均密度和方塊相同，剛好停住。':F>0?'往下推以後，周圍的水密度比較大，浮力變大，把它推回去。':'往上移以後，浮力變小，重力把它拉回來。'}}},
fau:{side:1,cmp:1,still:1,hue:HW,h:310,ctl:[{k:'v',n:'出口的流速 v₀',u:'m/s',min:.2,max:2,step:.1,v:.5,fmt:x=>x.toFixed(1)+' m/s'},{k:'y',n:'落下的距離 y',u:'cm',min:0,max:40,step:1,v:30}],
 draw(s){const V=y=>sq(s.v*s.v+2*g0*y),D=y=>2*sq(s.v/V(y)),x=140,k=27,Y=y=>52+y*600,y=s.y/100,L=pts(q=>[x-D(q)*k/2,Y(q)],0,.4),R=pts(q=>[x+D(q)*k/2,Y(q)],0,.4).reverse();
  let g=`<path d="M40 14H${x+31}V52H${x+22}M${x-31} 52V46H40" class="gl"/>`+rect(42,16,x-14,28,MET)+rect(x-31,16,62,36,MET)+poly([...L,...R],WA)+`<path d="${pd(L)}" class="gl thin"/><path d="${pd(R)}" class="gl thin"/>`;
  for(const q of[.02,.1,.2,.3])g+=arr(x,Y(q),x,Y(q)+Math.min(46,V(q)*15),'v');
  g+=seg2(x+40,Y(y),x-40,Y(y))+T(x+46,Y(y)+5,'直徑 '+D(y).toFixed(2)+' cm','sm','start');
  return{svg:g,out:[['流量 Q',f1(PI*s.v*100)+' cm³/s','Q=Av'],['這裡的流速 v',V(y).toFixed(2)+' m/s','\\sqrt{v_0^2+2gy}'],['這裡的直徑',D(y).toFixed(2)+' cm','d_0\\sqrt{\\frac{v_0}{v}}']],say:s.v<=.3?'出口很慢，落下時流速增加很多倍，水柱變得很細。':s.v>=1.5?'出口已經很快，落下幾十公分影響不大。':'愈往下流得愈快，流量相同，截面就要變小。'}}},
ber:{side:1,cmp:1,still:1,hue:HW,h:290,ctl:[{k:'d',n:'中間的直徑是兩端的',u:'',min:.6,max:1,step:.05,v:.75,fmt:x=>(x*100).toFixed(0)+'%'}],
 draw(s){const v=1/s.d**2,h1=.45,h2=h1-(v*v-1)/2/g0,cy=214,R=46,r=R*s.d,k=230,w=(x)=>{const u=x<100?0:x<140?(x-100)/40:x<220?1:x<260?(260-x)/40:0;return R+(r-R)*(u*u*(3-2*u))},U=pts(x=>[x,cy-w(x)],0,360,120),D=pts(x=>[x,cy+w(x)],0,360,120);
  let g=poly([...U,...[...D].reverse()],WA)+`<path d="${pd(U)}" class="gl"/><path d="${pd(D)}" class="gl"/>`;for(const f of[-.66,-.33,0,.33,.66])g+=pl(x=>[x,cy+f*w(x)],0,360,'gl thin',120,'opacity:.45');
  const tube=(x,h,b)=>rect(x-8,b-h*k,16,h*k+2,WA)+`<path d="M${x-8} ${n1(b)}V14M${x+8} ${n1(b)}V14" class="gl"/>`,B1=cy-R,ref=B1;g+=tube(50,h1,B1)+(()=>{const b=cy-r,top=ref-h2*k;return rect(172,top,16,b-top+2,WA)+`<path d="M172 ${n1(b)}V14M188 ${n1(b)}V14" class="gl"/>`})()+tube(310,h1,B1)+seg2(20,n1(B1-h1*k),340,n1(B1-h1*k));
  g+=arr(30,cy,30+26,cy,'v')+arr(180-13*v,cy,180+13*v,cy,'v')+arr(300,cy,326,cy,'v');
  return{svg:g,out:[['中間的流速 v',v.toFixed(2)+' m/s','v_2=v_1\\frac{A_1}{A_2}'],['水柱低了',f1((h1-h2)*100)+' cm','\\frac{v_2^2-v_1^2}{2g}'],['壓力少了',f1((v*v-1)*500,0)+' Pa','\\frac{1}{2}\\rho(v_2^2-v_1^2)']],say:s.d>.99?'粗細相同，流速和壓力都相同。':s.d<=.65?'流速變成兩倍多，壓力明顯變小。':'水進入細管要加速，後面的壓力要比前面大。'}}},
bend:{side:1,cmp:1,still:1,hue:HW,h:300,ctl:[{k:'v',n:'流速 v',u:'m/s',min:0,max:15,step:.5,v:5,fmt:x=>x.toFixed(1)+' m/s'},{k:'p',n:'水壓（比大氣大）',u:'kPa',min:0,max:300,step:20,v:200}],
 draw(s){const pa=s.p*1e3*.01,mv=1000*.01*s.v**2,F=pa+mv,k=.0145,C=[92,188],ri=48,ro=112;let g=`<path d="M10 ${C[1]-ro}H${C[0]}A${ro} ${ro} 0 0 1 ${C[0]+ro} ${C[1]}V286H${C[0]+ri}V${C[1]}A${ri} ${ri} 0 0 0 ${C[0]} ${C[1]-ri}H10z" style="${WA};stroke:var(--ink);stroke-width:2.200"/>`;
  const m=(ri+ro)/2;if(s.v)g+=arr(24,C[1]-m+14,24+12+s.v*3,C[1]-m+14,'v')+arr(C[0]+m-14,232,C[0]+m-14,232+10+s.v*2.6,'v');
  g+=`<path d="M24 ${C[1]-m}H${C[0]}A${m} ${m} 0 0 1 ${C[0]+m} ${C[1]}V280" class="gl dash"/>`;
  const Z=[C[0]+m*.707,C[1]-m*.707];if(F>1){const L=Math.min(124,14+F*k);g+=arr(Z[0]+20,Z[1]-20,Z[0]+20-L*.707,Z[1]-20+L*.707,'f')+gv(Z[0]+20,Z[1]-20,232,70,'管壁給的合力')}
  if(pa>1)g+=arr(10,C[1]-m-12,10+pa*k*.7+8,C[1]-m-12,'f')+gv(10+pa*k*.35,C[1]-m-12,54,48,'後面的水給 PA','middle')+arr(C[0]+m+14,292,C[0]+m+14,292-pa*k*.7-8,'f')+gv(C[0]+m+14,280,232,262,'前面的水給 PA');
  return{svg:g,out:[['壓力的部分 PA',f1(pa,0)+' N'],['動量的部分',f1(mv,0)+' N','\\rho Av^2'],['管壁給水的合力',f1(F*sq(2),0)+' N','\\sqrt{2}(PA+\\rho Av^2)']],say:F<1?'沒有水壓也沒有流動，管壁不必出力。':!s.v?'水不流動，管壁還是要擋住兩端的壓力。':mv>pa?'流得很快，改變動量的部分比較大。':'流速不大時，主要是壓力的部分。'}}},
poi:{side:1,cmp:1,still:1,hue:HW,h:270,ctl:[{k:'r',n:'管子的半徑（原來＝1）',u:'',min:.4,max:1.2,step:.05,v:1,fmt:x=>x.toFixed(2)}],
 draw(s){const R=s.r*84,cy=132,x0=60,v=y=>(s.r**2)*(1-(y/R)**2)*150;let g=rect(20,cy-R,320,2*R,WA)+seg2(20,n1(cy-R),340,n1(cy-R),'gl')+seg2(20,n1(cy+R),340,n1(cy+R),'gl')+seg2(x0,n1(cy-R),x0,n1(cy+R));for(let i=-4;i<=4;i++){const y=i/5*R;g+=arr(x0,cy+y,x0+v(y),cy+y,'v')}
  g+=pl(y=>[x0+v(y),cy+y],-R,R,'ln v',60)+seg2(20,cy-84,340,cy-84)+seg2(20,cy+84,340,cy+84)+T(180,262,'虛線：原來的管壁','sm');
  return{svg:g,out:[['中央的流速',f1(s.r**2*100,0)+'%','\\propto R^2'],['截面積',f1(s.r**2*100,0)+'%'],['流量 Q',f1(s.r**4*100,0)+'%','\\propto R^4']],say:abs(s.r-1)<.01?'流速是拋物線，貼著管壁的地方是零。':s.r<1?'截面變小，流速也變小，兩個相乘，流量少得很快。':'半徑只多一點，流量就多很多。'}}},
rey:{side:1,cmp:1,still:1,hue:HW,h:210,seg:{k:'o',v:'c',o:[['b','細菌'],['m','鋼珠'],['f','魚'],['c','汽車']]},ctl:[{k:'v',n:'速率（最大值的幾 %）',u:'%',min:2,max:100,step:2,v:60,fmt:x=>x+'%'}],
 draw(s){const[n,L,nu,vm,k,u]=RE[s.o],v=vm*s.v/100,r=v*L/nu,X=e=>30+(e+7)*20.6,e=Math.log10(r);let g=rect(X(-7),96,X(0)-X(-7),22,'fill:var(--v);opacity:.35')+rect(X(0),96,X(3)-X(0),22,'fill:light-dark(#9aa7ad,#6d7b83);opacity:.5')+rect(X(3),96,X(7.5)-X(3),22,'fill:var(--f);opacity:.35')+[-6,-3,0,3,6].map(q=>seg2(X(q),94,X(q),122,'gl thin')+T(X(q),140,q?'10'+sup(q):'1','sm')).join('')+T(X(-3.5),172,'阻力和 v 成正比','sm')+T(X(1.5),190,'兩種都有','sm')+T(X(5.2),172,'和 v² 成正比','sm');
  g+=`<path d="M${n1(X(e))} 92l-9 -18h18z" class="dk"/>`+T(Math.max(80,Math.min(280,X(e))),60,n,'bd')+T(180,24,'雷諾數（每一格是 1000 倍）','sm');
  return{svg:g,out:[['速率 v',+(v*k).toPrecision(2)+' '+u],['大小 L',L>=.1?L+' m':L>=1e-3?L*100+' cm':L*1e6+' μm'],['雷諾數 Re',sci(r),'\\frac{\\rho vL}{\\eta}']],say:e<0?'黏性主宰，一停止出力就幾乎立刻停下來。':e<3?'兩種作用都不能忽略，要查實驗的圖表。':'黏性的影響很小，後方會出現漩渦。'}}},
drop:{side:1,cmp:1,still:1,hue:HW,h:250,ctl:[{k:'r',n:'合併前的半徑 R',u:'μm',min:10,max:500,step:10,v:50}],
 draw(s){const R=s.r*1e-6,E=4*PI*.072*R*R*(2-2**(2/3)),m=2*4/3*PI*R**3*1e3,v=sq(2*E/m),q=20+s.r*.036,Q=q*2**(1/3),b=196;const D='fill:light-dark(#8fc7de,#3a7f9b);stroke:var(--ink);stroke-width:2';
  let g=`<path d="M10 ${b}Q90 ${b+8} 170 ${b}M190 ${b}Q270 ${b+8} 350 ${b}" class="gl"/>`+disc(90-q,b-q+2,q,D)+disc(90+q,b-q+2,q,D)+disc(270,b-Q-34,Q,D)+arr(270+Q+12,b-Q-10,270+Q+12,b-Q-10-Math.min(80,v*24),'v')+T(90,b+30,'合併前','sm')+T(270,b+30,'合併後','sm');
  return{svg:g,out:[['內外的壓力差',f1(.144/R/1e3,2)+' kPa','\\frac{2\\gamma}{R}'],['放出的能量',sci(E)+' J','4\\pi R^2\\gamma(2-2^{2/3})'],['全部變成動能時',v.toFixed(2)+' m/s'],['表面積剩下','79%']],say:s.r<100?'水滴很小，表面能相對於質量很大，可以跳起來。':s.r<300?'愈大的水滴，速率愈小。':'水滴比較大，單位質量分到的表面能很少。'}}},
vort:{side:1,cmp:1,still:1,hue:HW,h:290,ctl:[{k:'c',n:'離中央 20 cm 的流速',u:'cm/s',min:0,max:15,step:.5,v:5,fmt:x=>x.toFixed(1)+' cm/s'}],
 draw(s){const C=.2*s.c/100,X=r=>180+r*760,Y=h=>250-h*690,H=r=>r?Math.max(0,.3-C*C/2/g0/r/r):C?0:.3,rb=C/sq(2*g0*.3),L=[...pts(r=>[X(r),Y(H(abs(r)))],-.2,.2,400)];let g=poly([[X(-.2),250],...L,[X(.2),250]],WA)+`<path d="${pd(L)}" class="gl thin"/>`+`<path d="M${X(-.2)} 20V250H${X(-.02)}V282M${X(.2)} 20V250H${X(.02)}V282" class="gl"/>`+seg2(X(-.2),Y(.3),X(.2),Y(.3));
  if(C)for(const r of[.04,.08,.12,.16,.2])g+=arr(X(r)-4,Y(.06)-0,X(r)-4,Y(.06)-Math.min(110,6+C/r*160),'v');g+=T(40,274,'離中央的距離','sm','start')+[.1].map(r=>T(X(r),268,'10 cm','sm')).join('');
  const v1=C/.01;return{svg:g,out:[['離中央 1 cm 的流速',v1.toFixed(2)+' m/s','v=\\frac{C}{r}'],['這裡的水面低了',v1*v1/2/g0>=.3?'超過 30 cm':f1(v1*v1/2/g0*100)+' cm','\\frac{v^2}{2g}'],['底部空氣洞的半徑',C?f1(rb*1000)+' mm':'沒有']],say:!C?'完全沒有轉動，水面是平的。':s.c<3?'空氣的洞很細，黏性會先把它抹平。':'愈靠近中央愈快，水面愈低。圖上的箭頭愈往中央愈長。'}}}
});
}
