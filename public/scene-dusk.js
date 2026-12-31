sceneFactories.set("dusk", function(plates) {
// Radio Zero · long exposure. Draw in logical 960 x 540 coordinates.
function skyStation(k){
 const {sin,cos,sqrt,pow,abs,PI,exp,floor}=Math,T=2*PI,W=960,H=540
 let seed=315+k,R=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const buf=()=>{let c=document.createElement('canvas');c.width=W;c.height=H;return c}
 let sky=buf(),front=buf(),veil=buf(),film=buf(),g=sky.getContext('2d')
 function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function wire(x,y,u,v,c,w=.7,b=0){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+u)/2,(y+v)/2+b,u,v);g.stroke()}
 function disk(x,y,r,c){g.beginPath();g.arc(x,y,r,0,T);g.fillStyle=c;g.fill()}
 function glow(x,y,r,col){let d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,col);d.addColorStop(1,col.slice(0,7)+'00');box(x-r,y-r,2*r,2*r,d)}
 const A=Float32Array.from({length:65536},()=>R()-.5)
 function N(x,y){
 let u=x-floor(x),v=y-floor(y),i=floor(x)&255,j=(floor(y)&255)*256,l=(i+1)&255,m=(j+256)&65535
 u*=u*(3-2*u);v*=v*(3-2*v)
 return (A[j+i]*(1-u)+A[j+l]*u)*(1-v)+(A[m+i]*(1-u)+A[m+l]*u)*v
 }
 function fract(x,y){let a=0;for(let f=1;f<256;f*=2)a+=N(x*f,y*f)*pow(f,-.59);return a}
 const horizon=[363,337,338][k],light=['#ff4a32','#ffad56','#acffde'][k],dark=['#0e070e','#100c10','#060f11'][k]
 const tint=[[252,57,41],[255,147,64],[128,201,170]][k]
 let s=g.createImageData(W,H),v=g.createImageData(W,H),z=g.createImageData(W,H)
 for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i+=4){
 let a=(x-480)/480,b=(y-225)/265,h=y/horizon,n=fract(x/210,10+y/79+.35*N(x/113,y/74)),f=fract(x/88,18+y/21)
 let d=exp(-a*a*3-b*b*.9),L=.085+.30*h+.21*d-.13*a*a+.26*n+.085*f
 if(k===0)L+=.58*exp(-abs(Math.hypot(x-480,y-187)-135)/48)
 if(k===1)L+=.32*exp(-abs(a)*6)*h+.24*h**4
 if(k===2)L+=.36*h**4-.14*d
 for(let j=0;j<3;j++){
 s.data[i+j]=[9,5,13][j]+Math.max(.005,L)*tint[j]+(j==2?7:0)+R()*4
 v.data[i+j]=tint[j]*.5;z.data[i+j]=R()*40+130
 }
 s.data[i+3]=255;v.data[i+3]=Math.max(0,(-f-.19)*100+(-n-.3)*80)
 z.data[i+3]=R()*23
 }
 g.putImageData(s,0,0);veil.getContext('2d').putImageData(v,0,0);film.getContext('2d').putImageData(z,0,0)
 g=front.getContext('2d')
 function pole(x,y,h,old){
 let c='#08090b',w=h*.03
 box(x-w/2,y,w,h,c);for(let j=0;j<2;j++){let Y=y+10+17*j
 box(x-5*w,Y,10*w,2.5,c);wire(x-4*w,Y,x,Y+18,c,1);wire(x+4*w,Y,x,Y+18,c,1)
 for(let m of [-4,-2,2,4]){box(x+m*w-1.4,Y-5,3,6,c);if(old)wire(x+m*w,Y-5,old[0]+m*old[2]*.03,old[1]+5+17*j,c,.4+h/310,abs(x-old[0])*(.12+R()*.04))}}
 return [x,y,h]
 }
 if(!k){
 for(let j=0;j<4;j++){
 let c=['#50181deb','#2a0e16','#170c13','#0b080e'][j]
 for(let x=-12;x<W;){
 let w=9+R()*23+j*j*5,y=350+44*j-R()*63-(j===3?110*abs((x-480)/480):0)
 box(x,y,w,550-y,c);box(x-1,y,w+2,2,'#120910');box(x+w*.74,y,w*.26,550-y,'#02030657')
 for(let u=x+3;u<x+w*.74-3;u+=4+2*j)for(let l=y+5;l<535;l+=6+3*j)box(u,l,2+j,3+j,R()<.055?'#ff66367a':'#00000866')
 for(let i=0;i<5;i++)box(x+R()*w,y,1+R()*7,-R()*8,c)
 let X=x+w*.3,Y=y-R()*55
 wire(X,y,X,Y,c,1)
 for(let m=0;m<3;m++)wire(X-8,Y+m*4,X+8,Y+m*4-2,c,.7)
 x+=w+R()*3
 }}
 let last;for(let p of [[-23,115,450],[214,246,294],[335,321,230],[615,320,228],[790,227,325],[990,102,450]])last=pole(...p,last)
 }
 if(k===1){
 for(let x=0;x<960;x++){let h=(1-exp(-((x-480)**2)/55000))*(30+47*fract(x/144,9));box(x,horizon-h,1,h,'#321b1c')}
 // Offshore navigational light, catwalk and rocks
 for(let x=545;x<960;x++){let h=15*fract(x/50,11)+78*exp(-(((x-746)/81)**2))+46*exp(-(((x-882)/132)**2));box(x,514-h,1,220,dark)}
 for(let y=318;y<448;y++){let w=10+(y-318)*.052;box(747-w,y,2*w,1,dark);box(747-w,y,2,1,'#6a3523')}
 for(let j=0;j<3;j++)box(730+j,318+j*40,34-2*j,3,dark)
 box(737,302,20,16,dark);box(739,305,15,9,'#ffdda2')
 for(let x=730;x<=764;x+=4)box(x,310,1,10,dark)
 for(let i=0;i<12;i++)box(732+i,302-i,30-2*i,1,dark)
 wire(747,300,747,271,dark,1.6);box(728,310,38,1,dark);box(766,401,51,39,dark)
 for(let i=0;i<50;i++)box(767+i,402,1,-13+abs(25-i)*.5,dark)
 }
 if(k===2){
 for(let x=0;x<W;x++){let y=334+15*fract(x/98,76);box(x,y,1,550-y,'#182628');box(x,y+15,1,540,'#344235')}
 for(let j=0;j<44000;j++){let x=R()*960,y=350+R()*223,h=(y-330)*.19*R()
 wire(x,y,x-h*.27,y-h,R()<.49?'#101d19aa':'#99a45850',R()*1.5)}
 let last;for(let p of [[-19,88,447],[179,202,249],[293,264,157],[361,294,110],[402,315,78],[428,322,59],[445,328,49]])last=pole(...p,last)
 for(let j=0;j<25;j++){let x=700+R()*260, y=344-R()*17;box(x,y,14,365-y,dark);wire(x,y,x,y-17,dark)}
 }
 // Radial filaments and suspended buildings are generated once per tuned session.
 let object=buf();g=object.getContext('2d')
 if(k===0){
 g.translate(480,187);disk(0,0,136,'#ff9b67');disk(0,0,134,'#19090f')
 for(let j=0;j<9500;j++){
 let a=T*R(),r=56+R()*74,d=r+R()*(134-r)
 wire(r*cos(a),r*sin(a),d*cos(a+.025),d*sin(a+.025),R()<.49?'#ff422366':'#02030bc7',R()*1.2)
 }
 for(let r=66;r<134;r+=3+R()*6){g.strokeStyle='#ff6f4545';g.lineWidth=.6;g.beginPath();g.arc(0,0,r,0,T);g.stroke()}
 }
 if(k===2){
 for(let j=0;j<4;j++)for(let x=0;x<W;){
 let w=3+R()*(10+j*8),y=118+105*exp(-(((x-535)/111)**2))+77*R()-j*28,c=['#36504d','#1c3331','#112124','#091419'][j]
 box(x,-26,w,y+26,c);box(x,y,w*.8,3,c);box(x,0,w*.33,y,'#00000944')
 for(let a=x+2;a<x+w-1;a+=4)for(let b=4;b<y;b+=6)box(a,b,2,2,R()<.06?'#ffefaa72':'#06151688')
 for(let l=0;l<3;l++){let a=x+R()*w;wire(a,y,a,y+R()*30,c,.7)}
 x+=w+R()*2
 }
 }
 return function draw(ctx,t){
 g=ctx;g.save();g.scale(ctx.canvas.width/W,ctx.canvas.height/H)
 let a=(t%24)*T/24
 g.drawImage(sky,0,0)
 if(!k){
 glow(480,187,236,'#ff462789');g.drawImage(object,0,0)
 let x=480+17*sin(a),y=187+6*sin(a*2),r=73+15*cos(2*a)
 for(let i=9;i>=0;i--){let u=i/10;disk(x+(480-x)*u,y+(187-y)*u,r+(122-r)*u,i%2?'#ff482d37':'#14040b88')}
 disk(x,y,r,'#040308')
 for(let l=0;l<321;l++){let f=l*T/321+.013*sin(a);wire(x+r*cos(f),y+r*sin(f),480+120*cos(f+.35),187+120*sin(f+.35),'#040105b3',.55)}
 }else if(k===1){
 let w=1.3+6*(1-cos(2*a))
 for(let y=0;y<=horizon;y++){
 let f=sin(y*PI/337),q=w*pow(f,.64)+.9
 box(480-q-3,y,2*q+6,1,'#ff6826');box(480-q,y,2*q,1,'#fff5c1')
 if(y%11===0)glow(480,y,105,'#ff77270b')
 }
 glow(480,334,146,'#fff0a180')
 for(let y=337;y<540;y++){
 let d=y-336,l=1/(d+12),p=1+4*pow(d,.52)
 box(0,y,W,1,'#20131a')
 for(let m=0;m<24;m++){
 let x=(m*43+N(y,m)*81+8*sin(a*4+m+y))%1010
 let q=N(x*.02,y*.4+sin(a*2))+.55
 box(x,y,4+q*65,1,'rgba(245,110,43,'+q*.42*(1-d/224)+')')
 }
 for(let m=0;m<5;m++){let x=480+p*(N(m*2,y*.6+sin(a*3))*3+sin(y*7+m+a*4)*.5)
 box(x,y,2+p*.3,1,'rgba(255,208,119,'+Math.min(.96,l*37*(1+cos(a*5+y*9+m)))+')')}
 }
 }else{
 glow(521,295,258,'#dcffb6bd');g.drawImage(object,0,12+12*sin(a))
 for(let j=0;j<13;j++){let x=470+j*9,Y=325+10*cos(j*19+a);wire(x,203,x,Y,'#0a151a',.64);disk(x,Y,1,'#ffb16d')}
 }
 g.drawImage(veil,-18+15*sin(a),0,998,H)
 g.drawImage(front,0,0)
 if(k===1)glow(745,310,55,'#ff982b'+(30+floor(204*pow(.5+.5*cos(a*4),12))).toString(16))
 if(k===2)for(let j=0;j<950;j++){let x=j*137%960,y=382+j*231%206,h=(y-365)*.27;wire(x,y,x-h*(.25+.19*sin(a*5-x*.02+j)),y-h,'#111c18a6',1.5)}
 let vig=g.createRadialGradient(480,234,166,480,234,550);vig.addColorStop(0,'#05000b00');vig.addColorStop(1,'#02000cbe');box(0,0,W,H,vig)
 g.globalCompositeOperation='overlay';g.drawImage(film,-3+3*sin(4*a),-3+3*cos(a*3),966,546);g.globalCompositeOperation='source-over'
 for(let y=0;y<H;y+=3)box(0,y,W,1,'#05041228')
 g.restore()
 }
}

let selected,paint
function duskFrame(g,w,h,id,t){
 if(selected!==id){selected=id;paint=skyStation(id-31)}
 paint(g,t)
}

return duskFrame
})
