'use strict';
const $=id=>document.getElementById(id), cv=$('game'), g=cv.getContext('2d'), video=$('video'), pv=$('preview').getContext('2d');
const TAU=Math.PI*2, rand=(a,b)=>a+Math.random()*(b-a);
// nomi, shakl, och rang, to‘q rang, ichki rang, urug‘
const FRUITS=[
['Olma','apple','#ff7a6b','#b30f25','#fff3cf','#4a2511'],
['Banan','banana','#fff27a','#e0a800','#fff6c9','#8a6a20'],
['Kivi','kiwi','#b58b55','#6b4a25','#9bd13b','#111'],
['Tarvuz','melon','#47b84a','#0d5a22','#ff4058','#1c0b0b'],
['Nok','pear','#e3f06a','#8ba51c','#fffbe0','#5a3a18'],
['Olxo‘ri','plum','#a66ad0','#41135f','#f4c24d','#7a3d12'],
['Anor','pomegranate','#ff5c6c','#8d0720','#ffe3d0','#c90a35'],
['Apelsin','citrus','#ffbd45','#ef6c00','#ffa726','#fff0cc'],
['Mango','mango','#ffd23f','#e4462b','#ffb300','#d98200'],
['Qulupnay','berry','#ff5964','#c10024','#ff9a9f','#ffe27a'],
['Uzum','grape','#b98cff','#4b1e8f','#d9f09a','#6b5a20'],
['Shaftoli','peach','#ffc39a','#ee5b50','#ffcc55','#8d3b1c'],
['Ananas','pineapple','#ffd54a','#b86e00','#ffe873','#c99400'],
['Gilos','cherry','#ff4d6d','#7c0020','#e8456a','#f2c6a0'],
['Limon','lemon','#fff98a','#e8c400','#fff59d','#fffde7']];

function grad(c,light,dark,x=0,y=0,r=60){const q=c.createRadialGradient(x-r*.35,y-r*.4,2,x,y,r*1.15);q.addColorStop(0,light);q.addColorStop(1,dark);return q}
function oval(c,x,y,rx,ry,fill,rot=0){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,TAU);c.fillStyle=fill;c.fill()}
function leaf(c,x,y,rot){oval(c,x,y,20,8,'#43b649',rot)}
// 3D ko‘rinishli meva rasmlari oldindan chiziladi (tezlik uchun)
function sprite([,type,l,d]){
 const s=document.createElement('canvas');s.width=s.height=200;const c=s.getContext('2d');c.translate(100,100);
 const f=grad(c,l,d);c.fillStyle=f;c.lineCap='round';
 const stem=y=>{c.strokeStyle='#5d3a15';c.lineWidth=7;c.beginPath();c.moveTo(0,y);c.quadraticCurveTo(2,y-20,13,y-25);c.stroke()};
 const path=p=>{c.fillStyle=f;c.fill(new Path2D(p))};
 if(type==='apple'){path('M0-42C35-72 76-35 62 15C50 62 20 70 0 55C-20 70-50 62-62 15C-76-35-35-72 0-42Z');stem(-42);leaf(c,23,-55,-.4)}
 else if(type==='banana'){path('M-70-25C-35 25 25 25 62-45L74-38C65 35 10 68-35 48C-62 35-76 5-70-25Z');c.strokeStyle='#a57b00';c.lineWidth=3;c.beginPath();c.moveTo(-68,-18);c.bezierCurveTo(-35,48,40,40,68,-39);c.stroke();oval(c,68,-44,7,9,'#5d4312')}
 else if(type==='pear'){path('M0-68C28-68 18-25 45 0C80 35 50 72 0 70C-50 72-80 35-45 0C-18-25-28-68 0-68Z');stem(-65)}
 else if(type==='berry'){path('M0 72C-35 55-75 0-55-35C-35-62-10-45 0-42C10-45 35-62 55-35C75 0 35 55 0 72Z');for(let y=-24;y<55;y+=18)for(let x=-42;x<45;x+=19){const px=x+(y%36?8:0);if(Math.abs(px)<48-y*.6)oval(c,px,y,2.5,4,'#ffe27a')}for(let i=-2;i<3;i++)leaf(c,i*13,-45+Math.abs(i)*3,i*.55)}
 else if(type==='grape'){stem(-48);[[-34,-32],[0,-36],[34,-32],[-18,-5],[18,-5],[-34,20],[0,22],[30,18],[-14,45],[14,45],[0,66]].forEach(([x,y])=>oval(c,x,y,22,22,grad(c,l,d,x,y,22)))}
 else if(type==='cherry'){c.strokeStyle='#4c8c2b';c.lineWidth=6;c.beginPath();c.moveTo(-30,20);c.quadraticCurveTo(-15,-40,18,-68);c.quadraticCurveTo(18,-20,34,28);c.stroke();[[-32,32],[34,40]].forEach(([x,y])=>oval(c,x,y,32,31,grad(c,l,d,x,y,32)));leaf(c,36,-62,.3)}
 else if(type==='pineapple'){for(let i=-3;i<4;i++)oval(c,i*9,-55,7,35,'#2f9e44',i*.28);oval(c,0,18,50,66,f);c.save();c.clip();c.strokeStyle='#8a5200';c.lineWidth=2;for(let i=-160;i<180;i+=22){c.beginPath();c.moveTo(i-70,-60);c.lineTo(i+70,95);c.moveTo(i+70,-60);c.lineTo(i-70,95);c.stroke()}c.restore()}
 else{
  const [rx,ry]={kiwi:[66,54],melon:[82,70],mango:[70,52],lemon:[70,48]}[type]||[64,64];
  oval(c,0,0,rx,ry,f,type==='mango'?-.4:0);
  if(type==='melon'){c.strokeStyle='#073d17';c.lineWidth=7;for(const k of[18,45,68]){c.beginPath();c.ellipse(0,0,k,68,0,0,TAU);c.stroke()}}
  if('kiwi citrus lemon'.includes(type))for(let i=0;i<220;i++){const a=rand(0,TAU),q=Math.sqrt(Math.random())*.95;oval(c,Math.cos(a)*q*rx,Math.sin(a)*q*ry,1.2,1.2,'#00000030')}
  if(type==='lemon'){oval(c,-70,0,10,9,d);oval(c,70,0,10,9,d)}
  if(type==='pomegranate'){c.fillStyle=d;c.fill(new Path2D('M-20-58L-24-82L-8-70L0-86L9-70L24-82L20-58Z'))}
  if(type==='peach'){c.strokeStyle='#c9434088';c.lineWidth=4;c.beginPath();c.moveTo(0,-62);c.quadraticCurveTo(30,0,0,62);c.stroke()}
  if('peach plum citrus mango'.includes(type)){stem(-52);leaf(c,22,-62,-.3)}
 }
 oval(c,-24,-22,17,9,'#ffffff55',-.7);return s;
}
const SPRITES=FRUITS.map(sprite);
// Kesilgan yuzaning ichki ko‘rinishi
function inside(c,f,r){
 const [,type,l,d,flesh,seed]=f;
 oval(c,0,0,r*.34,r*.82,type==='melon'?'#e8f8c0':d);oval(c,0,0,r*.27,r*.73,flesh);
 if(type==='citrus'||type==='lemon'){c.strokeStyle=seed;c.lineWidth=r*.035;for(let i=0;i<8;i++){const a=i*TAU/8;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*r*.25,Math.sin(a)*r*.7);c.stroke()}}
 else if(['peach','plum','mango','cherry'].includes(type))oval(c,0,0,r*.13,r*.3,seed);
 else if(type==='pineapple'||type==='berry')oval(c,0,0,r*.09,r*.45,type==='berry'?'#ffe9e6':seed);
 else{if(type==='kiwi')oval(c,0,0,r*.09,r*.25,'#f4f7c8');const n=type==='pomegranate'?26:12;for(let i=0;i<n;i++){const a=i*2.4,q=type==='pomegranate'?Math.sqrt(i/n):type==='melon'?.7:.5;oval(c,Math.cos(a)*r*.22*q,Math.sin(a)*r*.62*q,r*.035,r*.06,seed)}}
}

let W,H,R,state='menu',items=[],halves=[],drops=[],texts=[],trail=[],score=0,lives=5,level=1,combo=0,spawnIn=0,last=0,flash=0,shake=0,best=0,actx;
try{best=+localStorage.getItem('fm3d-best')||0}catch{}
function resize(){const k=1;W=innerWidth;H=innerHeight;R=Math.max(30,Math.min(W,H)*.07);cv.width=W*k;cv.height=H*k;g.setTransform(k,0,0,k,0,0)}
addEventListener('resize',resize);resize();

let diff,slow=0,cuts=0,maxCombo=0,muted=false;
const DIFF={easy:[7,.5,.85],normal:[5,1,1],hard:[3,1.5,1.2]};
function sound(type){
 if(!actx||muted)return;const t=actx.currentTime,boom=type==='boom',dur=boom?.8:.14;
 const b=actx.createBuffer(1,actx.sampleRate*dur,actx.sampleRate),a=b.getChannelData(0);
 for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length)**2;
 const s=actx.createBufferSource(),f=actx.createBiquadFilter(),v=actx.createGain();
 s.buffer=b;f.type=boom?'lowpass':'highpass';f.frequency.value=boom?450:1800;v.gain.value=boom?.9:.25;
 s.connect(f).connect(v).connect(actx.destination);s.start(t);
}
function hud(){
 $('score').textContent=score;$('best').textContent=best;$('level').textContent=level;$('combo').textContent=combo;
 $('lives').textContent='❤'.repeat(Math.max(0,lives));
}
function show(title,text,primary){$('overlay').hidden=false;$('title').textContent=title;$('text').textContent=text;$('primary').textContent=primary;$('retry').hidden=true;$('opts').hidden=state==='pause';$('mouse').hidden=state!=='menu'}
function start(){
 items=[];halves=[];drops=[];texts=[];trail=[];score=combo=flash=shake=0;diff=DIFF[$('diff').value];slow=cuts=maxCombo=0;lives=diff[0];level=1;spawnIn=.5;state='play';
 $('overlay').hidden=true;$('pause').textContent='Pause';hud();
}
function pause(){if(state!=='play')return;state='pause';$('pause').textContent='Resume';show('Pauza','O‘yin to‘xtatildi.','Resume')}
function resume(){state='play';trail=[];$('overlay').hidden=true;$('pause').textContent='Pause'}
function loseLife(){
 lives--;combo=0;hud();
 if(lives<=0){state='over';show('GAME OVER',`Score: ${score}\nBest score: ${best}\nKesilgan mevalar: ${cuts}\nEng katta combo: ${maxCombo}`,'RESTART')}
}
function spawn(){
 const bomb=Math.random()<Math.min(.1+level*.015,.25)*diff[1],x=rand(W*.12,W*.88),grav=H*.9,vy=-Math.sqrt(2*grav*H*rand(.55,.75));
 const p=Math.random(),power=bomb?'':p<.05?'gold':p<.09?'ice':'';
 items.push({power,bomb,id:Math.random()*15|0,x,y:H+R,vx:(W/2-x)*rand(.15,.6),vy,a:0,spin:rand(-2.5,2.5),r:bomb?R*.85:R});
}
function slice(o,ang){
 if(o.bomb){
  sound('boom');flash=1;shake=1;texts.push({x:o.x,y:o.y,t:'BOOM! −1 jon',life:1.2});
  for(let i=0;i<70;i++)drops.push({x:o.x,y:o.y,vx:rand(-600,600),vy:rand(-600,600),r:rand(3,9),c:['#ff3b30','#ff9500','#ffe45c'][i%3],life:1});
  loseLife();return;
 }
 const f=FRUITS[o.id];combo++;const pts=10+Math.min(combo-1,10)*2+(o.power==='gold'?50:0);cuts++;maxCombo=Math.max(maxCombo,combo);if(o.power==='ice')slow=5;score+=pts;level=1+Math.floor(score/150);
 if(score>best){best=score;try{localStorage.setItem('fm3d-best',best)}catch{}}
 hud();sound('cut');
 for(const side of[-1,1])halves.push({...o,side,cut:ang,rot:0,vx:o.vx-Math.sin(ang)*side*150,vy:o.vy*.3+Math.cos(ang)*side*150,spin:side*2});
 for(let i=0;i<28;i++)drops.push({x:o.x,y:o.y,vx:rand(-300,300),vy:rand(-380,220),r:rand(2,7),c:f[1]==='kiwi'?f[4]:['melon','cherry','pomegranate','berry'].includes(f[1])?'#ff2d55':f[4],life:1});
 texts.push({x:o.x,y:o.y,t:`${f[0]} +${pts}${combo>2?'  x'+combo:''}`,life:1});
}
// Kesuvchi nuqta: sichqoncha ham, qo‘l ham shu funksiyaga keladi
function point(x,y){
 const now=performance.now(),p=trail[trail.length-1];trail.push({x,y,t:now});
 if(state!=='play'||!p||now-p.t>150)return;
 const dx=x-p.x,dy=y-p.y,len=Math.hypot(dx,dy);
 if(len<4||len/Math.max(now-p.t,8)<.25)return;
 for(let i=items.length-1;i>=0;i--){
  const o=items[i];if(!o)continue;
  const k=Math.max(0,Math.min(1,((o.x-p.x)*dx+(o.y-p.y)*dy)/(len*len)));
  if(Math.hypot(p.x+dx*k-o.x,p.y+dy*k-o.y)<o.r*.85){items.splice(i,1);slice(o,Math.atan2(dy,dx));if(state!=='play')break}
 }
}
let handSeen=false;
cv.addEventListener('pointermove',e=>{if(!handSeen)point(e.clientX,e.clientY)});
cv.addEventListener('pointerdown',e=>{if(!handSeen){trail=[];point(e.clientX,e.clientY)}});

function drawBomb(o,t){
 const r=o.r,pulse=1+Math.sin(t/90)*.1;
 g.setLineDash([9,7]);g.strokeStyle='#ff2d3d';g.lineWidth=4;g.beginPath();g.arc(0,0,r*1.3*pulse,0,TAU);g.stroke();g.setLineDash([]);
 oval(g,0,0,r,r,grad(g,'#777','#000',0,0,r));g.fillStyle='#222';g.fillRect(-r*.25,-r*1.15,r*.5,r*.3);
 g.strokeStyle='#d8a45c';g.lineWidth=4;g.beginPath();g.moveTo(0,-r*1.1);g.quadraticCurveTo(r*.1,-r*1.55,r*.5,-r*1.4);g.stroke();
 oval(g,r*.5,-r*1.4,7*pulse,7*pulse,'#ffe45c');
 g.fillStyle='#ff4d5e';g.font=`bold ${r}px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('!',0,3);
}
function move(o,dt){o.vy+=H*.9*dt;o.x+=o.vx*dt;o.y+=o.vy*dt}
function frame(t){
 const dt=Math.min((t-last)/1000||0,.033);last=t;
 const run=state==='play'||state==='over', step=dt*Math.min(1.8,1+(level-1)*.08)*(diff?diff[2]:1)*(slow>0?.45:1);
 if(state==='play'&&slow>0)slow-=dt;
 if(state==='play'&&(spawnIn-=step)<=0){const n=1+(Math.random()*Math.min(1+level/2,4)|0);for(let i=0;i<n;i++)spawn();spawnIn=rand(1.2,1.9)}
 g.clearRect(0,0,W,H);g.save();
 if(shake>0){g.translate(rand(-12,12)*shake,rand(-12,12)*shake);if(run)shake-=dt*2}
 for(let i=items.length-1;i>=0;i--){
  const o=items[i];if(!o)continue;
  if(run){move(o,step);o.a+=o.spin*step}
  if(o.y>H+R*2&&o.vy>0){items.splice(i,1);if(!o.bomb&&state==='play')loseLife();continue}
  g.save();g.translate(o.x,o.y);
  if(o.bomb)drawBomb(o,t);else{if(o.power){const c=o.power==='gold'?'#ffd700':'#7de8ff';oval(g,0,0,o.r*1.35,o.r*1.35,c+'55');g.fillStyle=c;g.font='bold 18px sans-serif';g.textAlign='center';g.fillText(o.power==='gold'?'+50':'MUZ',0,-o.r*1.45)}g.rotate(o.a);const s=o.r*2.5;g.drawImage(SPRITES[o.id],-s/2,-s/2,s,s)}
  g.restore();
 }
 halves=halves.filter(h=>h.y<H+R*3);
 for(const h of halves){
  if(run){move(h,dt);h.rot+=h.spin*dt}
  const s=h.r*2.5;g.save();g.translate(h.x,h.y);g.rotate(h.cut+h.rot);
  g.save();g.beginPath();g.rect(-s,h.side<0?-s:0,s*2,s);g.clip();g.rotate(h.a-h.cut);g.drawImage(SPRITES[h.id],-s/2,-s/2,s,s);g.restore();
  g.rotate(Math.PI/2);inside(g,FRUITS[h.id],h.r);g.restore();
 }
 drops=drops.filter(d=>d.life>0).slice(-200);
 for(const d of drops){if(run){move(d,dt);d.life-=dt*1.2}g.globalAlpha=Math.max(0,d.life);oval(g,d.x,d.y,d.r,d.r,d.c)}
 texts=texts.filter(x=>x.life>0);g.font='bold 24px "Trebuchet MS",sans-serif';g.textAlign='center';g.fillStyle='#fff';
 for(const x of texts){if(run){x.life-=dt;x.y-=40*dt}g.globalAlpha=Math.max(0,Math.min(1,x.life));g.fillText(x.t,x.x,x.y)}
 g.globalAlpha=1;
 trail=trail.filter(p=>performance.now()-p.t<180);
 g.lineCap='round';
 for(let i=1;i<trail.length;i++){g.beginPath();g.moveTo(trail[i-1].x,trail[i-1].y);g.lineTo(trail[i].x,trail[i].y);for(const [c,w] of [['#00e5ff55',24],['#dffcff',10]]){g.strokeStyle=c;g.lineWidth=w*i/trail.length;g.stroke()}}
 if(handSeen&&trail.length){const p=trail[trail.length-1];g.strokeStyle='#39ff88';g.lineWidth=4;g.beginPath();g.arc(p.x,p.y,22,0,TAU);g.stroke()}
 g.restore();
 if(flash>0){g.fillStyle=`rgba(255,90,40,${Math.max(0,flash)*.6})`;g.fillRect(0,0,W,H);if(run)flash-=dt*2.5}
 requestAnimationFrame(frame);
}

// ---------- Kamera va qo‘lni aniqlash ----------
let hands,stream,camRun=0,smooth;
const status=s=>$('status').textContent=s;
function stopCam(){camRun++;handSeen=false;if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;pv.clearRect(0,0,pv.canvas.width,pv.canvas.height)}
// Faqat o‘ng qo‘l; kesuvchi nuqta ko‘rsatkich barmoq uchi
const BONES=[[0,1,2,3,4],[0,5,6,7,8],[9,10,11,12],[13,14,15,16],[0,17,18,19,20],[5,9,13,17]];
function onResults(res){
 if(!stream)return;
 const c=pv.canvas,PW=320,PH=Math.round(PW*(video.videoHeight||3)/(video.videoWidth||4));
 if(c.height!==PH)c.height=PH;
 pv.save();pv.translate(PW,0);pv.scale(-1,1);pv.drawImage(res.image,0,0,PW,PH);
 const all=res.multiHandLandmarks||[];
 // Kadr ko‘zgulanmasdan yuborilgani uchun MediaPipe o‘ng qo‘lni "Left" deb belgilaydi
 const i=all.findIndex((_,n)=>res.multiHandedness[n].label==='Left'),lm=all[i],ok=!!lm;
 if(lm){
  const xs=lm.map(p=>p.x*PW),ys=lm.map(p=>p.y*PH),x0=Math.min(...xs),y0=Math.min(...ys);
  pv.strokeStyle='#ff5fa2';pv.lineWidth=2;pv.strokeRect(x0-8,y0-8,Math.max(...xs)-x0+16,Math.max(...ys)-y0+16);
  pv.strokeStyle='#00e5ff';pv.lineWidth=3;
  for(const line of BONES){pv.beginPath();line.forEach(n=>pv.lineTo(xs[n],ys[n]));pv.stroke()}
  lm.forEach((_,n)=>oval(pv,xs[n],ys[n],n===8?8:3,n===8?8:3,n===8?'#39ff88':'#fff'));
 }
 if(ok){
  const k=+$('sens').value,map=v=>Math.max(0,Math.min(1,(v-.5)*k+.5)),x=map(1-lm[8].x)*W,y=map(lm[8].y)*H;
  if(!handSeen){trail=[];smooth={x,y}}
  const f=Math.min(1,.45+Math.hypot(x-smooth.x,y-smooth.y)/200);
  smooth.x+=(x-smooth.x)*f;smooth.y+=(y-smooth.y)*f;handSeen=true;point(smooth.x,smooth.y);status('O‘ng qo‘l aniqlandi ✅');
 }else{
  if(handSeen)trail=[];handSeen=false;
  status(all.length?'O‘ng qo‘lingizni ko‘rsating':'Qo‘l ko‘rinmayapti');
 }
 pv.restore();
}
function camError(e){
 stopCam();status('Kamera ishlamayapti');
 const msg={NotAllowedError:'Kameraga ruxsat berilmadi. Manzil satridagi kamera belgisidan ruxsat bering.',NotFoundError:'Kamera topilmadi. Kamerani ulang.',NotReadableError:'Kamera band. Zoom, Telegram yoki boshqa dasturni yoping.'}[e.name]||e.message||'Noma’lum xatolik.';
 if(state==='play'){state='pause';$('pause').textContent='Resume'}
 show('Kamera xatosi',msg+'\nSichqoncha bilan ham o‘ynashingiz mumkin.',state==='pause'?'Sichqoncha bilan davom etish':'Sichqoncha bilan o‘ynash');
 $('mouse').hidden=true;$('retry').hidden=false;
}
async function startCam(){
 stopCam();const id=camRun;
 $('primary').disabled=$('retry').disabled=true;status('Yuklanmoqda…');
 try{
  if(!window.isSecureContext||!navigator.mediaDevices)throw new Error('Kamera faqat HTTPS yoki localhost orqali ishlaydi. README faylini o‘qing.');
  if(!window.Hands)throw new Error('MediaPipe yuklanmadi. Internetni tekshirib, sahifani yangilang.');
  const s=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:480},height:{ideal:360},frameRate:{ideal:30},facingMode:'user'},audio:false});
  stream=s;video.srcObject=s;await video.play();
  s.getVideoTracks()[0].onended=()=>camError(new Error('Kamera uzilib qoldi.'));
  if(!hands){
   const h=new window.Hands({locateFile:f=>'https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/'+f});
   h.setOptions({maxNumHands:2,modelComplexity:0,minDetectionConfidence:.6,minTrackingConfidence:.5});
   h.onResults(onResults);await h.initialize();hands=h;
  }
  let seen=-1,sentAt=0;
  const loop=async()=>{
   if(id!==camRun)return;
   if(video.readyState>=2&&video.currentTime!==seen&&performance.now()-sentAt>=30){seen=video.currentTime;sentAt=performance.now();try{await hands.send({image:video})}catch(e){hands=null;camError(e);return}}
   requestAnimationFrame(loop);
  };
  loop();start();
 }catch(e){camError(e)}
 finally{$('primary').disabled=$('retry').disabled=false}
}
function audioOn(){try{actx=actx||new AudioContext();actx.resume()}catch{}}
$('primary').onclick=()=>{
 audioOn();
 if(!$('retry').hidden){state==='pause'?resume():start()}
 else if(state==='menu')startCam();
 else if(state==='pause')resume();
 else start();
};
$('mouse').onclick=()=>{audioOn();stopCam();status('Sichqoncha rejimi');start()};
$('retry').onclick=()=>{audioOn();startCam()};
$('pause').onclick=()=>{if(state==='play')pause();else if(state==='pause')resume()};
addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat){e.preventDefault();$('pause').click()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
hud();requestAnimationFrame(frame);
$('sound').onclick=()=>{muted=!muted;$('sound').textContent=muted?'🔇':'🔊'};
$('full').onclick=()=>{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();p?.catch(()=>{})};
