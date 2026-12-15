(function(){
if(!R)return;
var i,PI=Math.PI,TAU=PI*2,rnd=Math.random;
function ease(x){x=Math.max(0,Math.min(1,x));return 1-Math.pow(1-x,3)}
var musicBtn=$("#musicBtn"),fwBtn=$("#fwBtn"),toastTimer=null;

/* Piano carol + sound effects */
var AC=null,master=null,wet=null,nbuf=null,musicOn=false,mTimer=null,nextT=0,stepI=0,E8=.46;
function ensureAudio(){
  if(AC){if(AC.state==="suspended")AC.resume();return AC}
  var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
  AC=new C();master=AC.createGain();master.gain.value=.9;master.connect(AC.destination);
  var d=AC.createDelay(1);d.delayTime.value=.27;var fb=AC.createGain();fb.gain.value=.34;var lp=AC.createBiquadFilter();lp.type="lowpass";lp.frequency.value=2400;
  wet=AC.createGain();wet.gain.value=.5;wet.connect(d);d.connect(lp);lp.connect(fb);fb.connect(d);lp.connect(master);
  return AC;
}
function piano(f,t,dur,v){
  var g=AC.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(v*.35,t+.35);g.gain.exponentialRampToValueAtTime(.0001,t+dur+1.4);
  [[1,1],[2,.38],[3,.14],[4,.06]].forEach(function(h,k){var o=AC.createOscillator(),hg=AC.createGain();o.type="sine";o.frequency.value=f*h[0]*(k?1.0006:1);hg.gain.value=h[1];o.connect(hg);hg.connect(g);o.start(t);o.stop(t+dur+1.5)});
  g.connect(master);g.connect(wet);
}
function tone(f,t,dur,v,type){var o=AC.createOscillator(),g=AC.createGain();o.type=type||"sine";o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0005,t+dur);o.connect(g);g.connect(master);g.connect(wet);o.start(t);o.stop(t+dur+.05)}
function noise(t,dur,type,freq,v){
  if(!nbuf){nbuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);var d=nbuf.getChannelData(0);for(var q=0;q<d.length;q++)d[q]=Math.random()*2-1}
  var s=AC.createBufferSource();s.buffer=nbuf;var f=AC.createBiquadFilter();f.type=type;f.frequency.value=freq;var g=AC.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+dur);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+dur+.05);
}
function sfx(k){
  if(!ensureAudio())return;var t=AC.currentTime+.01,q;
  if(k==="bell"){for(q=0;q<7;q++)tone(1800+(q%3)*260+q*40,t+q*.06,.4,.045,"sine")}
  else if(k==="sparkle"){[784,988,1175,1568,1976,2349].forEach(function(f,q2){tone(f,t+q2*.07,.9,.055,"triangle")})}
  else if(k==="boom"){noise(t,1.2,"lowpass",380,.6);tone(90,t,.9,.5,"sine");for(q=0;q<8;q++)noise(t+.18+rnd()*.8,.05,"highpass",3500,.09)}
  else if(k==="paper"){noise(t,.25,"highpass",2200,.08);noise(t+.05,.18,"bandpass",900,.05)}
}
var N={C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25,F5:698.46};
var MEL=[["G4",3],["A4",1],["G4",2],["E4",6],["G4",3],["A4",1],["G4",2],["E4",6],["D5",4],["D5",2],["B4",6],["C5",4],["C5",2],["G4",6],["A4",4],["A4",2],["C5",3],["B4",1],["A4",2],["G4",3],["A4",1],["G4",2],["E4",6],["A4",4],["A4",2],["C5",3],["B4",1],["A4",2],["G4",3],["A4",1],["G4",2],["E4",6],["D5",4],["D5",2],["F5",3],["D5",1],["B4",2],["C5",6],["E5",3],["C5",1],["G4",2],["E4",3],["G4",1],["F4",2],["D4",6],["C4",6]];
var CH={C:[130.81,164.81,196],G:[98,123.47,146.83],F:[87.31,110,130.81]},BARS="CCCCGGCCFFCCFFCCGGCCFGC",EV=[],LOOP=0;
(function(){var s=0,b;MEL.forEach(function(n){(EV[s]=EV[s]||[]).push([N[n[0]],n[1],.17]);s+=n[1]});LOOP=s;
for(b=0;b<23;b++){var c=CH[BARS[b]];[0,2,1,2,1,2].forEach(function(ix,p){var st=b*6+p;(EV[st]=EV[st]||[]).push([c[ix],2.2,p?.055:.11])})}})();
function sched(){while(nextT<AC.currentTime+.7){(EV[stepI]||[]).forEach(function(n){piano(n[0],nextT,n[1]*E8,n[2])});nextT+=E8;stepI=(stepI+1)%LOOP}}
function startMusic(){if(!ensureAudio())return false;musicOn=true;nextT=AC.currentTime+.15;sched();clearInterval(mTimer);mTimer=setInterval(sched,200);return true}
function stopMusic(){musicOn=false;clearInterval(mTimer);mTimer=null}
musicBtn.addEventListener("click",function(e){e.stopPropagation();
  if(!musicOn){if(!startMusic()){showToast("This browser does not support the music feature.");return}musicBtn.textContent="❚❚ Pause Piano";musicBtn.setAttribute("aria-pressed","true")}
  else{stopMusic();musicBtn.textContent="♪ Play Piano";musicBtn.setAttribute("aria-pressed","false")}
});
document.addEventListener("visibilitychange",function(){if(document.hidden){clearInterval(mTimer)}else if(musicOn&&AC){nextT=AC.currentTime+.15;clearInterval(mTimer);mTimer=setInterval(sched,200)}});

function showToast(msg,dur){var t=$("#toast");t.textContent=msg;t.classList.add("on");U.uB.value=1.2;if(toastTimer)clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove("on")},dur||4000)}

/* In-world 3D unfolding note */
var noteCv=document.createElement("canvas");noteCv.width=768;noteCv.height=1024;
var nc=noteCv.getContext("2d"),noteTex=new THREE.CanvasTexture(noteCv);noteTex.encoding=THREE.sRGBEncoding;noteTex.anisotropy=4;
var noteMat=new THREE.MeshBasicMaterial({map:noteTex,transparent:true,depthTest:false,depthWrite:false,toneMapped:false}),noteMesh=new THREE.Mesh(new THREE.PlaneGeometry(5.4,7.2),noteMat);
noteMesh.renderOrder=999;noteMesh.visible=false;scene.add(noteMesh);
var gtx=new THREE.CanvasTexture((function(){var c=document.createElement("canvas");c.width=c.height=64;var g=c.getContext("2d"),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,"rgba(255,255,255,1)");q.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=q;g.fillRect(0,0,64,64);return c})());
var noteGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:gtx,color:0xffd58a,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthTest:false,depthWrite:false,fog:false}));noteGlow.scale.set(11,11,1);noteGlow.renderOrder=998;noteGlow.visible=false;scene.add(noteGlow);
var noteOpen=false,noteK=0,notePos=new THREE.Vector3(),look=new THREE.Vector3(0,7.5,0),tLook=new THREE.Vector3(0,7.5,0),savedDist=34;
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function wrapText(c,txt,maxW){var w=txt.split(" "),lines=[],l="";w.forEach(function(x){var t=l?l+" "+x:x;if(c.measureText(t).width>maxW&&l){lines.push(l);l=x}else l=t});if(l)lines.push(l);return lines}
function drawNote(n){
  var c=nc,W=768,H=1024,q;c.clearRect(0,0,W,H);c.save();rr(c,6,6,W-12,H-12,30);c.clip();
  var g=c.createRadialGradient(240,200,40,384,520,760);g.addColorStop(0,"#fbf2de");g.addColorStop(1,"#e9d8b6");c.fillStyle=g;c.fillRect(0,0,W,H);
  c.globalAlpha=.05;c.strokeStyle="#7a5a30";for(q=0;q<150;q++){var x=Math.random()*W,y=Math.random()*H;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.random()*60-30,y+Math.random()*10-5);c.stroke()}c.globalAlpha=1;c.restore();
  c.strokeStyle="rgba(150,100,40,.55)";c.lineWidth=3;rr(c,34,34,W-68,H-68,18);c.stroke();
  c.textAlign="center";c.fillStyle="#b88a3e";c.font="600 26px Georgia, serif";c.fillText("✦  ✦  ✦",W/2,96);
  c.font="italic 700 44px Georgia, serif";var hl=wrapText(c,n.heading,W-170);
  var bs=n.text.length>190?36:40,lh=Math.round(bs*1.45);c.font="500 "+bs+"px Georgia, serif";var bl=wrapText(c,n.text,W-150);
  c.font="italic 600 34px Georgia, serif";var sl=wrapText(c,n.sign,W-150);
  var ch=hl.length*54+18+bl.length*lh+30+sl.length*44,y0=140+Math.max(0,(H-140-120-ch)/2),y=y0+36;
  c.textAlign="center";c.fillStyle="#6d0f2a";c.font="italic 700 44px Georgia, serif";hl.forEach(function(l){c.fillText(l,W/2,y);y+=54});
  y+=18;c.textAlign="left";c.fillStyle="#3a1d26";c.font="500 "+bs+"px Georgia, serif";bl.forEach(function(l){c.fillText(l,75,y);y+=lh});
  y+=30;c.textAlign="right";c.fillStyle="#8d1736";c.font="italic 600 34px Georgia, serif";sl.forEach(function(l){c.fillText(l,W-75,y);y+=44});
  c.textAlign="center";c.fillStyle="rgba(120,90,50,.7)";c.font="22px Georgia, serif";c.fillText("tap anywhere to fold this away",W/2,H-66);
  noteTex.needsUpdate=true;
}
function showNote(pos,note){
  drawNote(note);notePos.copy(pos);if(!noteOpen)savedDist=tDist;noteOpen=true;
  tLook.copy(pos);tDist=cam.aspect<1?12.5:13.5;sfx("paper");
}
function hideNote(){noteOpen=false;tLook.set(0,7.5,0);tDist=savedDist}

/* Fireworks */
var PAL=[[1,.82,.45],[1,.93,.8],[1,.4,.55],[.5,.95,.7],[.55,.75,1],[1,.35,.3]],GOLD=[1,.82,.45],rockets=[],yaw=.45;
function launchFW(kind){
  var fx=-Math.sin(yaw),fz=-Math.cos(yaw),rx=Math.cos(yaw),rz=-Math.sin(yaw),dd=58+rnd()*32,lat=(rnd()-.5)*dd*.9,tx=fx*dd+rx*lat,tz=fz*dd+rz*lat;
  kind=kind||["sphere","ring","willow","sphere","ring"][Math.floor(rnd()*5)];
  rockets.push({x0:tx*.9,z0:tz*.9,tx:tx,ty:38+rnd()*26,tz:tz,t:0,T:1+rnd()*.35,kind:kind,col:kind==="willow"?GOLD:PAL[Math.floor(rnd()*PAL.length)],rx:rx,rz:rz});
}
function burst(r){
  var c=r.col,n=Q.low?55:90,k,a,sp,x=r.tx,y=r.ty,z=r.tz;
  if(r.kind==="heart"){n=Q.low?46:64;for(k=0;k<n;k++){var t=k/n*TAU,hx=16*Math.pow(Math.sin(t),3),hy=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);X.emit(x,y,z,r.rx*hx*.72+(rnd()-.5),hy*.72+(rnd()-.5),r.rz*hx*.72,1,.35,.55,2.8,3.4,1.2)}}
  else if(r.kind==="ring"){for(k=0;k<n;k++){a=k/n*TAU;X.emit(x,y,z,r.rx*Math.cos(a)*15,Math.sin(a)*15,r.rz*Math.cos(a)*15,c[0],c[1],c[2],2.2,3,3)}}
  else{var wl=r.kind==="willow";for(k=0;k<n;k++){var u1=rnd()*2-1,u2=rnd()*TAU,s2=Math.sqrt(1-u1*u1);sp=(wl?8:11)+rnd()*(wl?5:8);X.emit(x,y,z,s2*Math.cos(u2)*sp,u1*sp,s2*Math.sin(u2)*sp,c[0],c[1],c[2],wl?3.6:2.3,3.1,wl?4.5:4)}}
  setTimeout(function(){sfx("boom")},180+rnd()*200);
}
function fwShow(n){for(var k=0;k<n;k++)setTimeout(launchFW,k*480);setTimeout(function(){launchFW("heart")},n*480+500)}
fwBtn.addEventListener("click",function(e){e.stopPropagation();ensureAudio();fwShow(6);hideHint()});

/* Opening gifts, cabins, lanterns, rose, snowman & tree */
var openedCount=0,completed=false,cabinNotes=[
  {heading:"A Warm Little Home",text:"Imagine stepping inside, leaving the cold behind, and finding a warm blanket, a cup of cocoa and someone waiting to make you smile.",sign:"— A little winter daydream ♥"},
  {heading:"A Place To Rest",text:"No rushing, no worries for a moment. Just a quiet evening, soft lights and the comfort of knowing that tomorrow is another chance.",sign:"— Sending you peace"},
  {heading:"Christmas Wishes",text:"May your home always be filled with laughter, kindness, warmth and people who make you feel loved.",sign:"— With love ♥"},
  {heading:"A Cozy Evening",text:"A little snow outside, warm lights inside, and your favourite person beside you. That sounds like a pretty perfect evening.",sign:"— Your favorite idiot"},
  {heading:"A Tiny Secret",text:"This cabin is a reminder that even the smallest moments can become some of our favourite memories.",sign:"— Keep making memories"},
  {heading:"A Little Happiness",text:"I hope you find something to smile about today, even if it is something as small as this little glowing window.",sign:"— Always cheering for you"},
  {heading:"The Winter Window",text:"Look at the snow, the lights and the quiet little village. I hope this moment gives you a small break from everything else.",sign:"— A warm hug"},
  {heading:"The Last Cabin",text:"Every little light in this village has a story. I hope yours is filled with good people, beautiful memories and plenty of reasons to smile.",sign:"— Merry Christmas ♥"}
],lanternNotes=[
  {heading:"A Light For You",text:"When the days feel a little dark, I hope you remember that brighter moments are still ahead.",sign:"— Keep shining ♥"},
  {heading:"A Little Hope",text:"Sometimes all we need is one little light to remind us that things can get better.",sign:"— Sending you warmth"},
  {heading:"A Guiding Light",text:"May you always find your way towards the things that bring you peace and happiness.",sign:"— With love"}
];
function puff(p,n,r,g,b,up,sz){for(var k=0;k<n;k++){var a=rnd()*TAU,s=1+rnd()*4;X.emit(p.x,p.y,p.z,Math.cos(a)*s,up+rnd()*4,Math.sin(a)*s,r,g,b,1.2+rnd(),sz||2.2,4)}}
function giftNotePos(gf){var p=gf.group.position.clone();p.y+=gf.bh+4.4;return p}
function openGift(idx){
  var gf=gifts[idx];if(!gf)return;
  if(!gf.open){gf.open=true;gf.t=0;gf.coreGlow.visible=true;openedCount++;$("#progress").textContent="Gifts discovered: "+openedCount+" / 8";sfx("bell");
    var p=gf.group.position;for(var k=0;k<26;k++){var a=rnd()*TAU,r=3+rnd()*2;X.emit(p.x+Math.cos(a)*r,p.y+1+rnd()*2,p.z+Math.sin(a)*r,-Math.cos(a)*r*2.2,.5,-Math.sin(a)*r*2.2,1,.8,.45,.55,2,0)}
    if(openedCount===8&&!completed){completed=true;setTimeout(function(){showToast("You discovered every little surprise. Merry Christmas, Gladwel! ♥",6500);fwShow(12)},5200);setTimeout(function(){X.launchSleigh(yaw);sfx("bell")},9000)}
  }else showNote(giftNotePos(gf),gf.note);
}
function popGift(gf){
  var p=gf.group.position,k,a,sp;gf.group.rotation.z=0;gf.lv=new THREE.Vector3((rnd()-.5)*4,10,(rnd()-.5)*4);gf.beam.visible=true;
  for(k=0;k<90;k++){a=rnd()*TAU;sp=2+rnd()*6;X.emit(p.x,p.y+gf.bh,p.z,Math.cos(a)*sp,6+rnd()*9,Math.sin(a)*sp,1,.8+rnd()*.2,.4+rnd()*.4,1.4+rnd()*1.2,2.4,7)}
  for(k=0;k<24;k++){a=rnd()*TAU;sp=1+rnd()*3;X.emit(p.x,p.y+gf.bh*.5,p.z,Math.cos(a)*sp,2+rnd()*3,Math.sin(a)*sp,.95,.78,.35,1.3,1.8,9)}
  sfx("sparkle");
}
function openCabin(idx){var c=cabinGroups[idx];if(!c)return;var p=c.position.clone();p.y+=2.6;puff(p,36,1,.7,.35,3,2.4);if(!c.userData.opened){c.userData.opened=true;showToast("You found a cozy little cabin.",2500)}sfx("sparkle");p.y+=6.8;showNote(p,cabinNotes[idx])}
function openLantern(idx){var l=lanternGroups[idx];if(!l)return;l.userData.used=true;l.userData.glow.material.opacity=1;l.userData.glow.scale.setScalar(5.5);var p=l.position.clone();p.y+=3.3;puff(p,30,1,.8,.45,2,2);sfx("bell");p.y+=2.4;showNote(p,lanternNotes[idx%lanternNotes.length])}
function openRose(){var p=X.rose.clone();p.y+=1.9;puff(p,50,1,.35,.55,3,2.4);sfx("sparkle");p.y+=3;showNote(p,CFG.rose)}
function openSnow(){var p=X.snow.clone();p.y+=4.5;puff(p,30,.9,.95,1,2,2);sfx("bell");p.y+=2.6;showNote(p,CFG.snowman)}
function showWish(){showToast(CFG.wish,5000);U.uB.value=1.4;sfx("sparkle");for(var k=0;k<60;k++){var a=rnd()*TAU,s=2+rnd()*5;X.emit(0,22.9,0,Math.cos(a)*s,rnd()*5-1,Math.sin(a)*s,1,.82,.45,1.8,2.4,3)}}
                              
