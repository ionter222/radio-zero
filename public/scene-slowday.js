sceneFactories.set("slowday", function(plates) {
function day(create,k){
const W=384,H=216,{floor:F,sin:S,cos:C,round:R}=Math,T=2*Math.PI
let seed=291+k*371,g
function rand(n){return F(((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)*n)}
const pick=a=>a[rand(a.length)]
function canvas(){let c=create(W,H);g=c.getContext('2d');g.imageSmoothingEnabled=false;return c}
const P='100e20 1e1529 33203b 532b42 814048 b65045 e57949 ffae5f ffda84 fff1bc 201e3c 302c51 453962 64517e 955983 d76e91 362349 4e3058 744267 ac5666 e58368 13172e 202946 243959 345679 467899 65aabe 86e0dc bbf8de 224752 3b7362 89ab72 ed5979 ff9290 702f4a c3485e'.split(' ').map(x=>'#'+x)
function b(x,y,w,h,c){g.fillStyle=P[c]||c;g.fillRect(R(x),R(y),R(w),R(h))}
const dot=(x,y,c)=>b(x,y,1,1,c)
function l(x,y,u,v,c){let n=Math.max(1,Math.abs(u-x),Math.abs(v-y));for(let i=0;i<=n;i++)dot(x+(u-x)*i/n,y+(v-y)*i/n,c)}
function o(x,y,w,h,c){for(let i=-h;i<=h;i++){let k=R(w*Math.sqrt(1-i*i/(h+.25)**2));b(x-k,y+i,k*2+1,1,c)}}
function halo(x,y,w,h,c,a){g.save();g.globalCompositeOperation='lighter';for(let i=1;i<=8;i++){g.globalAlpha=a*(9-i)/36;o(x,y,R(w*i/8),R(h*i/8),c)}g.restore()}
function wire(x,y,u,v,s,c){for(let i=x;i<=u;i++){let t=(i-x)/(u-x);dot(i,y+(v-y)*t+s*t*(1-t)*4,c)}}
function ring(x,y,w,h,c){for(let j=0;j<160;j++)dot(x+w*C(j*T/160),y+h*S(j*T/160),c)}
const ink={
A:'25257555',B:'65656556',C:'34444443',D:'65555556',E:'74464447',F:'74464444',G:'34455553',H:'55575555',I:'72222227',J:'11111152',K:'55566555',L:'44444447',M:'57775555',N:'65555555',O:'25555552',P:'65564444',Q:'25555532',R:'65566555',S:'34421116',T:'72222222',U:'55555552',V:'55555522',W:'55557775',X:'55522555',Y:'55522222',Z:'71122447',0:'75555557',1:'26222227',2:'61124447',3:'61121116',4:'55571111',5:'74461116',6:'34465552',7:'71122222',8:'25525552',9:'25531116','-':'00070000',':':'00200200'}
function word(x,y,s,c,m=1){for(let ch of s){let j=0;for(let n of ink[ch]||''){for(let i=0;i<3;i++)if(n&(4>>i))b(x+i*m,y+j*m,m,m,c);j++}x+=4*m}}
function sky(cols,h){
 for(let y=0;y<h;y++){
 let f=y*cols.length/h,n=F(f);b(0,y,W,1,cols[n])
 if(n+1<cols.length&&f-n>.74)for(let x=y%2;x<W;x+=2)dot(x,y,cols[n+1])
 }
 for(let j=0;j<90;j++)dot(rand(W),rand(h),pick([13,25,15,8]))
}
function cloud(x,y,w,c){
 for(let j=0;j<40;j++){let h=rand(12),u=rand(w);b(x+u,y+h,rand(46)+4,rand(3)+1,c)}
}
function blocks(y,h,d,c,lights){
 for(let x=-6;x<388;){
 let w=7+rand(d),v=y-4-rand(h)
 b(x,v,w,y-v,c);b(x,v,w,1,'#ffc4c527');b(x+2,v-3,rand(w-4),4,c)
 for(let i=0;i<4;i++){let u=x+rand(w),n=rand(9);b(u,v-n,1,n,c);if(n===8)dot(u,v-n,32)}
 for(let i=v+3;i<y;i+=4){let m=pick(lights),a=rand(8)
 for(let u=x+2;u<x+w-1;u+=3)if(rand(10)<a)b(u,i,rand(2)+1,rand(2)+1,m)}
 b(x+w-3,v+2,3,y-v,'#09092152');x+=w+rand(3)
 }}
function timber(x,y,w,h,c){b(x,y,w,h,c);for(let i=0;i<w*h/22;i++)b(x+rand(Math.max(1,w-16)),y+rand(h),rand(16),1,pick(['#ffb57121','#17082838']));b(x,y,w,1,5);b(x,y+h-1,w,1,0)}
function pot(x,y){
 for(let j=0;j<24;j++){
 let u=x+rand(39)-19,v=y-6-rand(28)
 l(x,y,u,v,29);o(u,v,3+rand(4),rand(4)+2,pick([29,30,29,22]));b(u-3,v-2,4,1,pick([30,31]))
 }
 for(let j=0;j<18;j++){b(x-13+F(j/5),y+j,26-2*F(j/5),1,3);b(x-12+F(j/5),y+j,7,1,5)}
 b(x-14,y,28,4,4);b(x-14,y,28,1,7)
}
function cable(x,y,r){
 b(x-1,0,2,y,0);b(x-4,y-5,9,6,0)
 for(let i=0;i<10;i++){let w=R(r*Math.sqrt(.14+i*.093));b(x-w,y+i,w*2,1,1);b(x-w+1,y+i,w-1,1,3)}
 o(x,y+10,r,2,7);o(x,y+11,6,2,9);halo(x,y+13,r*2,31,6,.59)
}
function rail(y){for(let x=0;x<W;x+=19)b(x,y,2,H-y,0);b(0,y,W,4,0);b(0,y,W,1,13);b(0,y+19,W,2,0)}
function water(y,a,blue){
 let src=g.getImageData(0,0,W,y).data,d=g.createImageData(W,H-y)
 for(let j=0;j<H-y;j++)for(let x=0;x<W;x++){
 let f=j/(H-y),v=S(a*5-j*1.16+S(x*.048+a*2)*1.3)+.54*S(j*2.73+x*.21+a*8)+.33*C(x*.42+j*.7-a*4)
 let u=Math.max(0,Math.min(W-1,R(x+v*(1+f*4)))),z=Math.max(0,Math.min(y-1,y-1-R(j*1.46+v*(1+f*6))))
 let i=(z*W+u)*4,t=(j*W+x)*4,m=(blue?.75:.54)+.14*v-.17*f,l=Math.max(0,v-1.35)*70
 for(let q=0;q<3;q++)d.data[t+q]=src[i+q]*m+(blue?[5,12,26]:[13,7,19])[q]+l*(q+1)*.36
 d.data[t+3]=255
 }
 g.putImageData(d,0,y)
}
function rain(p){
 for(let j=0;j<375;j++){let x=(j*127.4+402-p*402)%402,y=(j*71.57+p*232*(7+j%6))%232-9;b(x,y,1,2+j%4,'#bbe2ff38')}
}
function steam(x,y,a){
 for(let z=0;z<3;z++)for(let j=0;j<32;j++){
 g.globalAlpha=(1-j/32)*(.32+.13*S(j*.4+a*6+z))
 b(x+z*7+S(a*4-j*.26+z)*3+j*.26*C(a*2+j*.19),y-j,2+F(j/12),1,9)
 }g.globalAlpha=1
}
const base=canvas(),layers=[],A='#ffeaba',D='#141c30',L='#fffbe0'
function move(fn){layers.push(fn);let c=canvas();layers.push(()=>g.drawImage(c,0,0))}
function grad(y,h,...colors){let s=g.createLinearGradient(0,y,0,y+h);colors.forEach((c,i)=>s.addColorStop(i/(colors.length-1),P[c]||c));g.fillStyle=s;for(let j=0;j<h;j+=3)g.fillRect(0,y+j,384,3)}
function sun(x,y,r){o(x,y,r,r,L);halo(x,y,r*3,r*3,7,.39)}
function hill(y,h,c,z=1){let v=0;for(let x=0;x<W;x++){v=.93*v+rand(3)-1;let u=y+h*(.56*S(x/52+z)+.33*C(x/23+z)+.12*S(x/8))+v;b(x,u,1,225-u,c)}}
function grass(y,h,cs,n=900){for(let j=0;j<n;j++)b(rand(W),y+rand(h),1+rand(6),1,pick(cs))}
function pine(x,y,h,c){b(x-1,y-h,2,h,c);for(let j=0;j<h*.9;j++){let w=j*.19*(.7+(j%9)/23)+rand(3);b(x-w,y-h+j,2*w,1,c)}}
function leaves(x,y,w,h,cs){for(let j=0;j<w*h/6;j++){let t=rand(630)/100,r=Math.sqrt(rand(100)/100),v=r*S(t);o(x+w*r*C(t),y+h*v,2+rand(5),1+rand(4),cs[Math.min(cs.length-1,F((1-v)*.44*cs.length+rand(3)*.18))])}}
function home(x,y,w,c=9,r=5){let h=F(w*.52);b(x,y-h,w,h,c);b(x,y-h,w*.28,h,'#34213b55');b(x+w*.7,y-h*1.6,w*.1,h*.8,r)
 for(let j=0;j<h*.72;j++)b(x+j-2,y-h-j,w+4-j*2,1,r)
 for(let i=1;i<5;i++){b(x+i*w/5-2,y-h*.69,w*.09,h*.36,21);b(x+i*w/5-1,y-h*.69+1,w*.05,h*.26,8)}}
function birds(y){move((p,a)=>{for(let j=0;j<7;j++){let x=510*p-35-j*10,v=y+S(a*2+j)*5+j*2,d=3*S(a*24+j);l(x,v,x-4,v-d,22);l(x,v,x+4,v-d,22)}})}
function mist(y,c){move((p,a)=>{for(let i=0;i<55;i++)b((i*127+520*p)%520-130,y+i*29%34,22+i*13%99,1+i%3,c)})}
function stars(n){for(let i=0;i<n;i++)dot(rand(W),rand(159),pick([25,26,27,9,13]))}
function floaters(n,c){move((p,a)=>{for(let i=0;i<n;i++){let x=i*41.75%380+6*S(a*2+i),y=131+61*C(i*3.76+a);g.globalAlpha=.5+.47*S(a*5+i);b(x,y,2,2,c);if(i%3===0)halo(x,y,7,7,c,.25)}g.globalAlpha=1})}
function frame(y){timber(0,y,W,216-y,3);b(0,y,W,2,6);for(let x of [0,374])b(x,0,10,y,1)}
function cup(x,y){ring(x+13,y-10,7,7,9);o(x,y,23,4,1);o(x,y-2,21,3,8);b(x-13,y-19,26,16,9);b(x+6,y-18,7,15,20);o(x,y-19,13,3,L);o(x,y-19,11,2,2);move((p,a)=>steam(x-7,y-23,a))}
function sea(y){move((p,a)=>water(y,a,true))}
function rays(){for(let j=0;j<14;j++){let x=rand(500);for(let i=0;i<rand(21)+6;i++)l(x+i,0,x-105+i,215,'#fffad410')}}
function fence(y){for(let x=2;x<W;x+=38)timber(x,y,6,216-y,2);b(0,y+6,W,5,3);b(0,y+6,W,1,7);b(0,y+22,W,3,2)}
function lamp(x,y){b(x-2,y,4,216-y,1);b(x-10,y-24,20,26,1);b(x-7,y-21,14,20,8);b(x-1,y-22,2,21,4);b(x-13,y-26,26,3,0);halo(x,y-11,49,49,6,.55)}
function villa(x,y,w,c,r){
 let h=F(w*.62)
 b(x,y-h,w,h,c);b(x,y-h,w*.26,h,'#391d4444');b(x,y-h,w,4,'#210e373a')
 for(let j=0;j<h*.7;j++){let u=x-4+j*.64,n=w+8-j*1.28;b(u,y-h-j,n,1,r);if(j%4===0)b(u,y-h-j,n,1,'#27172a40');b(u,y-h-j,3,1,'#ffe3b83e')}
 b(x+5,y-h*1.77,5,12,r);b(x+4,y-h*1.77,7,2,2)
 for(let j=0;j<3;j++){let u=x+F(w*(.1+j*.3)),v=y-F(h*.72)
 b(u-1,v-1,w*.17+2,h*.39+2,2);b(u,v,w*.17,h*.39,8);b(u+w*.07,v,1,h*.4,3);b(u-2,v+h*.39,w*.17+4,2,r)}
 b(x+w*.39,y-h*.25,w*.2,h*.25,3);b(x,y-1,w,2,2)
}
function wisps(y,w,c){for(let j=0;j<8;j++){let x=rand(W+40)-40,v=y+rand(w);for(let n=0;n<22;n++){let d=rand(72);o(x+d,v-rand(6),rand(19)+6,F(1+rand(8)*S(d/24)),c)}}}
function petal(n,c){move((p,a)=>{for(let i=0;i<n;i++){let x=(510*p+i*163.55)%510-80+7*C(a*4+i),y=(230*p+i*31.4)%230-5+4*S(a*3+i);b(x,y,2+S(i+a*9),1,c);dot(x+1,y+1,9)}})}
function masonry(x,y,w,h){for(let i=0;i<h;i+=5)for(let j=0;j<w-6;j+=8)b(x+j+(i%2)*3,y+i,5,2,pick(['#f1af7922','#0d143a2c']))}
function row(x,y,n){for(let j=0;j<n;j++){let u=x+rand(64),v=y+rand(18);o(u,v,7,4,pick([29,30,31]));b(u-3,v-4,6,1,31)}}
function garland(y){wire(0,y,383,y,22,1);for(let i=7;i<384;i+=24){let v=y+88*(i/383)*(1-i/383);b(i,v,2,4,2);o(i,v+5,2,3,9);halo(i,v+5,11,11,7,.48)}}
function reeds(y,col){for(let i=0;i<91;i++){let x=rand(74);if(i%2)x=383-x;let v=y+rand(32);l(x,220,x-6,v,col);b(x-7,v-6,3,7,i%4?col:4)}}
function cat(x,y){
 o(x,y,55,6,1);o(x,y-10,43,16,4);o(x,y-12,42,15,6);o(x-1,y-16,33,11,7)
 for(let i=0;i<5;i++)for(let j=0;j<8;j++)b(x-19+8*i+j*.4,y-25+j,5-j*.5,1,5)
 o(x+23,y-16,19,15,6)
 for(let u of [x+6,x+30])for(let i=0;i<13;i++){b(u+i*.46,y-24-i,12-i*.83,1,6);if(i<9)b(u+3+i*.43,y-24-i,7-i*.65,1,20)}
 for(let i of [15,30]){b(x+i-3,y-14,6,1,2);dot(x+i+3,y-15,2);dot(x+i-4,y-15,2);o(x+i,y-3,6,3,9)}
 o(x+22,y-10,6,3,9);b(x+21,y-12,3,2,3);for(let i=0;i<3;i++)b(x+16+6*i,y-29,3,6-i,5)
 for(let i=0;i<50;i++)o(x-40+i,y-8+F(5*S(i/21)),4,4,i>41?9:i%13<5?5:6)
}
switch(k){
case 0:
 grad(0,158,12,15,'#ffaf81',9);wisps(31,32,'#ffc6a330');sun(243,94,24);mist(41,'#ffdec744')
 for(let j=0;j<4;j++){hill(114+21*j,28,[14,13,11,21][j],j*2);mist(112+j*22,'#ffe3d331')}
 move((p,a)=>{for(let j=0;j<5;j++){let x=91+j*53+17*S(a+j),y=65+j*17+9*C(a+j*4),r=[19,7,11,4,6][j]
 for(let n=-r;n<r*1.48;n++){let w=r*Math.sqrt(1-(n/(n<0?r:r*1.55))**2);b(x-w,y+n,w*2,1,3);b(x-w*.6,y+n,w*1.5,1,j%2?25:5);b(x-w*.17,y+n,w*.41,1,8);b(x+w*.61,y+n,w*.18,1,7)}for(let m of [-1,1])l(x+m*r*.4,y+r*1.4,x+m*r*.21,y+r*1.78,2)
 b(x-r*.23,y+r*1.73,r*.5,r*.34,2);b(x-r*.24,y+r*1.73,r*.51,1,7);b(x-1,y+r*1.47,2,3,9)}})
 for(let i=0;i<18;i++)villa(i*23,184+R(9*S(i)),15,13,11);for(let j=0;j<50;j++)pine(rand(W),226,12+rand(39),0);break
case 1:
 grad(0,140,25,'#efa99d',9);sun(112,83,25);hill(101,23,13);hill(129,16,24,4);mist(101,'#ede9ff55')
 for(let x of [212,277]){b(x,65,10,78,5);b(x,65,3,78,3);b(x-2,126,14,17,1)}
 b(191,78,117,6,5);b(180,57,137,10,5);b(245,64,8,17,3)
 for(let x=169;x<330;x++)b(x,53-((x-249)/29)**2,1,7,1)
 wire(221,84,275,84,12,3);for(let i=226;i<275;i+=9){let v=84+48*(i-221)*(275-i)/2916;b(i,v,2,6,9);b(i-1,v+5,2,3,9)}
 b(241,64,16,18,3);b(243,66,12,14,1);word(245,69,'II',8)
 for(let x=171;x<329;x++)dot(x,52-((x-249)/29)**2,8)
 birds(34);sea(142);reeds(172,21);petal(19,15)
 for(let i=0;i<13;i++)leaves(rand(125),rand(33)-8,26,13,[17,14,15,'#ffb9bc']);break
case 2:
 grad(0,168,26,9);wisps(41,30,'#fff4d74f');hill(123,12,25);for(let i=0;i<8;i++)villa(i*51-9,164,49,pick([8,9,20]),pick([4,5,12]));for(let i=0;i<4;i++)row(20+90*i,153,24)
 birds(51);frame(165);b(0,0,384,19,2);for(let x=0;x<W;x+=22){b(x,16,22,18,x%44?5:9);o(x+11,34,11,7,x%44?5:9)}
 for(let x of [45,290])b(x,36,8,130,2)
 l(127,34,127,55,3);l(255,34,255,55,3);b(117,56,148,33,2);word(128,64,'BREAD AND JAM',8,2)
 o(163,188,72,12,1);o(163,185,71,11,9)
 for(let x of [128,163,199]){o(x,170,25,16,5);o(x,166,24,14,6);for(let n=-11;n<15;n+=9)for(let j=0;j<4;j++)l(x+n+j,155,x+n-6+j,164,8)}
 for(let j=0;j<200;j++)dot(114+rand(98),157+rand(19),pick([7,5,8]))
 for(let x of [224,234,244]){b(x,192,3,3,6);dot(x+6,196,8)}
 b(311,148,29,42,3);b(313,150,25,37,35);b(314,159,23,19,9);word(319,165,'JAM',3);b(310,143,31,7,7);b(315,151,3,6,33);pot(52,163);cup(271,186);break
case 3:
 grad(0,151,'#428ac2','#96d9df',9);mist(26,'#fffde399');hill(125,18,30);grad(143,75,31,29)
 wisps(32,41,'#fff9d944');for(let i=0;i<4;i++){villa([6,58,103,131][i],146,[47,38,25,43][i],i%2?9:8,i%3?4:5);pine(52+i*43,148,25+rand(23),29)};row(160,131,82)
 for(let j=0;j<76;j++){b(259-j*.32,73+j,26+j*.64,1,9);b(280,73+j,6+j*.32,1,20)}
 masonry(257,84,32,60);for(let x of [253,283]){b(x,98,6,9,2);b(x+1,99,3,6,25)}for(let x=243;x<305;x+=5)b(x,104,1,8,1);b(243,104,62,1,2)
 o(272,77,21,17,2);b(267,125,10,23,3);b(244,110,56,4,3)
 move((p,a)=>{for(let i=0;i<4;i++){let t=a*2+i*T/4,u=C(t),v=S(t);for(let j=0;j<69;j++){let x=272+j*u,y=77+j*v;l(x,y,x-v*2,y+u*2,1);if(j>19){l(x-v*2,y+u*2,x-v*12,y+u*12,j%6?A:4);dot(x-v*12,y+u*12,2);dot(x-v*7,y+u*7,4)}} }o(272,77,5,5,3)})
 for(let i=0;i<900;i++){let x=rand(W),y=150+rand(74);b(x,y,1,7,29);o(x,y,y>188?3:1,2,[35,7,9,15][F((y+x*.09)/14)%4])}petal(22,9);birds(20);break
case 4:
 grad(0,216,31,29,21);for(let i=0;i<45;i++)b(rand(W),0,rand(9)+1,185,'#12304980')
 for(let i=0;i<160;i++)o(rand(W),rand(148),rand(18)+9,10,pick([21,22,29,30]))
 for(let x of [92,133,156,226]){let y=x===226?82:47,w=x===156?10:28
 for(let i=0;i<w;i++)b(x+i,y,1,148-y,pick([25,26,26,27]))
 move((p,a)=>{for(let j=0;j<77;j++){let v=y+(j*37+p*(148-y)*9)%(148-y);b(x+j*17%w,v,1,7,j%3?27:28)}
 for(let j=0;j<23;j++)o(x+j*29%(w+12)-6,148+R(S(a*13+j)*3),3,2,j%3?28:27)})}
 for(let i=0;i<52;i++){let x=rand(W);if(x<83||x>265||x>177&&x<212){let y=128+rand(24);o(x,y,17,12,21);o(x,y-6,15,5,29);o(x,y-9,12,3,30)}}
 for(let j=0;j<80;j++)leaves(rand(W),rand(45)-8,28,13,[29,30,31]);for(let x=0;x<384;x+=17){let h=rand(51);wire(x,19,x+5,27+h,3,29);o(x+5,27+h,2,4,30)}rays();sea(149)
 for(let i=0;i<40;i++)o(rand(W),210+rand(12),rand(18)+4,rand(14),21);reeds(183,0);floaters(19,8);break
case 5:
 grad(0,216,26,28,9);hill(120,21,30);mist(48,'#ffffef77')
 for(let x=-48;x<420;x+=48){b(x,62,4,130,29);for(let j=0;j<4;j++)l(x+j,62,192+(x-192)*.49+j,0,29)}
 b(0,61,W,5,29);b(0,136,W,4,29);frame(182)
 for(let x of [36,126,284,345]){l(x,0,x-13,74,1);l(x,0,x+13,74,1);pot(x,74)
 for(let j=0;j<7;j++){let u=x+rand(28)-14;for(let z=0;z<j+5;z++)o(u+R(S(z)*3),69+z*4,2,3,pick([29,30,31]))}}
 for(let x of [94,190,238]){b(x,67,2,70,29);l(x,68,x+47,136,29)}
 
 for(let j=0;j<14;j++){let x=10+j*28;pot(x,179+rand(16));for(let i=0;i<10;i++){let u=x+rand(36)-18,v=120+rand(44);l(x,174,u,v,30);o(u,v,4,3,pick([9,7,15,32]));dot(u,v,8)}}
 rays();move((p,a)=>{for(let j=0;j<4;j++){let x=182+98*C(a+j),y=99+19*S(a*3+j);o(x,y,1,3,2);for(let d of [-1,1])o(x+d*3,y-2,1+R(1+C(a*31)),3,j%2?7:9)}});floaters(24,9);break
case 6:
 grad(0,136,'#327fc4','#81dfe4',9);mist(21,'#fffef594');hill(118,14,25)
 move((p,a)=>{let x=p*510-78,y=133+2*S(a*8);b(x,y-64,2,64,3);for(let j=0;j<55;j++){b(x+3,y-59+j,j*.72,1,9);b(x-3-j*.44,y-59+j,j*.44,1,8)}for(let j=0;j<7;j++)b(x-31+j,y-4+j,76-2*j,1,j<3?5:1)})
 sea(136);for(let x=247;x<384;x++)b(x,157-(x-247)*.49+rand(5),1,125,24)
 for(let i=0;i<3;i++){for(let j=0;j<=i;j++){let x=335-34*i+37*j,y=84+i*34;b(x,y,38,44,24);villa(x,y,35,L,25);b(x+2,y-11,11,10,24);b(x,y,39,4,23);row(x,y-3,7)}}
 o(343,46,12,11,25);b(331,46,25,18,9);b(340,49,6,12,24);b(343,28,1,9,3);b(340,31,7,1,3);
 for(let j=0;j<5;j++)leaves(325+j*14,178,32,22,[17,35,15]);fence(179);break
case 7:
 grad(0,116,25,27,9);blocks(111,65,26,24,[26,28,9]);birds(30);b(0,111,W,105,26)
 for(let x=9;x<384;x+=15)b(x,107,8,4,28)
 move((p,a)=>{for(let j=0;j<1100;j++){let x=j*137.33%384,y=113+j*23.7%104;b(x+4*C(a*4+y*.38),y,3+3*S(a*5+x+y),1,j%4?27:25)}
 for(let j=0;j<3;j++){let x=108+j*114+6*C(a+j),y=139+j%2*51+3*S(a*3+j);for(let i=0;i<9;i++)ring(x,y+4,32-i,14-i*.5,4);for(let i=0;i<10;i++)ring(x,y,32-i,14-i*.5,j===1?8:32);for(let i=-1;i<=1;i+=2)b(x+27*i-5,y-3,10,6,9)}})
 for(let x of [42,73]){b(x,84,4,77,21);b(x,84,2,77,28);for(let j=0;j<8;j++)b(x-j,83+j,4,1,28)}
 for(let y of [127,139,151]){b(44,y,30,3,24);b(44,y,30,1,28)}
 b(0,166,384,3,23);for(let x=0;x<384;x+=18){b(x,164,18,5,9);b(x+3,164,10,5,5)}
 b(0,0,W,6,21);for(let x of [15,368])b(x,0,6,112,21);wire(0,10,383,10,23,21)
 for(let x=5;x<384;x+=17)for(let j=0;j<13;j++)b(x+j*.5,10+92*x/384*(1-x/384)+j,13-j,1,x%2?8:9);break
case 8:
 grad(0,167,25,26,28,9);mist(40,'#fffaea94');hill(148,26,'#99b26f');hill(166,22,31,5);grass(178,42,[9,8,30,29],1900)
 wisps(16,37,'#fffee947');villa(291,153,34,9,4);villa(328,159,24,8,5);row(260,152,52);fence(175)
 move((p,a)=>{let x=237+29*S(a),y=48+13*C(a*3);wire(57,188,R(x),y,27,3)
 for(let j=-16;j<29;j++){let w=16-(j<0?-j:j*.56);b(x-w,y+j,w,1,5);b(x,y+j,w,1,8)}
 l(x-15,y,x+15,y,2);l(x,y-16,x,y+28,2);for(let j=0;j<51;j++)b(x+6*S(a*7-j*.21),y+28+j,j%9?1:6,2,j%9?2:6)})
 for(let i=0;i<240;i++){let x=rand(W),y=178+rand(43);l(x,y,x-6,218,30);o(x,y,2,2,9);dot(x,y,7)}move((p,a)=>{for(let i=0;i<107;i++){let x=i*63.91%384,y=187+i*13%29,v=5*S(x*.03+a*3)+2;l(x,216,x+v,y,29);o(x+v,y,2,1,8)}});break
case 9:
 grad(0,164,23,25,27);blocks(166,108,28,22,[8,26,20]);b(105,39,4,128,22);b(238,57,4,110,22);wire(88,49,297,55,13,22);move(p=>{rain(p);for(let j=0;j<49;j++){let u=j*73%200+89,v=(j*43+180*p*(1+j%3))%180;b(u,v,1,6,'#c8f7ff66');dot(u,v+6,27)}});frame(168)
 for(let x of [0,295])for(let y=0;y<180;y+=45){timber(x,y,89,46,1);for(let u=x+3;u<x+80;){let h=19+rand(20),w=4+rand(6);b(u,y+41-h,w,h,pick([4,12,24,30,5]));b(u,y+44-h,w,1,8);u+=w+1}b(x,y+41,89,4,4)}
 cable(242,45,26);for(let j=0;j<7;j++){let x=F(111+rand(16));b(x,193-j*7,69,7,pick([4,24,30]));b(x+4,194-j*7,63,4,9)}b(31,18,32,35,3);b(29,18,36,4,5);row(7,0,47)
 for(let i=0;i<3;i++){let x=284+i*12;b(x,166,7,29,4);b(x+1,166,4,27,7)}cup(238,188);break
case 10:
 grad(0,145,25,28,9);hill(82,32,25);hill(107,20,30,6);grad(124,94,31,29)
 for(let j=0;j<8;j++){let y=125+j*12;for(let x=0;x<W;x++){let v=y+11*S(x*.015+j*.17);b(x,v,1,9,30);b(x,v,1,3+rand(3),31)}}
 wisps(16,31,'#fff9e44a');villa(282,114,31,9,4);villa(321,117,23,8,3);row(8,103,34);for(let y=160;y<216;y+=12)for(let x=0;x<384;x+=2){let v=y+11*S(x*.015+y/66);b(x,v,2,2,pick([31,31,30,'#c5cb68']))}
 b(0,135,W,6,1);b(0,136,W,1,6);for(let x=0;x<W;x+=9)b(x,133,4,2,2);for(let x=0;x<384;x+=48)b(x,141,5,12,2)
 move((p,a)=>{let x=680*p-263;for(let j=0;j<3;j++){let u=x+83*j;b(u,101,81,31,9);b(u,99,81,4,24);b(u,121,81,10,5);b(u,124,81,2,8);b(u,131,81,2,1);if(j===2)b(u+79,119,3,4,8);b(u+25,96,29,3,23);for(let z=0;z<7;z++){b(u+3+11*z,105,9,13,22);b(u+3+11*z,106,8,4,25);if(z%3===0)b(u+2+11*z,119,11,12,4);else b(u+4+11*z,110,1,5,26)}for(let d of [9,69])o(u+d,132,3,3,0)}})
 for(let x=24;x<384;x+=135){b(x,62,3,85,1);b(x-7,67,17,3,1);wire(x,68,x+135,68,8,1)}leaves(26,19,88,34,[29,30,31]);leaves(327,222,92,20,[29,30,31]);petal(10,9);break
case 11:
 grad(0,216,29,24,21);grass(0,216,['#afe7d41f',29])
 for(let i=0;i<530;i++){let x=rand(384),y=rand(216);o(x,y,rand(7)+1,rand(4)+1,pick(['#acf8d610','#18264322']))}
 rays();move((p,a)=>{for(let j=0;j<7;j++){let t=a+j*T/7,x=193+(125+15*C(3*t))*C(t),y=108+61*S(t)+11*S(3*t);g.save();g.translate(R(x),R(y));g.rotate(Math.atan2(61*C(t)+33*C(3*t),-125*S(t)-45*S(3*t)*C(t)));g.fillStyle='#0a1d324f';g.beginPath();g.ellipse(1,7,17,7,0,0,T);g.fill()
 for(let d of [-1,1])for(let z=0;z<6;z++)b(2-z,d*(6+z),6-z,1,'#ffd0a6ba')
 for(let i=-29;i<14;i++){let u=R(5*S(a*13+i*.22)*Math.max(0,-i/30)),w=i< -19?(-i-18)*.5:7*Math.sqrt(Math.max(0,1-((i+3)/17)**2));b(i,u-w,1,2*w,i<-19?20:j%3&&S(i*.4+j)>.1?6:9)}for(let z=0;z<6;z++)b(-12+z*3,-3,2,1,'#ffeddca2');dot(9,-4,0);dot(9,4,0);g.restore()}
 for(let j=0;j<10;j++){let t=(p*5+j*.27)%1;g.globalAlpha=(1-t)*.55;ring(j*137%380,j*71%216,t*23,t*19,28)}g.globalAlpha=1})
 for(let i=0;i<58;i++){let x=rand(384),y=rand(62);if(i%2)y=216-y;o(x,y,15,11,29);o(x,y-2,14,10,pick([31,30]));l(x,y-2,x+11,y-6,29);if(i%7===0){for(let j=0;j<7;j++)o(x+6*C(j),y-5+4*S(j),4,3,33);o(x,y-6,4,3,9)}}break
case 12:
 grad(0,183,13,15,7,9);sun(273,99,29);blocks(180,67,25,17,[7,20,9]);birds(27)
 mist(44,'#ffa08c44');timber(70,71,73,145,3);masonry(70,73,73,139);for(let x of [72,135]){b(x,72,5,143,2);b(x+4,72,1,143,6)}
 for(let x=81;x<136;x+=14){b(x,159,9,26,1);o(x+4,159,4,5,1);b(x+2,159,3,19,7)}b(63,145,87,5,1);b(63,145,87,1,7);b(63,66,87,10,1);for(let j=0;j<65;j++)b(65+j*.65,66-j,84-j*1.3,1,22)
 for(let j=0;j<13;j++)b(66+j*3,65-j*5,81-j*6,1,11);b(105,2,2,66,12);b(66,66,81,1,6)
 o(106,111,33,33,1);o(106,111,29,29,8);halo(106,111,57,57,6,.3)
 for(let i=0;i<12;i++)o(106+R(25*C(i*T/12)),111+R(25*S(i*T/12)),1,2,2)
 l(106,111,91,121,2);l(106,111,113,89,2);move((p,a)=>l(106,111,106+23*S(a),111-23*C(a),5))
 for(let x=-10;x<W;x+=60)villa(x,231+rand(10),68,3,1);garland(151);break
case 13:
 grad(0,151,12,19,6,7);sun(150,97,43);hill(133,17,5);hill(148,28,4,6);b(0,145,384,28,4);grass(146,24,[3,5,4])
 for(let i=0;i<16;i++)villa(i*25,148,18+rand(11),3,2)
 move((p,a)=>{let x=225+18*S(a);for(let j=0;j<10;j++)b(x-50+j*2,159+j,103-j*4,1,j===0?6:1)
 b(x,67,2,93,1);for(let j=0;j<78;j++){b(x-3-j*.62,76+j,j*.62,1,j%15?4:3);b(x+4,76+j,j*.47,1,2);dot(x-3-j*.62,76+j,7)}wire(R(x)-52,158,R(x),68,-5,2)})
 sea(169)
 for(let x of [7,45,333,363]){let h=69+rand(59),y=216-h;for(let j=0;j<h;j++)b(x+12*S(j/h*1.6),y+j,5+j*.05,1,1)
 for(let i=-4;i<=4;i++){let z=rand(18);for(let j=0;j<49;j++){let u=x+2+i*j*.37,v=y-j*(1.7-Math.abs(i)*.28)+j*j*.018+z*j/47;b(u,v,4,3,1);if(j%3===0)l(u,v,u-4,v+9-j/7,1)}}}
 break
case 14:
 grad(0,137,11,13,15,20,7);stars(60);mist(46,'#fb9b9444');sun(73,118,16);hill(138,12,22)
 for(let j=0;j<77;j++){b(259-j*.14,58+j,23+j*.28,1,F(j/17)%2?5:9);b(274,58+j,8+j*.14,1,'#3b234984')}
 b(252,54,37,5,1);b(258,36,25,18,8);o(270,35,16,4,1);b(269,20,2,16,1);villa(293,127,43,9,4);b(253,60,34,2,3);for(let x=252;x<291;x+=6)b(x,48,1,9,1);b(251,48,39,1,1);for(let y of [74,105])b(269,y,5,8,2)
 for(let x=210;x<384;x++)b(x,125+11*C(x*.029)+rand(5),1,44,21)
 move((p,a)=>{let d=320*S(a*3);g.globalAlpha=Math.abs(d)/320;for(let i=-21;i<22;i++)l(270,45,270+d,45+i,'#fff7ba18');g.globalAlpha=1;halo(270,45,37,37,8,.6)})
 sea(148);for(let j=0;j<32;j++){let x=rand(78);o(x,214-rand(12),15,8,21)}reeds(190,0);break
case 15:
 grad(0,182,21,12,19,7);stars(165);hill(115,21,11);for(let i=0;i<65;i++)pine(rand(384),173,36+rand(69),21);b(0,165,W,51,1)
 for(let j=0;j<79;j++){b(120-j*.73,99+j,48+j*1.39,1,5);b(120-j*.73,99+j,1+j*1.4,1,7);b(120-j*.46,99+j,1+j*.67,1,3)}
 l(120,99,47,184,4);l(168,99,232,179,4);l(120,99,120,177,2);b(158,139,31,21,3);b(160,141,27,17,8);b(170,141,2,18,4);b(160,149,27,2,4);halo(172,148,43,42,6,.39)
 o(122,184,46,6,0);b(97,172,17,13,4);b(94,170,23,3,2);b(101,174,9,10,7);halo(105,178,23,23,6,.4)
 grass(184,32,[3,2,0]);move((p,a)=>{for(let i=0;i<21;i++){let x=242+i,v=16+10*S(i*.2+a*17)+4*C(i*.6+a*23);b(x,188-v,1,v,6);b(x,188-v*.68,1,v*.68,8)}halo(252,178,87,78,6,.48+.12*S(a*17));for(let j=0;j<14;j++)dot(252+11*C(a*4+j),183-(p*290+j*17)%58,7)})
 for(let j=0;j<9;j++)o(226+j*7,189,5,3,2);pine(345,211,199,0);pine(16,198,148,0);floaters(26,8);break
case 16:
 grad(0,171,21,11,13);stars(177);blocks(167,54,19,22,[7,8,14]);for(let x=0;x<384;x+=64){b(x,135,7,30,1);for(let j=0;j<64;j++)b(x+j,135,1,23-16*Math.sin(j*Math.PI/64),1);b(x,134,64,1,7);for(let j=0;j<64;j+=7)b(x+j,128,1,7,2);b(x,128,64,1,1)};move((p,a)=>{for(let i=0;i<43;i++){let x=i*173%380+7*S(a+i),y=204-(p*227+i*31)%227,r=2+i%5;o(x,y,r,r+2,6);b(x-r+1,y-2,r*2-2,r+2,8);b(x-r,y+r,2*r,1,4);b(x-r,y-r,2*r,1,5);halo(x,y,r*4,r*4,6,.35)}})
 sea(164);for(let x of [0,309]){home(x,202,76,3,1);b(x-12,161,100,9,1);for(let j=0;j<4;j++){o(x+10+j*18,176,6,9,5);b(x+7+j*18,172,6,9,7)}}fence(190);garland(5);break
case 17:
 grad(0,177,23,25,28);hill(111,28,24);for(let i=0;i<38;i++)pine(rand(W),165,45+rand(85),22);b(0,154,W,62,28);home(75,169,62,4,9)
 move((p,a)=>{for(let i=0;i<360;i++)b(i*137.4%384+6*S(a*4+i),(i*51.6+p*220*(2+i%4))%220,1+i%2,1+i%2,9)})
 frame(177);b(182,0,8,177,1);b(0,69,384,6,2);b(0,0,384,9,1);cable(311,45,27)
 for(let x of [11,190]){b(x,4,2,173,4);b(x,169,184,8,4);b(x,169,184,2,7)}
 cat(106,184);cup(254,193);break
case 18:
 grad(0,162,21,23,29,26);stars(264)
 move((p,a)=>{for(let x=0;x<384;x++){let y=62+19*S(x*.021+a)+9*C(x*.054-a*2);for(let j=0;j<24;j++){g.globalAlpha=(1-j/24)*(.39+.12*S(x*.31+a*3));b(x,y-3*j,1,3,j<14?27:14)}}g.globalAlpha=1})
 for(let x=0;x<W;x++){let v=102+24*S(x*.031)+8*S(x*.1)+rand(5);b(x,v,1,60,24);b(x,v,1,rand(10)+4,26)}hill(145,14,22,4);sea(149)
 for(let i=0;i<14;i++)pine(i*9,194,49+rand(75),21)
 for(let x=0;x<384;x++)b(x,202-22*C(x*.012),1,45,23);villa(37,189,68,3,28);b(26,186,106,5,26);b(29,192,103,3,24);for(let i=0;i<10;i++)pine(308+rand(85),212,34+rand(54),21);move((p,a)=>steam(36,114,a));halo(65,178,44,19,6,.25);break
case 19:
 grad(0,216,0,21,23);stars(370);sun(302,68,12)
 move((p,a)=>{for(let x=0;x<384;x++){let y=111+(x-205)**2/900;b(x,y-7,1,11,25);b(x,y-4,1,9,27);b(x,y,1,109,24)
 for(let j=0;j<105;j++){let v=S(x*.041+a+j*.053+S(x*.07+j*.19))+C(x*.078-a*2+j*.21+S(x*.14-j*.09))+.7*S(x*.137+a*3+j*.33);if(v>.83)b(x,y+j,1,1,v>1.76?28:v>1.33?27:25)}}})
 for(let x=0;x<384;x++){let h=7+45*(Math.abs(x-192)/192)**6;b(x,0,1,h,1);b(x,215-h,1,h+2,0)}
 for(let x of [0,360]){b(x,0,24,216,1);for(let j=0;j<15;j++)b(x+6,19+j*12,10,5,j%6===0?7:11)}
 for(let x of [24,348]){b(x,0,12,216,10);for(let j=0;j<9;j++)b(x+2,15+j*21,8,2,13)}
 move((p,a)=>{let x=510*p-70,y=46-16*S(a);b(x-31,y,62,2,13);for(let i of [-29,9]){b(x+i,y-6,21,13,24);for(let j=0;j<21;j+=5)b(x+i+j,y-6,1,13,12);b(x+i,y-6,21,1,26)}b(x-5,y-7,11,15,9);b(x-4,y-3,9,8,3);dot(x,y,32)})
 b(0,188,384,28,0);b(0,188,384,2,12);for(let i=0;i<35;i++){let x=119+i*4;b(x,200,3,5,i%7?12:7)}b(160,191,64,21,2);word(168,197,'RADIO ZERO',8);pot(72,175);cup(292,201);break
}
const out=canvas()
return (ctx,w,h,t)=>{let p=t%24/24;g=out.getContext('2d');b(0,0,W,H,0);g.drawImage(base,0,0);for(let f of layers)f(p,T*p);ctx.imageSmoothingEnabled=false;ctx.drawImage(out,0,0,w,h)}
}

let currentDay, renderDay
function slowFrame(ctx,w,h,id,t){
 if(currentDay!==id){
  renderDay=day((width,height)=>Object.assign(document.createElement('canvas'),{width,height}),id-29)
  currentDay=id
 }
 const scale=Math.max(w/384,h/216),dw=Math.ceil(384*scale),dh=Math.ceil(216*scale)
 ctx.save()
 ctx.translate(Math.round((w-dw)/2),Math.round((h-dh)/2))
 renderDay(ctx,dw,dh,t)
 ctx.restore()
}

return slowFrame
})
