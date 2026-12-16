var CFG={
  title:"Merry Christmas, Gladwel ♥",
  hint:"Drag to explore · pinch to zoom · tap gifts, cabins and lights",
  wish:"Having you as my girlfriend is the best Christmas gift ever, Gladwel ♥",
  notes:[
    {heading:"Note #1: Official & Over The Moon",text:"I still smile thinking that you're officially my girlfriend now. Out of every snowy cabin and glowing light in this village, my favorite thing in the whole world is still just you.",sign:"— From your favorite idiot ♥"},
    {heading:"Note #2: Reasons I Love You",text:"I love how you laugh, how you make ordinary days feel warm, and yes—even when you call me an idiot because I still love every single second with you.",sign:"— Forever your favorite idiot"},
    {heading:"Note #3: Our Cozy Winter Wish",text:"Hey Gladwel, my now favorite person. Umm Christmas with you is such a fun thing😊 Happy festive season",sign:"— Yours always, your favorite idiot"},
    {heading:"Note #4: Secret Bonus Hug",text:"Consider this your official virtual hug coupon, redeemable immediately for extra cuddles, zero arguments, and one very devoted boyfriend.",sign:"— Sent with love by your favorite idiot"},
    {heading:"A Little Reminder",text:"Even on ordinary days, I hope you remember that someone is rooting for you, smiling because of you, and wishing you nothing but beautiful things.",sign:"— With all my love ♥"},
    {heading:"A Wish For You",text:"I hope life is gentle with you. I hope you find reasons to laugh, courage when things get difficult, and little moments that remind you how special you are.",sign:"— Your favorite idiot"},
    {heading:"Our Little World",text:"Congratulations, you now owe me a nice long hug🤭",sign:"— Always cheering for you"},
    {heading:"The Last Little Surprise",text:"You made it to the final gift! I hope this tiny world brought you a smile. Merry Christmas, Gladwel. You deserve a beautiful one. ♥",sign:"— Your favorite idiot, always"}
  ],
  rose:{heading:"A Winter Rose",text:"Even in the middle of cold snow, something warm and lovely can bloom just for you.",sign:"— For Gladwel ♥"},
  snowman:{heading:"Frosty's Greeting",text:"Even a snowman knows you bring plenty of warmth into the winter.",sign:"— Stay cozy ♥"}
};
var $=function(s){return document.querySelector(s)};
$("#ttl").textContent=CFG.title;$("#hint").textContent=CFG.hint;
var canvas=$("#gl"),R,scene,cam,pl,pl2,tree,star,sglow,U,giftsGroup,gifts=[],winGlows=[],cabinGroups=[],cabinPos=[],lanternGroups=[],roseGroup,snowmanGroup,NS,snowPos,snowSpd,snowPh,snowGeo,NE,embPos,embSpd,embGeo,resetEmber,mob,Q,PI=Math.PI,TAU=PI*2,rnd=Math.random;
var X={emit:function(){},step:function(){},launchSleigh:function(){},rose:new THREE.Vector3(),snow:new THREE.Vector3(),onSleigh:function(){}};
(function(){
if(typeof THREE==="undefined"){$("#err").textContent="The 3D engine could not load. Check your connection and refresh.";return}
mob=Math.min(innerWidth,innerHeight)<700;
Q={low:mob,pr:Math.min(devicePixelRatio||1,mob?1.35:1.8)};
try{R=new THREE.WebGLRenderer({canvas:canvas,antialias:Q.pr<2,powerPreference:"high-performance"})}catch(e){$("#err").textContent="This device could not start 3D graphics.";return}
var i,j;
R.setPixelRatio(Q.pr);R.setClearColor(0x171329,1);R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.1;
scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x29243d,.0125);
cam=new THREE.PerspectiveCamera(55,1,.1,420);
scene.add(new THREE.HemisphereLight(0x8395c8,0x202033,1.05));
var moonLight=new THREE.DirectionalLight(0xa6b9ec,.75);moonLight.position.set(-60,90,-80);scene.add(moonLight);
pl=new THREE.PointLight(0xffb060,2.4,75,2);pl.position.set(0,11,0);scene.add(pl);
pl2=new THREE.PointLight(0xff9a4a,1.5,38,2);pl2.position.set(0,3,0);scene.add(pl2);
function sm(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)}
function gh(x,z){return(Math.sin(x*.05)*Math.cos(z*.04)*2.2+Math.sin(x*.13+z*.09)*.6)*sm(20,50,Math.hypot(x,z))}
function makeTex(hard){var c=document.createElement("canvas");c.width=c.height=64;var g=c.getContext("2d"),q=g.createRadialGradient(32,32,0,32,32,32);if(hard){q.addColorStop(0,"#fff");q.addColorStop(.8,"#fff");q.addColorStop(1,"rgba(255,255,255,0)")}else{q.addColorStop(0,"rgba(255,255,255,1)");q.addColorStop(.25,"rgba(255,255,255,.5)");q.addColorStop(1,"rgba(255,255,255,0)")}g.fillStyle=q;g.fillRect(0,0,64,64);var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
var gt=makeTex(false),mt=makeTex(true);
function glow(col,sc,op,x,y,z,fog){var s=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,color:col,opacity:op,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:!!fog}));s.scale.set(sc,sc,1);s.position.set(x,y,z);return s}
function std(c,r,m,e){return new THREE.MeshStandardMaterial({color:c,roughness:r===undefined?.8:r,metalness:m||0,emissive:e||0})}
var skyGeo=new THREE.SphereGeometry(300,32,18),skyPos=skyGeo.attributes.position,skyColors=[],sBot=new THREE.Color("#292039"),sMid=new THREE.Color("#92563f"),sTop=new THREE.Color("#070c26"),sTmp=new THREE.Color();
for(i=0;i<skyPos.count;i++){var h=skyPos.getY(i)/300;if(h<0)sTmp.copy(sBot);else sTmp.copy(sMid).lerp(sTop,Math.pow(h,.48));skyColors.push(sTmp.r,sTmp.g,sTmp.b)}
skyGeo.setAttribute("color",new THREE.Float32BufferAttribute(skyColors,3));
scene.add(new THREE.Mesh(skyGeo,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,depthWrite:false})));
var starPos=[];for(i=0;i<420;i++){var sa=rnd()*TAU,se=.12+rnd()*1.35;starPos.push(Math.cos(sa)*Math.cos(se)*280,Math.sin(se)*280,Math.sin(sa)*Math.cos(se)*280)}
var starGeo=new THREE.BufferGeometry();starGeo.setAttribute("position",new THREE.Float32BufferAttribute(starPos,3));
scene.add(new THREE.Points(starGeo,new THREE.PointsMaterial({size:1.6,sizeAttenuation:false,color:0xffffff,transparent:true,opacity:.85,fog:false,depthWrite:false})));
var moon=new THREE.Sprite(new THREE.SpriteMaterial({map:mt,color:0xfff2d7,fog:false,depthWrite:false}));moon.scale.set(23,23,1);moon.position.set(-140,130,-170);scene.add(moon);
scene.add(glow(0xbcd0ff,85,.2,-140,130,-170,0));
var groundGeo=new THREE.PlaneGeometry(420,420,84,84);groundGeo.rotateX(-PI/2);var groundPos=groundGeo.attributes.position;
for(i=0;i<groundPos.count;i++)groundPos.setY(i,gh(groundPos.getX(i),groundPos.getZ(i)));
groundGeo.computeVertexNormals();scene.add(new THREE.Mesh(groundGeo,std(0xc9d5ee,.98,0)));
var pool=new THREE.Mesh(new THREE.CircleGeometry(27,48).rotateX(-PI/2),new THREE.MeshBasicMaterial({map:gt,color:0xff8a3a,transparent:true,opacity:.48,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
pool.position.y=.22;scene.add(pool);

tree=new THREE.Group();scene.add(tree);
var trunk=new THREE.Mesh(new THREE.CylinderGeometry(.5,.78,4.2,10),std(0x49301e,1));trunk.position.y=2.1;tree.add(trunk);
var levels=10,perLevel=20,perBranch=12,branchTotal=levels*perLevel,needleTotal=branchTotal*perBranch;
var branches=new THREE.InstancedMesh(new THREE.CylinderGeometry(.032,.12,1,6),std(0x335a3a,.95),branchTotal);
var needles=new THREE.InstancedMesh(new THREE.ConeGeometry(.34,1.15,7),std(0x1f5637,.92),needleTotal);
var dummy=new THREE.Object3D(),up=new THREE.Vector3(0,1,0),dir=new THREE.Vector3(),greens=[0x15452a,0x1d5435,0x26613d,0x184229,0x2e6b44,0x215b39],bi=0,ni=0;
for(var lv=0;lv<levels;lv++){
  var lvT=lv/levels,by=2.8+lvT*17.2,bLen=5.1*(1-lvT*.78);
  for(var b=0;b<perLevel;b++){
    var ang=(b/perLevel)*TAU+lv*.31+(rnd()-.5)*.14,len=bLen*(.82+rnd()*.32);
    dir.set(Math.cos(ang),-.25-rnd()*.14,Math.sin(ang)).normalize();
    var start=new THREE.Vector3(Math.cos(ang)*.22,by,Math.sin(ang)*.22),end=start.clone().addScaledVector(dir,len);
    dummy.position.copy(start).add(end).multiplyScalar(.5);dummy.quaternion.setFromUnitVectors(up,dir);dummy.scale.set(1,len,1);dummy.updateMatrix();
    branches.setMatrixAt(bi++,dummy.matrix);
    for(var n=0;n<perBranch;n++){
      var prog=.14+n*(.84/perBranch)+rnd()*.05,pos=start.clone().lerp(end,prog),sp=.62+rnd()*.45;
      pos.x+=(rnd()-.5)*sp;pos.z+=(rnd()-.5)*sp;pos.y+=(rnd()-.5)*.42;
      var nDir=dir.clone();nDir.x+=(rnd()-.5)*.85;nDir.z+=(rnd()-.5)*.85;nDir.y-=.32+rnd()*.25;nDir.normalize();
      dummy.position.copy(pos);dummy.quaternion.setFromUnitVectors(up,nDir);dummy.scale.setScalar(.72+rnd()*.52);dummy.updateMatrix();
      needles.setMatrixAt(ni,dummy.matrix);needles.setColorAt(ni++,new THREE.Color(greens[Math.floor(rnd()*greens.length)]).multiplyScalar(.9+rnd()*.22));
    }
  }
}
branches.instanceMatrix.needsUpdate=true;needles.instanceMatrix.needsUpdate=true;needles.instanceColor.needsUpdate=true;
tree.add(branches);tree.add(needles);
var snowTips=new THREE.InstancedMesh(new THREE.SphereGeometry(.12,5,4),std(0xe2eaf7,.95),150);
for(i=0;i<150;i++){var sy=3.6+rnd()*15.8,sa2=rnd()*TAU,sr=7.3*(1-(sy-2.8)/22);dummy.position.set(Math.cos(sa2)*sr,sy,Math.sin(sa2)*sr);dummy.scale.setScalar(.45+rnd()*.75);dummy.updateMatrix();snowTips.setMatrixAt(i,dummy.matrix)}
snowTips.instanceMatrix.needsUpdate=true;tree.add(snowTips);
var starShape=new THREE.Shape();for(i=0;i<10;i++){var an=-PI/2+i*PI/5,rr=i%2?.55:1.3;starShape[i?"lineTo":"moveTo"](Math.cos(an)*rr,Math.sin(an)*rr)}starShape.closePath();
var starGeo=new THREE.ExtrudeGeometry(starShape,{depth:.4,bevelEnabled:true,bevelThickness:.07,bevelSize:.07,bevelSegments:2});starGeo.translate(0,0,-.2);
star=new THREE.Mesh(starGeo,new THREE.MeshStandardMaterial({color:0xffd77f,emissive:0xb87924,emissiveIntensity:.8,metalness:.65,roughness:.25}));star.position.y=22.9;tree.add(star);
sglow=glow(0xffc266,10,.9,0,22.9,0,0);tree.add(sglow);
function radAt(y){return Math.max(.3,7.6*(1-(y-1.5)/21))}
var NL=mob?340:520,lp=new Float32Array(NL*3),ls=new Float32Array(NL),lph=new Float32Array(NL),lc=new Float32Array(NL*3),pal=[[1,.78,.4],[1,.93,.8],[1,.35,.4],[1,.6,.25],[.7,.85,1]];
for(i=0;i<NL;i++){var s=i/NL,ly=2.2+s*19.6,a2=s*TAU*9+(i%2)*PI,rad=radAt(ly)+.24,pc=pal[Math.floor(rnd()*pal.length)];lp[i*3]=Math.cos(a2)*rad;lp[i*3+1]=ly;lp[i*3+2]=Math.sin(a2)*rad;ls[i]=.8+rnd()*.7;lph[i]=rnd();lc[i*3]=pc[0];lc[i*3+1]=pc[1];lc[i*3+2]=pc[2]}
var lightGeo=new THREE.BufferGeometry();lightGeo.setAttribute("position",new THREE.BufferAttribute(lp,3));lightGeo.setAttribute("aS",new THREE.BufferAttribute(ls,1));lightGeo.setAttribute("aP",new THREE.BufferAttribute(lph,1));lightGeo.setAttribute("aC",new THREE.BufferAttribute(lc,3));
U={uT:{value:0},uPR:{value:R.getPixelRatio()},uB:{value:0}};
tree.add(new THREE.Points(lightGeo,new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
vertexShader:"uniform float uT,uPR,uB;attribute float aS,aP;attribute vec3 aC;varying vec3 vC;varying float vA;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;vA=.6+.4*sin(uT*2.2+aP*6.283);vC=aC*(1.+uB*.8);gl_PointSize=aS*(1.+uB*.5)*uPR*(250./-mv.z);}",
fragmentShader:"varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,d);a*=a;gl_FragColor=vec4(vC,a*vA);}"})));
var NO=46,orn=new THREE.InstancedMesh(new THREE.SphereGeometry(.34,12,10),std(0xffffff,.25,.6),NO),oCols=[0xb3203f,0xe8bd63,0x7a1230,0xcfd8ea];
for(i=0;i<NO;i++){var oy=3+rnd()*16.5,oa=rnd()*TAU,orr=radAt(oy)+.12;dummy.position.set(Math.cos(oa)*orr,oy,Math.sin(oa)*orr);dummy.scale.setScalar(.8+rnd()*.5);dummy.updateMatrix();orn.setMatrixAt(i,dummy.matrix);orn.setColorAt(i,new THREE.Color(oCols[i%4]))}
orn.instanceMatrix.needsUpdate=true;orn.instanceColor.needsUpdate=true;tree.add(orn);
tree.add(glow(0xff9a4a,42,.28,0,11,0,0));tree.add(glow(0xff6a30,82,.14,0,11,0,0));
giftsGroup=new THREE.Group();scene.add(giftsGroup);
var giftColors=[0x8d1736,0x1d5a3a,0xc99a3f,0x243b73,0xa61c46,0x2f6b50,0xcfd8ea,0x713c71],ribbonMat=std(0xf3c96b,.3,.65,0x382000),keepMats=[std(0xff6688,.22,.5,0x501020),std(0x39a66e,.3,.35),std(0xffd16b,.2,.7,0x68400c),std(0xb8dfff,.18,.5),std(0xffc05a,.2,.7)];
function makeHeart(mat){var sh=new THREE.Shape();sh.moveTo(0,.35);sh.bezierCurveTo(-.9,1.1,-1.2,.1,0,-.8);sh.bezierCurveTo(1.2,.1,.9,1.1,0,.35);var g=new THREE.ExtrudeGeometry(sh,{depth:.22,bevelEnabled:true,bevelThickness:.1,bevelSize:.08,bevelSegments:3});g.center();return new THREE.Mesh(g,mat)}
function makeStarKeep(mat){var sh=new THREE.Shape();for(var k=0;k<10;k++){var a=-PI/2+k*PI/5,r=k%2===0?.85:.36;sh[k?"lineTo":"moveTo"](Math.cos(a)*r,Math.sin(a)*r)}sh.closePath();var g=new THREE.ExtrudeGeometry(sh,{depth:.2,bevelEnabled:true,bevelThickness:.06,bevelSize:.06,bevelSegments:2});g.center();return new THREE.Mesh(g,mat)}
function createKeepsake(idx){
  var grp=new THREE.Group(),mat=keepMats[idx%keepMats.length],obj;
  if(idx===0)obj=makeHeart(mat);else if(idx===1)obj=new THREE.Mesh(new THREE.ConeGeometry(.65,1.5,8),mat);else if(idx===2)obj=makeStarKeep(mat);else if(idx===3)obj=new THREE.Mesh(new THREE.IcosahedronGeometry(.72,1),mat);else if(idx===4)obj=new THREE.Mesh(new THREE.TorusGeometry(.55,.17,12,32),mat);
  else if(idx===6){obj=new THREE.Group();var h=new THREE.Mesh(new THREE.BoxGeometry(1.05,.8,.9),mat);h.position.y=.2;obj.add(h);var rf=new THREE.Mesh(new THREE.ConeGeometry(.85,.8,4),ribbonMat);rf.rotation.y=PI/4;rf.position.y=.95;obj.add(rf);var dr=new THREE.Mesh(new THREE.BoxGeometry(.2,.42,.04),std(0x3b2119,.8));dr.position.set(0,.18,.47);obj.add(dr)}
  else obj=new THREE.Mesh(new THREE.SphereGeometry(idx===5?.62:.65,24,18),mat);
  if(idx!==6)obj.position.y=.1;grp.add(obj);
  if(idx===0||idx===4||idx===5){var lp=new THREE.Mesh(new THREE.TorusGeometry(.18,.045,8,18),ribbonMat);lp.position.y=.7;grp.add(lp)}
  return grp;
}
for(var i=0;i<8;i++){
  var ga=i/8*TAU+.25,gr=8.8+(i%3)*1.15,w=1.45+(i%2)*.45,bh=1.15+(i%3)*.25,lh=.24,gift=new THREE.Group(),boxMat=std(giftColors[i],.42,.12,0x100509);
  var bx=new THREE.Mesh(new THREE.BoxGeometry(w,bh,w),boxMat);bx.position.y=bh/2;gift.add(bx);
  var r1=new THREE.Mesh(new THREE.BoxGeometry(w*.16,bh+.03,w+.04),ribbonMat);r1.position.y=bh/2;gift.add(r1);
  var r2=new THREE.Mesh(new THREE.BoxGeometry(w+.04,bh+.03,w*.16),ribbonMat);r2.position.y=bh/2;gift.add(r2);
  var lid=new THREE.Group();lid.position.y=bh+lh/2;lid.add(new THREE.Mesh(new THREE.BoxGeometry(w+.14,lh,w+.14),boxMat));lid.add(new THREE.Mesh(new THREE.BoxGeometry(w*.17,lh+.03,w+.17),ribbonMat));lid.add(new THREE.Mesh(new THREE.BoxGeometry(w+.17,lh+.03,w*.17),ribbonMat));
  var bow=new THREE.Mesh(new THREE.TorusGeometry(.24,.07,8,16),ribbonMat);bow.position.y=lh/2+.12;lid.add(bow);gift.add(lid);
  var rev=createKeepsake(i);rev.position.y=bh*.55;rev.scale.setScalar(.001);gift.add(rev);
  var cGlow=glow(0xffb65f,2.8,.85,0,bh*.65,0,0);cGlow.visible=false;gift.add(cGlow);
  var beam=new THREE.Mesh(new THREE.CylinderGeometry(.14,.35,14,12,1,true),new THREE.MeshBasicMaterial({map:gt,color:0xffd58a,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
  beam.position.y=bh+7;beam.visible=false;gift.add(beam);
  var pk={t:"gift",i:i};gift.traverse(function(o){o.userData.pick=pk});
  gift.position.set(Math.cos(ga)*gr,gh(Math.cos(ga)*gr,Math.sin(ga)*gr),Math.sin(ga)*gr);gift.rotation.y=rnd()*PI;giftsGroup.add(gift);
  gifts.push({group:gift,lid:lid,r1:r1,r2:r2,reveal:rev,coreGlow:cGlow,beam:beam,bh:bh,baseLidY:lid.position.y,baseRevealY:rev.position.y,open:false,t:0,popped:false,noted:false,lv:new THREE.Vector3(),note:CFG.notes[i]});
}

roseGroup=new THREE.Group();
var rx=12.5,rz=11.5;X.rose.set(rx,gh(rx,rz),rz);roseGroup.position.copy(X.rose);
roseGroup.add(new THREE.Mesh(new THREE.CylinderGeometry(.05,.07,1.4,8),std(0x2d6a3e,.8)).translateY(.7));
var roseHead=new THREE.Mesh(makeHeart(std(0xff3b6b,.25,.2,0x55081e)),std(0xff3b6b,.25,.2,0x55081e));
roseHead.position.y=1.55;roseHead.scale.setScalar(.42);roseGroup.add(roseHead);roseGroup.add(glow(0xff6b8b,2.8,.7,0,1.55,0,1));
roseGroup.traverse(function(o){o.userData.pick={t:"rose",i:0}});scene.add(roseGroup);

snowmanGroup=new THREE.Group();
var sx=-13.5,sz=10.5;X.snow.set(sx,gh(sx,sz),sz);snowmanGroup.position.copy(X.snow);
var sMat=std(0xf3f7ff,.92);
var b1=new THREE.Mesh(new THREE.SphereGeometry(1.05,16,12),sMat);b1.position.y=.95;snowmanGroup.add(b1);
var b2=new THREE.Mesh(new THREE.SphereGeometry(.75,16,12),sMat);b2.position.y=2.35;snowmanGroup.add(b2);
var b3=new THREE.Mesh(new THREE.SphereGeometry(.5,14,12),sMat);b3.position.y=3.35;snowmanGroup.add(b3);
var hat=new THREE.Mesh(new THREE.CylinderGeometry(.35,.4,.65,12),std(0x22222c,.7));hat.position.y=3.92;snowmanGroup.add(hat);
var brim=new THREE.Mesh(new THREE.CylinderGeometry(.68,.68,.08,14),std(0x22222c,.7));brim.position.y=3.64;snowmanGroup.add(brim);
var nose=new THREE.Mesh(new THREE.ConeGeometry(.09,.45,8),std(0xff7b29,.7));nose.rotation.x=PI/2;nose.position.set(0,3.32,.52);snowmanGroup.add(nose);
snowmanGroup.traverse(function(o){o.userData.pick={t:"snow",i:0}});scene.add(snowmanGroup);

var woodMat=std(0x4a2c1c,.92,0,0x0c0604),snowMat=std(0xeef3fc,.9,0,0x141b2a),winMat=new THREE.MeshBasicMaterial({color:0xffc062}),doorMat=std(0x2a1510,.9),winGeo=new THREE.PlaneGeometry(.9,1),poolGeo2=new THREE.CircleGeometry(4.5,24).rotateX(-PI/2),poolMat2=new THREE.MeshBasicMaterial({map:gt,color:0xff9a3a,transparent:true,opacity:.38,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
function makeCabin(ang,rad,w,d,h,idx){
  var g=new THREE.Group(),x=Math.cos(ang)*rad,z=Math.sin(ang)*rad;cabinPos.push([x,z]);
  var body=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),woodMat);body.position.y=h/2;g.add(body);
  var rh=w*.5+.8,rSh=new THREE.Shape();rSh.moveTo(-w/2-.5,0);rSh.lineTo(0,rh);rSh.lineTo(w/2+.5,0);rSh.lineTo(-w/2-.5,0);
  var rGeo=new THREE.ExtrudeGeometry(rSh,{depth:d+.9,bevelEnabled:false});rGeo.translate(0,0,-(d+.9)/2);
  var roof=new THREE.Mesh(rGeo,snowMat);roof.position.y=h;g.add(roof);
  var ch=new THREE.Mesh(new THREE.BoxGeometry(.9,2.4,.9),woodMat);ch.position.set(w*.28,h+rh*.55,-d*.15);g.add(ch);
  var cs=new THREE.Mesh(new THREE.BoxGeometry(1.1,.3,1.1),snowMat);cs.position.set(w*.28,h+rh*.55+1.3,-d*.15);g.add(cs);
  [-.27,.27].forEach(function(k){var wn=new THREE.Mesh(winGeo,winMat);wn.position.set(w*k,h*.58,d/2+.02);g.add(wn);var wg=glow(0xffa84a,3.4,.6,w*k,h*.58,d/2+.3,1);g.add(wg);winGlows.push(wg)});
  var door=new THREE.Mesh(new THREE.PlaneGeometry(.9,1.7),doorMat);door.position.set(0,.85,d/2+.02);g.add(door);
  var sp=new THREE.Mesh(poolGeo2,poolMat2);sp.position.set(0,.25,d/2+3.2);g.add(sp);
  g.add(glow(0xffb85a,3.2,.7,0,2.6,d/2+.6,1));
  g.position.set(x,gh(x,z),z);g.rotation.y=Math.atan2(-x,-z);g.userData={kind:"cabin",index:idx,opened:false};
  var pk={t:"cabin",i:idx};g.traverse(function(o){o.userData.pick=pk});
  scene.add(g);cabinGroups.push(g);
}
for(var i=0;i<8;i++)makeCabin(i/8*TAU+.35+rnd()*.2,33+rnd()*12,5.6+rnd()*2.4,5+rnd()*2,3.6+rnd()*.9,i);
var metalMat=std(0x1a1a24,.65,.55),glassMat=new THREE.MeshStandardMaterial({color:0xffd58a,emissive:0xffa52f,emissiveIntensity:1.1,transparent:true,opacity:.9});
for(var i=0;i<10;i++){
  var la=i/10*TAU+.15,lx=Math.cos(la)*17.5,lz=Math.sin(la)*17.5,ln=new THREE.Group();
  var pole=new THREE.Mesh(new THREE.CylinderGeometry(.1,.14,3.2,8),metalMat);pole.position.y=1.6;ln.add(pole);
  var head=new THREE.Mesh(new THREE.SphereGeometry(.28,10,8),glassMat);head.position.y=3.3;ln.add(head);
  var lCap=new THREE.Mesh(new THREE.ConeGeometry(.42,.3,8),metalMat);lCap.position.y=3.62;ln.add(lCap);
  var lg=glow(0xffb85a,4,.8,0,3.3,0,1);ln.add(lg);
  ln.position.set(lx,gh(lx,lz),lz);ln.userData={kind:"lantern",index:i,glow:lg,used:false};
  var pk={t:"lantern",i:i};ln.traverse(function(o){o.userData.pick=pk});
  scene.add(ln);lanternGroups.push(ln);
}
var forestPos=[],j;
for(var i=0;i<700&&forestPos.length<(mob?115:175);i++){var fa=rnd()*TAU,fr=24+Math.pow(rnd(),.8)*90,fx=Math.cos(fa)*fr,fz=Math.sin(fa)*fr,ok=true;for(j=0;j<cabinPos.length;j++)if(Math.hypot(fx-cabinPos[j][0],fz-cabinPos[j][1])<9){ok=false;break}if(ok)forestPos.push([fx,fz,1.8+rnd()*3.2])}
var fGeo=new THREE.ConeGeometry(1,1,8),fCols=[0x133d2f,0x18483a,0xcfdcf0];
for(j=0;j<3;j++){
  var fm=new THREE.InstancedMesh(fGeo,std(fCols[j],.92,0,j===2?0x10151f:0x030c08),forestPos.length);
  for(var i=0;i<forestPos.length;i++){var f=forestPos[i],sc=f[2];dummy.position.set(f[0],gh(f[0],f[1])+sc*(.7+.8*j),f[1]);dummy.scale.set(sc*(1.25-.3*j),sc*1.35,sc*(1.25-.3*j));dummy.rotation.set(0,i,0);dummy.updateMatrix();fm.setMatrixAt(i,dummy.matrix);fm.setColorAt(i,new THREE.Color(fCols[j]).multiplyScalar(.85+rnd()*.3))}
  fm.instanceMatrix.needsUpdate=true;fm.instanceColor.needsUpdate=true;scene.add(fm);
}
dummy.scale.set(1,1,1);dummy.rotation.set(0,0,0);
NS=mob?650:1100;snowPos=new Float32Array(NS*3);snowSpd=new Float32Array(NS);snowPh=new Float32Array(NS);
for(var i=0;i<NS;i++){snowPos[i*3]=(rnd()-.5)*120;snowPos[i*3+1]=rnd()*48;snowPos[i*3+2]=(rnd()-.5)*120;snowSpd[i]=1+rnd()*2.2;snowPh[i]=rnd()*TAU}
snowGeo=new THREE.BufferGeometry();snowGeo.setAttribute("position",new THREE.BufferAttribute(snowPos,3));
scene.add(new THREE.Points(snowGeo,new THREE.PointsMaterial({map:gt,size:mob?.85:1.05,transparent:true,opacity:.85,depthWrite:false})));
NE=mob?75:120;embPos=new Float32Array(NE*3);embSpd=new Float32Array(NE);
resetEmber=function(k){var a=rnd()*TAU,r=2+rnd()*16;embPos[k*3]=Math.cos(a)*r;embPos[k*3+1]=rnd()*3;embPos[k*3+2]=Math.sin(a)*r;embSpd[k]=.6+rnd()*1.2};
for(var i=0;i<NE;i++){resetEmber(i);embPos[i*3+1]=rnd()*30}
embGeo=new THREE.BufferGeometry();embGeo.setAttribute("position",new THREE.BufferAttribute(embPos,3));
scene.add(new THREE.Points(embGeo,new THREE.PointsMaterial({map:gt,color:0xffa24a,size:.55,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false})));

var MP=mob?700:1200,mpPos=new Float32Array(MP*3),mpVel=new Float32Array(MP*3),mpCol=new Float32Array(MP*3),mpLife=new Float32Array(MP),mpMax=new Float32Array(MP),mpSize=new Float32Array(MP),mpDrag=new Float32Array(MP),mpCur=0;
for(var i=0;i<MP;i++)mpLife[i]=99;
var mpGeo=new THREE.BufferGeometry();
mpGeo.setAttribute("position",new THREE.BufferAttribute(mpPos,3));
mpGeo.setAttribute("color",new THREE.BufferAttribute(mpCol,3));
scene.add(new THREE.Points(mpGeo,new THREE.PointsMaterial({map:gt,vertexColors:true,size:mob?1.4:1.7,transparent:true,opacity:.92,blending:THREE.AdditiveBlending,depthWrite:false})));
X.emit=function(x,y,z,vx,vy,vz,r,g,b,life,sz,drag){
  var k=mpCur;mpCur=(mpCur+1)%MP;
  mpPos[k*3]=x;mpPos[k*3+1]=y;mpPos[k*3+2]=z;
  mpVel[k*3]=vx;mpVel[k*3+1]=vy;mpVel[k*3+2]=vz;
  mpCol[k*3]=r;mpCol[k*3+1]=g;mpCol[k*3+2]=b;
  mpLife[k]=0;mpMax[k]=life||1.5;mpSize[k]=sz||2;mpDrag[k]=drag||2;
};
var sleigh=new THREE.Group();sleigh.visible=false;
var sled=new THREE.Mesh(new THREE.BoxGeometry(2.6,1.1,1.4),std(0x9e1b32,.35,.4));sled.position.y=.6;sleigh.add(sled);
sleigh.add(glow(0xffd27d,5,.85,0,1.2,0,0));scene.add(sleigh);
var slActive=false,slT=0,slYaw=0;
X.launchSleigh=function(y){slActive=true;slT=0;slYaw=y;sleigh.visible=true;X.onSleigh()};
X.step=function(dt,t){
  var q,any=false;
  for(q=0;q<MP;q++){
    if(mpLife[q]<mpMax[q]){
      any=true;mpLife[q]+=dt;
      var d=Math.exp(-mpDrag[q]*dt);
      mpVel[q*3]*=d;mpVel[q*3+1]=mpVel[q*3+1]*d-3.2*dt;mpVel[q*3+2]*=d;
      mpPos[q*3]+=mpVel[q*3]*dt;mpPos[q*3+1]+=mpVel[q*3+1]*dt;mpPos[q*3+2]+=mpVel[q*3+2]*dt;
      if(mpLife[q]>=mpMax[q])mpPos[q*3+1]=-999;
    }
  }
  if(any)mpGeo.attributes.position.needsUpdate=true;
  if(slActive){
    slT+=dt;var u=(slT/6)*2-1,ang=slYaw+u*1.1,rad=44,sx2=Math.sin(ang)*rad,sz2=Math.cos(ang)*rad,sy2=22+Math.cos(u*PI*.5)*6;
    sleigh.position.set(sx2,sy2,sz2);sleigh.rotation.y=ang+PI/2;sleigh.rotation.z=Math.sin(t*4)*.06;
    X.emit(sx2+(rnd()-.5),sy2+(rnd()-.5),sz2+(rnd()-.5),(rnd()-.5)*1.5,-1.5-rnd()*2,(rnd()-.5)*1.5,1,.85,.45,.9,2.2,2);
    if(slT>=6){slActive=false;sleigh.visible=false}
  }
};
})();
  
