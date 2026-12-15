(function(){
if(!R)return;
var i,PI=Math.PI,TAU=PI*2,rnd=Math.random;
function ease(x){x=Math.max(0,Math.min(1,x));return 1-Math.pow(1-x,3)}

var ray=new THREE.Raycaster(),ptr=new THREE.Vector2(),pickables=[giftsGroup,roseGroup,snowmanGroup].concat(cabinGroups,lanternGroups);
function handleTap(cx,cy){
  if(noteOpen){hideNote();return}
  ptr.x=(cx/innerWidth)*2-1;ptr.y=-(cy/innerHeight)*2+1;ray.setFromCamera(ptr,cam);
  var hits=ray.intersectObjects(pickables,true),pk=null,q;
  for(q=0;q<hits.length;q++){var p=hits[q].object.userData.pick;if(p){pk=p;break}}
  if(pk){if(pk.t==="gift")openGift(pk.i);else if(pk.t==="cabin")openCabin(pk.i);else if(pk.t==="lantern")openLantern(pk.i);else if(pk.t==="rose")openRose();else openSnow();return}
  if(ray.intersectObject(tree,true).length){showWish();return}
  launchFW();sfx("sparkle");
}

var tYaw=yaw,pitch=.22,dist=34,tPitch=pitch,tDist=dist,pointers={},dragMoved=false,pinchStart=0,pinchDistStart=dist,lastX=0,lastY=0,lastInt=0,camVel=0;
function onResize(){var w=innerWidth,h=innerHeight;cam.aspect=w/Math.max(1,h);cam.updateProjectionMatrix();R.setPixelRatio(Q.pr);R.setSize(w,h,false);U.uPR.value=R.getPixelRatio()}
onResize();addEventListener("resize",onResize);
function hideHint(){$("#hint").classList.add("off")}
function getPinchDist(){var ids=Object.keys(pointers);return ids.length<2?0:Math.hypot(pointers[ids[0]].x-pointers[ids[1]].x,pointers[ids[0]].y-pointers[ids[1]].y)}

canvas.addEventListener("pointerdown",function(e){
  e.preventDefault();ensureAudio();
  if(canvas.setPointerCapture)try{canvas.setPointerCapture(e.pointerId)}catch(err){}
  pointers[e.pointerId]={x:e.clientX,y:e.clientY};var cnt=Object.keys(pointers).length;lastInt=performance.now();camVel=0;hideHint();
  if(cnt===1){lastX=e.clientX;lastY=e.clientY;dragMoved=false}else if(cnt===2){pinchStart=getPinchDist();pinchDistStart=tDist;dragMoved=true}
},{passive:false});

canvas.addEventListener("pointermove",function(e){
  if(!pointers[e.pointerId])return;e.preventDefault();
  pointers[e.pointerId].x=e.clientX;pointers[e.pointerId].y=e.clientY;var ids=Object.keys(pointers);
  if(ids.length===2){var cd=getPinchDist();if(pinchStart>0&&!noteOpen)tDist=Math.max(14,Math.min(72,pinchDistStart+(pinchStart-cd)*.065));lastInt=performance.now();return}
  if(ids.length!==1)return;
  var dx=e.clientX-lastX,dy=e.clientY-lastY;if(Math.abs(dx)+Math.abs(dy)>3)dragMoved=true;
  tYaw-=dx*.0055;tPitch=Math.max(.04,Math.min(1.12,tPitch+dy*.0045));camVel=-dx*.000018;lastX=e.clientX;lastY=e.clientY;lastInt=performance.now();
},{passive:false});

function releasePtr(e){if(!pointers[e.pointerId])return;var wasTap=Object.keys(pointers).length===1&&!dragMoved;delete pointers[e.pointerId];if(wasTap)handleTap(e.clientX,e.clientY);if(Object.keys(pointers).length<2)pinchStart=0;if(!Object.keys(pointers).length)dragMoved=false}
canvas.addEventListener("pointerup",releasePtr);
canvas.addEventListener("pointercancel",function(e){delete pointers[e.pointerId];pinchStart=0;dragMoved=true});
canvas.addEventListener("wheel",function(e){e.preventDefault();if(!noteOpen)tDist=Math.max(14,Math.min(72,tDist+e.deltaY*.018));lastInt=performance.now();hideHint()},{passive:false});
canvas.addEventListener("dblclick",function(e){e.preventDefault();tDist=34;tPitch=.22;tYaw=.45;lastInt=performance.now()});
addEventListener("keydown",function(e){if(e.key==="Escape"&&noteOpen)hideNote()});
X.onSleigh=function(){sfx("bell")};

var clock=new THREE.Clock(),fAcc=0,fN=0;
function animate(){
  requestAnimationFrame(animate);
  var dt=Math.min(.05,clock.getDelta()),t=clock.elapsedTime;
  U.uT.value=t;U.uB.value=Math.max(0,U.uB.value-dt*.9);
  fAcc+=dt;fN++;if(fN>=90){if(fAcc/fN>.034&&Q.pr>1.01){Q.pr=Math.max(1,Q.pr-.25);onResize()}fAcc=0;fN=0}
  var interacting=Object.keys(pointers).length>0;
  if(!interacting&&!noteOpen&&performance.now()-lastInt>4500)tYaw+=dt*.045;
  var smth=1-Math.exp(-dt*5.5);
  yaw+=(tYaw-yaw)*smth;pitch+=(tPitch-pitch)*smth;dist+=(tDist-dist)*smth;look.lerp(tLook,1-Math.exp(-dt*3.2));
  if(!interacting&&Math.abs(camVel)>.000001){tYaw+=camVel*dt*60;camVel*=Math.exp(-dt*4.5)}
  var hz=Math.cos(pitch)*dist;
  cam.position.set(look.x+Math.sin(yaw)*hz,look.y-1.5+Math.sin(pitch)*dist,look.z+Math.cos(yaw)*hz);cam.lookAt(look);

  star.rotation.y=t*.45;star.rotation.z=Math.sin(t*.8)*.035;sglow.scale.setScalar(10+Math.sin(t*3)*1.2);
  pl.intensity=2.4+Math.sin(t*2.3)*.25+Math.sin(t*7.1)*.1;pl2.intensity=1.5+Math.sin(t*1.8)*.18;
  for(i=0;i<winGlows.length;i++)winGlows[i].material.opacity=.5+.15*Math.sin(t*1.7+i);

  for(i=0;i<gifts.length;i++){
    var gf=gifts[i];if(!gf.open)continue;
    gf.t+=dt;var tt=gf.t;
    if(tt<.55){gf.group.rotation.z=Math.sin(tt*70)*.08*(1-tt/.55);gf.coreGlow.scale.setScalar(2.4+tt*4)}
    else{
      if(!gf.popped){gf.popped=true;popGift(gf)}
      if(gf.lid.visible){gf.lid.position.addScaledVector(gf.lv,dt);gf.lv.y-=18*dt;gf.lid.rotation.x+=dt*5;gf.lid.rotation.z+=dt*3;if(tt>2.4)gf.lid.visible=false}
      var rs=Math.max(.001,1-(tt-.55)/.5);gf.r1.scale.y=rs;gf.r2.scale.y=rs;gf.r1.position.y=gf.r2.position.y=gf.bh*rs/2;
      var k=ease((tt-.75)/1.1);gf.reveal.scale.setScalar(.001+k*.999);gf.reveal.position.y=gf.baseRevealY+k*2.2;gf.reveal.rotation.y+=dt*.8;gf.reveal.rotation.x=Math.sin(t*1.3+i)*.08;
      gf.beam.material.opacity=Math.max(.28,.95-(tt-.55)*.25)*(.85+.15*Math.sin(t*5+i));gf.coreGlow.scale.setScalar(2.4+Math.sin(t*4+i)*.35);
      if(tt>1.9&&!gf.noted){gf.noted=true;showNote(giftNotePos(gf),gf.note)}
    }
  }

  for(i=0;i<lanternGroups.length;i++)if(lanternGroups[i].userData.used)lanternGroups[i].userData.glow.material.opacity=.7+.25*Math.sin(t*3+i);

  for(i=rockets.length-1;i>=0;i--){
    var r=rockets[i];r.t+=dt;var u=Math.min(1,r.t/r.T),e=1-Math.pow(1-u,2);
    var rx2=r.x0+(r.tx-r.x0)*u,ry2=r.ty*e,rz2=r.z0+(r.tz-r.z0)*u;
    X.emit(rx2,ry2,rz2,0,0,0,1,.85,.55,.22,1.6,0);
    if(r.t>=r.T){burst(r);rockets.splice(i,1)}
  }

  if(noteOpen){noteK=Math.min(1,noteK+dt*3.2)}else{noteK=Math.max(0,noteK-dt*4.5)}
  if(noteK>.001){
    var nk=ease(noteK);
    noteMesh.visible=true;noteGlow.visible=true;
    noteMesh.position.copy(notePos);noteMesh.quaternion.copy(cam.quaternion);
    noteMesh.scale.set(nk*(.25+.75*nk),nk,1);noteMat.opacity=Math.min(1,nk*1.4);
    noteGlow.position.copy(notePos);noteGlow.scale.setScalar(11*nk);noteGlow.material.opacity=.55*nk;
  }else{noteMesh.visible=false;noteGlow.visible=false}

  X.step(dt,t);

  for(i=0;i<NS;i++){
    snowPos[i*3+1]-=snowSpd[i]*2.4*dt;snowPos[i*3]+=Math.sin(t*1.2+snowPh[i])*.4*dt;snowPos[i*3+2]+=Math.cos(t*.7+snowPh[i])*.15*dt;
    if(snowPos[i*3+1]<0){snowPos[i*3+1]=46;snowPos[i*3]=(rnd()-.5)*120;snowPos[i*3+2]=(rnd()-.5)*120}
  }
  snowGeo.attributes.position.needsUpdate=true;

  for(i=0;i<NE;i++){embPos[i*3+1]+=embSpd[i]*dt;embPos[i*3]+=Math.sin(t+i)*.35*dt;if(embPos[i*3+1]>28)resetEmber(i)}
  embGeo.attributes.position.needsUpdate=true;

  R.render(scene,cam);
}
animate();
})();
    
