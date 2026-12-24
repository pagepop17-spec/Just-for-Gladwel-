var CFG={
  title:"Merry Christmas, Gladwel ♥",
  hint:"Drag to explore · pinch to zoom · tap gifts, cabins, the rose and lights",
  wish:"Having you as my girlfriend is the best Christmas gift ever, Gladwel ♥",
  notes:[
    {heading:"Note #1: Official & Over The Moon",text:"I still smile thinking that you're officially my girlfriend now. Out of every snowy cabin and glowing light in this village, my favorite thing in the whole world is still just you.",sign:"— From your favorite idiot ♥"},
    {heading:"Note #2: Reasons I Love You",text:"I love how you laugh, how you make ordinary days feel warm, and yes—even when you call me an idiot because I still love every single second with you.",sign:"— Forever your favorite idiot"},
    {heading:"Note #3: Our Cozy Winter Wish",text:"May this Christmas bring you peace, loud laughs, warm cocoa, and all the happiness you give me every day. Here's to many more winters together, Gladwel.",sign:"— Yours always, your favorite idiot"},
    {heading:"Note #4: Secret Bonus Hug",text:"Consider this your official virtual hug coupon, redeemable immediately for extra cuddles, zero arguments, and one very devoted boyfriend.",sign:"— Sent with love by your favorite idiot"},
    {heading:"A Little Reminder",text:"Even on ordinary days, I hope you remember that someone is rooting for you, smiling because of you, and wishing you nothing but beautiful things.",sign:"— With all my love ♥"},
    {heading:"A Wish For You",text:"I hope life is gentle with you. I hope you find reasons to laugh, courage when things get difficult, and little moments that remind you how special you are.",sign:"— Your favorite idiot"},
    {heading:"Our Little World",text:"If I could keep one little corner of this Christmas village forever, it would be the one where we get to laugh, make memories and simply be ourselves.",sign:"— Always cheering for you"},
    {heading:"The Last Little Surprise",text:"You made it to the final gift! I hope this tiny world brought you a smile. Merry Christmas, Gladwel. You deserve a beautiful one. ♥",sign:"— Your favorite idiot, always"}
  ],
  rose:{heading:"The Forever Rose",text:"Roses wilt, but this one never will. It is here to remind you that what I feel for you stays in full bloom, through every season.",sign:"— Always yours ♥"},
  snowman:{heading:"Frosty Says Hi",text:"Frosty has stood out here all night to tell you one thing: you are loved, you are brilliant, and he is very jealous of your smile.",sign:"— Frosty (and me) ♥"}
};
var $=function(s){return document.querySelector(s)};
$("#ttl").textContent=CFG.title;$("#hint").textContent=CFG.hint;
var canvas=$("#gl"),R,scene,cam,pl,pl2,tree,star,sglow,U,giftsGroup,gifts=[],winGlows=[],cabinGroups=[],cabinPos=[],lanternGroups=[],mob,Q,gh,roseGroup,snowmanGroup,X={},PI=Math.PI,TAU=PI*2,rnd=Math.random;
(function(){
if(typeof THREE==="undefined"){$("#err").textContent="The 3D engine could not load. Check your connection and refresh.";return}
var low=(navigator.hardwareConcurrency||6)<=4||(navigator.deviceMemory||6)<=3;
mob=Math.min(innerWidth,innerHeight)<700;
Q={low:low,pr:Math.min(devicePixelRatio||1,low?1.25:2)};
try{R=new THREE.WebGLRenderer({canvas:canvas,antialias:!low,powerPreference:"high-performance"})}catch(e){$("#err").textContent="This device could not start 3D graphics.";return}
var i,j,k;
R.setPixelRatio(Q.pr);R.setClearColor(0x171329,1);R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.12;
scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x29243d,.0125);
cam=new THREE.PerspectiveCamera(55,1,.1,420);
scene.add(new THREE.HemisphereLight(0x8395c8,0x202033,1.05));
var moonLight=new THREE.DirectionalLight(0xa6b9ec,.75);moonLight.position.set(-60,90,-80);scene.add(moonLight);
pl=new THREE.PointLight(0xffb060,2.4,75,2);pl.position.set(0,11,0);scene.add(pl);
pl2=new THREE.PointLight(0xff9a4a,1.5,38,2);pl2.position.set(0,3,0);scene.add(pl2);
U={uT:{value:0},uPR:{value:R.getPixelRatio()},uB:{value:0}};
function sm(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)}
gh=function(x,z){return(Math.sin(x*.05)*Math.cos(z*.04)*2.2+Math.sin(x*.13+z*.09)*.6)*sm(20,50,Math.hypot(x,z))};
function makeTex(hard){var c=document.createElement("canvas");c.width=c.height=64;var g=c.getContext("2d"),q=g.createRadialGradient(32,32,0,32,32,32);if(hard){q.addColorStop(0,"#fff");q.addColorStop(.8,"#fff");q.addColorStop(1,"rgba(255,255,255,0)")}else{q.addColorStop(0,"rgba(255,255,255,1)");q.addColorStop(.25,"rgba(255,255,255,.5)");q.addColorStop(1,"rgba(255,255,255,0)")}g.fillStyle=q;g.fillRect(0,0,64,64);var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
var gt=makeTex(false),mt=makeTex(true);
function glow(col,sc,op,x,y,z,fog){var s=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,color:col,opacity:op,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:!!fog}));s.scale.set(sc,sc,1);s.position.set(x,y,z);return s}
function std(c,r,m,e){return new THREE.MeshStandardMaterial({color:c,roughness:r===undefined?.8:r,metalness:m||0,emissive:e||0})}
function tag(o,t,n){o.traverse(function(c){c.userData.pick={t:t,i:n}})}
var VS="uniform float uT,uPR,uB;attribute float aS,aP;attribute vec3 aC;varying vec3 vC;varying float vA;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;vA=.6+.4*sin(uT*2.2+aP*6.283);vC=aC*(1.+uB*.8);gl_PointSize=aS*(1.+uB*.5)*uPR*(250./-mv.z);}";
var FS="varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,d);a*=a;gl_FragColor=vec4(vC,a*vA);}";
function tw(P,S,C){var n=P.length/3,ph=new Float32Array(n);for(var q=0;q<n;q++)ph[q]=rnd();var g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(P,3));g.setAttribute("aS",new THREE.BufferAttribute(S,1));g.setAttribute("aP",new THREE.BufferAttribute(ph,1));g.setAttribute("aC",new THREE.BufferAttribute(C,3));return new THREE.Points(g,new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:VS,fragmentShader:FS}))}
var dummy=new THREE.Object3D();

/* ---------- sky, stars, moon, aurora ---------- */
var skyGeo=new THREE.SphereGeometry(300,32,18),skyPos=skyGeo.attributes.position,skyColors=[],sBot=new THREE.Color("#292039"),sMid=new THREE.Color("#92563f"),sTop=new THREE.Color("#070c26"),sTmp=new THREE.Color();
for(i=0;i<skyPos.count;i++){var h=skyPos.getY(i)/300;if(h<0)sTmp.copy(sBot);else sTmp.copy(sMid).lerp(sTop,Math.pow(h,.48));skyColors.push(sTmp.r,sTmp.g,sTmp.b)}
skyGeo.setAttribute("color",new THREE.Float32BufferAttribute(skyColors,3));
scene.add(new THREE.Mesh(skyGeo,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,depthWrite:false})));
var starPos=[];for(i=0;i<460;i++){var sa=rnd()*TAU,se=.12+rnd()*1.35;starPos.push(Math.cos(sa)*Math.cos(se)*280,Math.sin(se)*280,Math.sin(sa)*Math.cos(se)*280)}
var starGeo=new THREE.BufferGeometry();starGeo.setAttribute("position",new THREE.Float32BufferAttribute(starPos,3));
scene.add(new THREE.Points(starGeo,new THREE.PointsMaterial({size:1.7,sizeAttenuation:false,color:0xffffff,transparent:true,opacity:.85,fog:false,depthWrite:false})));
var moon=new THREE.Sprite(new THREE.SpriteMaterial({map:mt,color:0xfff2d7,fog:false,depthWrite:false}));moon.scale.set(23,23,1);moon.position.set(-140,130,-170);scene.add(moon);
scene.add(glow(0xbcd0ff,85,.2,-140,130,-170,0));
function aur(th,len,y,c1,c2){var m=new THREE.Mesh(new THREE.CylinderGeometry(210,210,90,mob?40:64,1,true,th,len),new THREE.ShaderMaterial({uniforms:{uT:U.uT,c1:{value:new THREE.Color(c1)},c2:{value:new THREE.Color(c2)}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,fog:false,
vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
fragmentShader:"uniform float uT;uniform vec3 c1,c2;varying vec2 vU;void main(){float n=sin(vU.x*38.+uT*.5)*.5+sin(vU.x*19.-uT*.35)*.5+sin(vU.x*71.+uT*.8)*.25;float v=smoothstep(0.,.22,vU.y)*pow(1.-vU.y,1.6);float a=v*(.45+.4*n)*smoothstep(0.,.06,vU.x)*smoothstep(1.,.94,vU.x);gl_FragColor=vec4(mix(c1,c2,vU.y),clamp(a,0.,1.)*.55);}"}));m.position.y=y;scene.add(m)}
aur(.4,1.9,62,"#35f2a0","#5a7bff");aur(3.9,1.7,70,"#a35bff","#ff7bc0");

/* ---------- ground, warm pool, glitter ---------- */
var groundGeo=new THREE.PlaneGeometry(420,420,84,84);groundGeo.rotateX(-PI/2);var groundPos=groundGeo.attributes.position;
for(i=0;i<groundPos.count;i++)groundPos.setY(i,gh(groundPos.getX(i),groundPos.getZ(i)));
groundGeo.computeVertexNormals();scene.add(new THREE.Mesh(groundGeo,std(0xc9d5ee,.98,0)));
var poolM=new THREE.Mesh(new THREE.CircleGeometry(27,48).rotateX(-PI/2),new THREE.MeshBasicMaterial({map:gt,color:0xff8a3a,transparent:true,opacity:.48,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));poolM.position.y=.22;scene.add(poolM);
var NG=Q.low?260:700,gP=new Float32Array(NG*3),gS=new Float32Array(NG),gC=new Float32Array(NG*3);
for(i=0;i<NG;i++){var ga0=rnd()*TAU,gr0=3+Math.sqrt(rnd())*70,gx=Math.cos(ga0)*gr0,gz=Math.sin(ga0)*gr0;gP[i*3]=gx;gP[i*3+1]=gh(gx,gz)+.08;gP[i*3+2]=gz;gS[i]=.25+rnd()*.35;gC[i*3]=.85;gC[i*3+1]=.92;gC[i*3+2]=1}
var glit=tw(gP,gS,gC);glit.frustumCulled=false;scene.add(glit);

/* ---------- realistic tree ---------- */
tree=new THREE.Group();scene.add(tree);
function needleTex(snow){var c=document.createElement("canvas");c.width=512;c.height=256;var g=c.getContext("2d"),q;g.lineCap="round";
if(!snow){g.strokeStyle="#3b3a22";g.lineWidth=6;g.beginPath();g.moveTo(4,128);g.lineTo(508,128);g.stroke();
for(q=0;q<520;q++){var t=rnd(),x=16+t*480,sd=rnd()<.5?-1:1,len=(1-t*.45)*(50+rnd()*64),y2=128+sd*len*(.55+rnd()*.45),x2=x+len*(.3+rnd()*.3);g.strokeStyle="hsl("+(118+rnd()*42)+","+(34+rnd()*26)+"%,"+(11+rnd()*(q%6?24:34))+"%)";g.lineWidth=3+rnd()*2.6;g.beginPath();g.moveTo(x,128+sd*3);g.lineTo(x2,y2);g.stroke()}}
else{for(q=0;q<44;q++){var r=12+rnd()*22;g.fillStyle="rgba(240,246,255,"+(.85+rnd()*.15)+")";g.beginPath();g.ellipse(28+rnd()*456,128+(rnd()-.5)*70,r*1.5,r*.8,0,0,TAU);g.fill()}}
var tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=Math.min(4,R.capabilities.getMaxAnisotropy());return tx}
var nt=needleTex(false),st=needleTex(true);
var cg=new THREE.PlaneGeometry(1,1,6,3);cg.translate(.5,0,0);cg.rotateX(-PI/2);var cgp=cg.attributes.position;for(i=0;i<cgp.count;i++)cgp.setY(i,-Math.pow(cgp.getX(i),1.8)*.32);cg.computeVertexNormals();
var tmat=new THREE.MeshStandardMaterial({map:nt,alphaTest:.5,side:THREE.DoubleSide,roughness:.9,emissive:0x0b2d16,emissiveIntensity:.8}),smat=new THREE.MeshStandardMaterial({map:st,alphaTest:.5,side:THREE.DoubleSide,roughness:.95,emissive:0x1b2436,emissiveIntensity:.6});
function sway(m){m.onBeforeCompile=function(s){s.uniforms.uT=U.uT;s.vertexShader="uniform float uT;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nfloat w=sin(uT*1.3+instanceMatrix[3].x*.6+instanceMatrix[3].z*.5)*.07*position.x;transformed.y+=w;transformed.z+=w*.4;")}}
sway(tmat);sway(smat);
var MAXC=Q.low?1500:3000,bough=new THREE.InstancedMesh(cg,tmat,MAXC),snowB=new THREE.InstancedMesh(cg,smat,MAXC),bi=0,si=0,q1=new THREE.Quaternion(),q2=new THREE.Quaternion(),xA=new THREE.Vector3(1,0,0),colr=new THREE.Color(),dv=new THREE.Vector3(),fr=[0,.16,.3,.44,.58,.2,.36,.5],NC=Q.low?6:8;
function leafCol(){colr.setRGB(.7+rnd()*.5,.8+rnd()*.4,.65+rnd()*.4)}
for(var lv=0;lv<16;lv++){
  var lt=lv/15,by=2.4+lt*18.3,bl=5.2*(1-lt*.84)+.6,per=Math.round(18-lt*7);
  for(var bb=0;bb<per;bb++){
    var ang=bb/per*TAU+lv*.7+(rnd()-.5)*.3,len=bl*(.85+rnd()*.3);
    for(var c=0;c<NC&&bi<MAXC;c++){
      var yw=ang+((c%4)-1.5)*.15;dv.set(Math.cos(yw),-.2-rnd()*.14,Math.sin(yw)).normalize();
      dummy.position.copy(dv).multiplyScalar(len*fr[c]);dummy.position.y+=by;
      q1.setFromUnitVectors(xA,dv);q2.setFromAxisAngle(dv,(rnd()-.5)*1.1);dummy.quaternion.copy(q2).multiply(q1);
      var Lc=len*(.72-(c%4)*.03);dummy.scale.set(Lc,1,Lc*.78*(.8+rnd()*.4));dummy.updateMatrix();
      bough.setMatrixAt(bi,dummy.matrix);leafCol();bough.setColorAt(bi++,colr);
      if(rnd()<.2+lt*.35&&si<MAXC){dummy.position.y+=.09;dummy.scale.x*=.85;dummy.scale.z*=.8;dummy.updateMatrix();snowB.setMatrixAt(si++,dummy.matrix)}
    }
  }
}
for(var tq=0,NT=Q.low?450:1100;tq<NT&&bi<MAXC;tq++){
  var ty=2.6+Math.pow(rnd(),.9)*18.6,tr=radAt(ty)*(.45+rnd()*.6),ta=rnd()*TAU;
  dv.set(Math.cos(ta),-.25-rnd()*.25,Math.sin(ta)).normalize();dummy.position.set(Math.cos(ta)*tr,ty,Math.sin(ta)*tr);
  q1.setFromUnitVectors(xA,dv);q2.setFromAxisAngle(dv,rnd()*TAU);dummy.quaternion.copy(q2).multiply(q1);
  var Lt=(1.5+rnd()*1.4)*(1.15-ty/26);dummy.scale.set(Lt,1,Lt*.85);dummy.updateMatrix();bough.setMatrixAt(bi,dummy.matrix);leafCol();bough.setColorAt(bi++,colr);
  if(rnd()<.25&&si<MAXC){dummy.position.y+=.09;dummy.updateMatrix();snowB.setMatrixAt(si++,dummy.matrix)}
}
dummy.scale.set(1,1,1);dummy.rotation.set(0,0,0);dummy.quaternion.set(0,0,0,1);
bough.count=bi;snowB.count=si;bough.instanceMatrix.needsUpdate=true;bough.instanceColor.needsUpdate=true;snowB.instanceMatrix.needsUpdate=true;bough.frustumCulled=false;snowB.frustumCulled=false;
tree.add(bough);tree.add(snowB);
var core=new THREE.Mesh(new THREE.ConeGeometry(5.2,20,18,1,true),new THREE.MeshStandardMaterial({color:0x0b2a1a,roughness:.95,emissive:0x04140a,side:THREE.DoubleSide}));core.position.y=12;tree.add(core);
var trunk=new THREE.Mesh(new THREE.CylinderGeometry(.5,.8,4,10),std(0x49301e,1));trunk.position.y=2;tree.add(trunk);
var lead=new THREE.Mesh(new THREE.ConeGeometry(.7,3.4,8),std(0x1d5a36,.9,0,0x06180d));lead.position.y=21.4;tree.add(lead);
var starShape=new THREE.Shape();for(i=0;i<10;i++){var an=-PI/2+i*PI/5,rr=i%2?.55:1.3;starShape[i?"lineTo":"moveTo"](Math.cos(an)*rr,Math.sin(an)*rr)}starShape.closePath();
var sGeo=new THREE.ExtrudeGeometry(starShape,{depth:.4,bevelEnabled:true,bevelThickness:.07,bevelSize:.07,bevelSegments:2});sGeo.translate(0,0,-.2);
star=new THREE.Mesh(sGeo,new THREE.MeshStandardMaterial({color:0xffd77f,emissive:0xb87924,emissiveIntensity:.8,metalness:.65,roughness:.25}));star.position.y=22.9;tree.add(star);
sglow=glow(0xffc266,10,.9,0,22.9,0,0);tree.add(sglow);
function radAt(y){return Math.max(.3,7.5*(1-(y-1.5)/21))}
var NL=mob?360:520,lp=new Float32Array(NL*3),ls=new Float32Array(NL),lc=new Float32Array(NL*3),pal=[[1,.78,.4],[1,.93,.8],[1,.35,.4],[1,.6,.25],[.7,.85,1]];
for(i=0;i<NL;i++){var s=i/NL,ly=2.2+s*19.6,a2=s*TAU*9+(i%2)*PI,rad=radAt(ly)*1.08+.1,pc=pal[Math.floor(rnd()*pal.length)];lp[i*3]=Math.cos(a2)*rad;lp[i*3+1]=ly;lp[i*3+2]=Math.sin(a2)*rad;ls[i]=.8+rnd()*.7;lc[i*3]=pc[0];lc[i*3+1]=pc[1];lc[i*3+2]=pc[2]}
tree.add(tw(lp,ls,lc));
var NO=42,orn=new THREE.InstancedMesh(new THREE.SphereGeometry(.34,12,10),std(0xffffff,.25,.6),NO),oCols=[0xb3203f,0xe8bd63,0x7a1230,0xcfd8ea];
for(i=0;i<NO;i++){var oy=3+rnd()*16.5,oa=rnd()*TAU,orr=radAt(oy)*1.04;dummy.position.set(Math.cos(oa)*orr,oy,Math.sin(oa)*orr);dummy.scale.setScalar(.8+rnd()*.5);dummy.updateMatrix();orn.setMatrixAt(i,dummy.matrix);orn.setColorAt(i,new THREE.Color(oCols[i%4]))}
dummy.scale.set(1,1,1);orn.instanceMatrix.needsUpdate=true;orn.instanceColor.needsUpdate=true;orn.frustumCulled=false;tree.add(orn);
tree.add(glow(0xff9a4a,42,.28,0,11,0,0));tree.add(glow(0xff6a30,82,.14,0,11,0,0));

/* ---------- gifts ---------- */
giftsGroup=new THREE.Group();scene.add(giftsGroup);
var giftColors=[0x8d1736,0x1d5a3a,0xc99a3f,0x243b73,0xa61c46,0x2f6b50,0xcfd8ea,0x713c71],ribbonMat=std(0xf3c96b,.3,.65,0x382000),keepMats=[std(0xff6688,.22,.5,0x501020),std(0x39a66e,.3,.35),std(0xffd16b,.2,.7,0x68400c),std(0xb8dfff,.18,.5),std(0xffc05a,.2,.7)];
function makeHeart(mat){var sh=new THREE.Shape();sh.moveTo(0,.35);sh.bezierCurveTo(-.9,1.1,-1.2,.1,0,-.8);sh.bezierCurveTo(1.2,.1,.9,1.1,0,.35);var g=new THREE.ExtrudeGeometry(sh,{depth:.22,bevelEnabled:true,bevelThickness:.1,bevelSize:.08,bevelSegments:3});g.center();return new THREE.Mesh(g,mat)}
function makeStarKeep(mat){var sh=new THREE.Shape();for(var q=0;q<10;q++){var a=-PI/2+q*PI/5,r=q%2===0?.85:.36;sh[q?"lineTo":"moveTo"](Math.cos(a)*r,Math.sin(a)*r)}sh.closePath();var g=new THREE.ExtrudeGeometry(sh,{depth:.2,bevelEnabled:true,bevelThickness:.06,bevelSize:.06,bevelSegments:2});g.center();return new THREE.Mesh(g,mat)}
function createKeepsake(idx){
  var grp=new THREE.Group(),mat=keepMats[idx%keepMats.length],obj;
  if(idx===0)obj=makeHeart(mat);else if(idx===1)obj=new THREE.Mesh(new THREE.ConeGeometry(.65,1.5,8),mat);else if(idx===2)obj=makeStarKeep(mat);else if(idx===3)obj=new THREE.Mesh(new THREE.IcosahedronGeometry(.72,1),mat);else if(idx===4)obj=new THREE.Mesh(new THREE.TorusGeometry(.55,.17,12,32),mat);
  else if(idx===6){obj=new THREE.Group();var h=new THREE.Mesh(new THREE.BoxGeometry(1.05,.8,.9),mat);h.position.y=.2;obj.add(h);var rf=new THREE.Mesh(new THREE.ConeGeometry(.85,.8,4),ribbonMat);rf.rotation.y=PI/4;rf.position.y=.95;obj.add(rf);var dr=new THREE.Mesh(new THREE.BoxGeometry(.2,.42,.04),std(0x3b2119,.8));dr.position.set(0,.18,.47);obj.add(dr)}
  else obj=new THREE.Mesh(new THREE.SphereGeometry(idx===5?.62:.65,24,18),mat);
  if(idx!==6)obj.position.y=.1;grp.add(obj);
  if(idx===0||idx===4||idx===5){var lp2=new THREE.Mesh(new THREE.TorusGeometry(.18,.045,8,18),ribbonMat);lp2.position.y=.7;grp.add(lp2)}
  return grp;
}
for(i=0;i<8;i++){
  var gA=i/8*TAU+.25,gR=8.8+(i%3)*1.15,gw=1.45+(i%2)*.45,bh=1.15+(i%3)*.25,lh=.24,gift=new THREE.Group(),boxMat=std(giftColors[i],.42,.12,0x100509);
  var bx=new THREE.Mesh(new THREE.BoxGeometry(gw,bh,gw),boxMat);bx.position.y=bh/2;gift.add(bx);
  var r1=new THREE.Mesh(new THREE.BoxGeometry(gw*.16,bh+.03,gw+.04),ribbonMat);r1.position.y=bh/2;gift.add(r1);
  var r2=new THREE.Mesh(new THREE.BoxGeometry(gw+.04,bh+.03,gw*.16),ribbonMat);r2.position.y=bh/2;gift.add(r2);
  var lid=new THREE.Group();lid.position.y=bh+lh/2;lid.add(new THREE.Mesh(new THREE.BoxGeometry(gw+.14,lh,gw+.14),boxMat));lid.add(new THREE.Mesh(new THREE.BoxGeometry(gw*.17,lh+.03,gw+.17),ribbonMat));lid.add(new THREE.Mesh(new THREE.BoxGeometry(gw+.17,lh+.03,gw*.17),ribbonMat));
  var bow=new THREE.Group();[-1,1].forEach(function(sd){var lp3=new THREE.Mesh(new THREE.TorusGeometry(.2,.06,8,14),ribbonMat);lp3.position.set(sd*.2,.16,0);lp3.rotation.y=sd*.5;bow.add(lp3)});lid.add(bow);gift.add(lid);
  var rev=createKeepsake(i);rev.position.y=bh*.55;rev.scale.setScalar(.001);gift.add(rev);
  var cGlow=glow(0xffb65f,2.8,.85,0,bh*.65,0,0);cGlow.visible=false;gift.add(cGlow);
  var beam=glow(0xffd98a,1,0,0,bh+3,0,0);beam.scale.set(2.6,10,1);beam.visible=false;gift.add(beam);
  tag(gift,"gift",i);gift.position.set(Math.cos(gA)*gR,gh(Math.cos(gA)*gR,Math.sin(gA)*gR),Math.sin(gA)*gR);gift.rotation.y=rnd()*PI;giftsGroup.add(gift);
  gifts.push({group:gift,lid:lid,r1:r1,r2:r2,reveal:rev,coreGlow:cGlow,beam:beam,bh:bh,baseLidY:lid.position.y,baseRevealY:rev.position.y,open:false,t:0,popped:false,noted:false,note:CFG.notes[i]});
}

/* ---------- cabins (with chimney smoke) ---------- */
var woodMat=std(0x4a2c1c,.92,0,0x0c0604),snowMat=std(0xeef3fc,.9,0,0x141b2a),winMat=new THREE.MeshBasicMaterial({color:0xffc062}),doorMat=std(0x2a1510,.9),winGeo=new THREE.PlaneGeometry(.9,1),poolGeo2=new THREE.CircleGeometry(4.5,24).rotateX(-PI/2),poolMat2=new THREE.MeshBasicMaterial({map:gt,color:0xff9a3a,transparent:true,opacity:.38,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),chim=[];
function makeCabin(ang,rad,w,d,h,idx){
  var g=new THREE.Group(),x=Math.cos(ang)*rad,z=Math.sin(ang)*rad;cabinPos.push([x,z]);
  var body=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),woodMat);body.position.y=h/2;g.add(body);
  var rh=w*.5+.8,rSh=new THREE.Shape();rSh.moveTo(-w/2-.5,0);rSh.lineTo(0,rh);rSh.lineTo(w/2+.5,0);rSh.lineTo(-w/2-.5,0);
  var rGeo=new THREE.ExtrudeGeometry(rSh,{depth:d+.9,bevelEnabled:true,bevelThickness:.14,bevelSize:.14,bevelSegments:2});rGeo.translate(0,0,-(d+.9)/2);
  var roof=new THREE.Mesh(rGeo,snowMat);roof.position.y=h;g.add(roof);
  var ch=new THREE.Mesh(new THREE.BoxGeometry(.9,2.4,.9),woodMat);ch.position.set(w*.28,h+rh*.55,-d*.15);g.add(ch);
  var cs=new THREE.Mesh(new THREE.BoxGeometry(1.1,.3,1.1),snowMat);cs.position.set(w*.28,h+rh*.55+1.3,-d*.15);g.add(cs);
  [-.27,.27].forEach(function(kk){var wn=new THREE.Mesh(winGeo,winMat);wn.position.set(w*kk,h*.58,d/2+.02);g.add(wn);var wg=glow(0xffa84a,3.4,.6,w*kk,h*.58,d/2+.3,1);g.add(wg);winGlows.push(wg)});
  var door=new THREE.Mesh(new THREE.PlaneGeometry(.9,1.7),doorMat);door.position.set(0,.85,d/2+.02);g.add(door);
  var sp=new THREE.Mesh(poolGeo2,poolMat2);sp.position.set(0,.25,d/2+3.2);g.add(sp);
  g.add(glow(0xffb85a,3.2,.7,0,2.6,d/2+.6,1));
  g.position.set(x,gh(x,z),z);g.rotation.y=Math.atan2(-x,-z);g.userData={d:d,kind:"cabin",index:idx,opened:false};tag(g,"cabin",idx);
  g.updateMatrixWorld(true);var cv=new THREE.Vector3(w*.28,h+rh*.55+1.4,-d*.15);g.localToWorld(cv);chim.push(cv);
  scene.add(g);cabinGroups.push(g);
}
for(i=0;i<8;i++)makeCabin(i/8*TAU+.35+rnd()*.2,33+rnd()*12,5.6+rnd()*2.4,5+rnd()*2,3.6+rnd()*.9,i);
var SMN=chim.length*10,smP=new Float32Array(SMN*3),smA=new Float32Array(SMN);
for(i=0;i<SMN;i++)smA[i]=rnd();
var smGeo=new THREE.BufferGeometry();smGeo.setAttribute("position",new THREE.BufferAttribute(smP,3).setUsage(THREE.DynamicDrawUsage));smGeo.setAttribute("aA",new THREE.BufferAttribute(smA,1).setUsage(THREE.DynamicDrawUsage));
var smPts=new THREE.Points(smGeo,new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,vertexShader:"uniform float uPR;attribute float aA;varying float vA;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;vA=(1.-aA)*smoothstep(0.,.12,aA)*.42;gl_PointSize=(1.6+aA*5.)*uPR*(220./-mv.z);}",fragmentShader:"varying float vA;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.78,.8,.88,vA*smoothstep(.5,0.,d));}"}));smPts.frustumCulled=false;scene.add(smPts);

/* ---------- lanterns + fairy-light strings ---------- */
var metalMat=std(0x1a1a24,.65,.55),glassMat=new THREE.MeshStandardMaterial({color:0xffd58a,emissive:0xffa52f,emissiveIntensity:1.1,transparent:true,opacity:.9}),lanternTops=[];
for(i=0;i<10;i++){
  var la=i/10*TAU+.15,lx=Math.cos(la)*17.5,lz=Math.sin(la)*17.5,ln=new THREE.Group(),ly0=gh(lx,lz);
  var pole=new THREE.Mesh(new THREE.CylinderGeometry(.1,.14,3.2,8),metalMat);pole.position.y=1.6;ln.add(pole);
  var head=new THREE.Mesh(new THREE.SphereGeometry(.28,10,8),glassMat);head.position.y=3.3;ln.add(head);
  var lCap=new THREE.Mesh(new THREE.ConeGeometry(.42,.3,8),metalMat);lCap.position.y=3.62;ln.add(lCap);
  var lg=glow(0xffb85a,4,.8,0,3.3,0,1);ln.add(lg);
  ln.position.set(lx,ly0,lz);ln.userData={kind:"lantern",index:i,glow:lg,used:false};tag(ln,"lantern",i);
  scene.add(ln);lanternGroups.push(ln);lanternTops.push([lx,ly0+3.3,lz]);
}
var FL=[],fc=[[1,.78,.4],[1,.93,.8],[1,.5,.6],[.7,.85,1]];
for(i=0;i<10;i++){var pa=lanternTops[i],pb=lanternTops[(i+1)%10];for(j=0;j<16;j++){var u=(j+.5)/16;FL.push({x:pa[0]+(pb[0]-pa[0])*u,y:pa[1]+(pb[1]-pa[1])*u-Math.sin(u*PI)*.9,z:pa[2]+(pb[2]-pa[2])*u,c:fc[j%4]})}}
var fP=new Float32Array(FL.length*3),fS=new Float32Array(FL.length),fCc=new Float32Array(FL.length*3);
FL.forEach(function(f,q){fP[q*3]=f.x;fP[q*3+1]=f.y;fP[q*3+2]=f.z;fS[q]=.7;fCc[q*3]=f.c[0];fCc[q*3+1]=f.c[1];fCc[q*3+2]=f.c[2]});
var fairy=tw(fP,fS,fCc);fairy.frustumCulled=false;scene.add(fairy);

/* ---------- frozen pond + snowman ---------- */
var PO={x:-14.7,z:20.2},SM={x:-22,z:13};
var pond=new THREE.Mesh(new THREE.CircleGeometry(5.8,40).rotateX(-PI/2),new THREE.MeshStandardMaterial({color:0xa6cdf0,roughness:.1,metalness:.25,emissive:0x16365c,emissiveIntensity:.9}));
pond.position.set(PO.x,gh(PO.x,PO.z)+.07,PO.z);scene.add(pond);
var pr=new THREE.Mesh(new THREE.TorusGeometry(5.9,.38,6,40).rotateX(PI/2),snowMat);pr.position.set(PO.x,gh(PO.x,PO.z)+.12,PO.z);scene.add(pr);
var iP=new Float32Array(60*3),iS=new Float32Array(60),iC=new Float32Array(60*3);
for(i=0;i<60;i++){var ia=rnd()*TAU,ir=Math.sqrt(rnd())*5.3;iP[i*3]=PO.x+Math.cos(ia)*ir;iP[i*3+1]=gh(PO.x,PO.z)+.2;iP[i*3+2]=PO.z+Math.sin(ia)*ir;iS[i]=.4+rnd()*.4;iC[i*3]=.8;iC[i*3+1]=.95;iC[i*3+2]=1}
var iceT=tw(iP,iS,iC);iceT.frustumCulled=false;scene.add(iceT);
snowmanGroup=new THREE.Group();var swm=std(0xf4f8ff,.8,0,0x10151f);
[[1.3,1.3],[.95,3.0],[.68,4.3]].forEach(function(p){var b=new THREE.Mesh(new THREE.SphereGeometry(p[0],18,14),swm);b.position.y=p[1];snowmanGroup.add(b)});
var nose=new THREE.Mesh(new THREE.ConeGeometry(.12,.7,8),std(0xe8741a,.6));nose.rotation.x=PI/2;nose.position.set(0,4.3,.75);snowmanGroup.add(nose);
[-.22,.22].forEach(function(e){var ey=new THREE.Mesh(new THREE.SphereGeometry(.07,6,6),std(0x111111));ey.position.set(e,4.5,.62);snowmanGroup.add(ey)});
var scarf=new THREE.Mesh(new THREE.TorusGeometry(.7,.17,8,20),std(0xb3203f,.8));scarf.rotation.x=PI/2;scarf.position.y=3.65;snowmanGroup.add(scarf);
var hat=new THREE.Mesh(new THREE.CylinderGeometry(.42,.45,.8,12),std(0x14141c,.6));hat.position.y=5.2;snowmanGroup.add(hat);
var brim=new THREE.Mesh(new THREE.CylinderGeometry(.75,.75,.08,14),std(0x14141c,.6));brim.position.y=4.8;snowmanGroup.add(brim);
snowmanGroup.position.set(SM.x,gh(SM.x,SM.z),SM.z);snowmanGroup.rotation.y=Math.atan2(-SM.x,-SM.z);tag(snowmanGroup,"snow",0);scene.add(snowmanGroup);

/* ---------- forever rose under glass + falling petals ---------- */
var petalSh=new THREE.Shape();petalSh.moveTo(0,0);petalSh.bezierCurveTo(.32,.1,.32,.5,0,.6);petalSh.bezierCurveTo(-.32,.5,-.32,.1,0,0);
var petalG=new THREE.ShapeGeometry(petalSh,6);
roseGroup=new THREE.Group();var RA=3.9,RX=Math.cos(RA)*13.5,RZ=Math.sin(RA)*13.5;
var ped=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.7,.5,18),std(0x6d6a78,.8));ped.position.y=.25;roseGroup.add(ped);
var stem=new THREE.Mesh(new THREE.CylinderGeometry(.05,.07,1.4,8),std(0x2f7a3e,.8));stem.position.y=1.2;roseGroup.add(stem);
var roseM=new THREE.MeshStandardMaterial({color:0xd3163a,emissive:0x4a0210,emissiveIntensity:.8,roughness:.5,side:THREE.DoubleSide});
for(var L=0;L<3;L++){var pn=5+L;for(j=0;j<pn;j++){var pt=new THREE.Mesh(petalG,roseM);pt.rotation.order="YXZ";pt.rotation.set(.15+L*.38,j/pn*TAU+L*.6,0);pt.position.set(0,1.85-L*.07,0);pt.scale.setScalar(.6+L*.28);roseGroup.add(pt)}}
var rlf=std(0x2f7a3e,.8);[-1,1].forEach(function(sd){var lf=new THREE.Mesh(petalG,new THREE.MeshStandardMaterial({color:0x2f7a3e,roughness:.8,side:THREE.DoubleSide}));lf.rotation.order="YXZ";lf.rotation.set(1.1,sd*1.2,0);lf.position.set(0,1.0,0);lf.scale.setScalar(.6);roseGroup.add(lf)});
var dome=new THREE.Mesh(new THREE.SphereGeometry(1.9,28,16,0,TAU,0,PI/2),new THREE.MeshStandardMaterial({color:0xcfe6ff,transparent:true,opacity:.16,roughness:.05,metalness:.1,side:THREE.DoubleSide,depthWrite:false}));dome.scale.y=1.4;dome.position.y=.5;roseGroup.add(dome);
roseGroup.add(glow(0xff6f9a,5,.55,0,1.9,0,0));
var fallP=[];for(i=0;i<6;i++){var fp=new THREE.Mesh(petalG,new THREE.MeshStandardMaterial({color:0xd3163a,emissive:0x4a0210,emissiveIntensity:.8,side:THREE.DoubleSide}));fp.scale.setScalar(.35);fp.userData.ph=i/6;roseGroup.add(fp);fallP.push(fp)}
roseGroup.position.set(RX,gh(RX,RZ),RZ);tag(roseGroup,"rose",0);scene.add(roseGroup);

/* ---------- poinsettias (instanced) ---------- */
var PF=[];for(i=0;i<10;i++){var pa2=i/10*TAU+.2;if(Math.abs(pa2-RA)<.55)continue;PF.push([Math.cos(pa2)*14.2,Math.sin(pa2)*14.2])}
cabinGroups.forEach(function(g){[-1.9,1.9].forEach(function(sx){var v=new THREE.Vector3(sx,0,g.userData.d/2+1.4);g.localToWorld(v);PF.push([v.x,v.z])})});
var NP=PF.length*15,flw=new THREE.InstancedMesh(petalG,new THREE.MeshStandardMaterial({side:THREE.DoubleSide,roughness:.6,emissive:0x1a0306}),NP),cen=new THREE.InstancedMesh(new THREE.SphereGeometry(.09,6,5),new THREE.MeshStandardMaterial({color:0xffc83d,emissive:0xffa000,emissiveIntensity:.6}),PF.length*4),pi=0,ci=0;
dummy.rotation.order="YXZ";
PF.forEach(function(p){var fy=gh(p[0],p[1])+.05,sz=.8+rnd()*.35,q;
for(q=0;q<6;q++){dummy.position.set(p[0],fy+.08,p[1]);dummy.rotation.set(1.5,q/6*TAU+.4+rnd()*.2,0);dummy.scale.set(1.0*sz,2.0*sz,1);dummy.updateMatrix();flw.setMatrixAt(pi,dummy.matrix);flw.setColorAt(pi++,colr.set(0x1f6a3a).multiplyScalar(.8+rnd()*.4))}
for(q=0;q<9;q++){dummy.position.set(p[0],fy+.2+rnd()*.04,p[1]);dummy.rotation.set(1.15+rnd()*.15,q/9*TAU+rnd()*.3,0);dummy.scale.set(1.0*sz,1.75*sz,1);dummy.updateMatrix();flw.setMatrixAt(pi,dummy.matrix);flw.setColorAt(pi++,colr.set(0xc4122f).multiplyScalar(.85+rnd()*.35))}
for(q=0;q<4;q++){dummy.position.set(p[0]+(rnd()-.5)*.2,fy+.3,p[1]+(rnd()-.5)*.2);dummy.rotation.set(0,0,0);dummy.scale.set(1,1,1);dummy.updateMatrix();cen.setMatrixAt(ci++,dummy.matrix)}});
dummy.rotation.order="XYZ";dummy.rotation.set(0,0,0);dummy.scale.set(1,1,1);
flw.instanceMatrix.needsUpdate=true;flw.instanceColor.needsUpdate=true;cen.instanceMatrix.needsUpdate=true;flw.frustumCulled=false;cen.frustumCulled=false;scene.add(flw);scene.add(cen);

/* ---------- forest ---------- */
var forestPos=[];
for(i=0;i<800&&forestPos.length<(mob?115:175);i++){var fa=rnd()*TAU,frr=24+Math.pow(rnd(),.8)*90,fx=Math.cos(fa)*frr,fz=Math.sin(fa)*frr,ok=Math.hypot(fx-PO.x,fz-PO.z)>10&&Math.hypot(fx-SM.x,fz-SM.z)>5;for(j=0;j<cabinPos.length&&ok;j++)if(Math.hypot(fx-cabinPos[j][0],fz-cabinPos[j][1])<9)ok=false;if(ok)forestPos.push([fx,fz,1.8+rnd()*3.2])}
var fGeo=new THREE.ConeGeometry(1,1,8),fCols=[0x133d2f,0x18483a,0xcfdcf0];
for(j=0;j<3;j++){
  var fm=new THREE.InstancedMesh(fGeo,std(fCols[j],.92,0,j===2?0x10151f:0x030c08),forestPos.length);
  for(i=0;i<forestPos.length;i++){var f=forestPos[i],sc=f[2];dummy.position.set(f[0],gh(f[0],f[1])+sc*(.7+.8*j),f[1]);dummy.scale.set(sc*(1.25-.3*j),sc*1.35,sc*(1.25-.3*j));dummy.rotation.set(0,i,0);dummy.updateMatrix();fm.setMatrixAt(i,dummy.matrix);fm.setColorAt(i,new THREE.Color(fCols[j]).multiplyScalar(.85+rnd()*.3))}
  fm.instanceMatrix.needsUpdate=true;fm.instanceColor.needsUpdate=true;fm.frustumCulled=false;scene.add(fm);
}
dummy.scale.set(1,1,1);dummy.rotation.set(0,0,0);

/* ---------- snow + embers ---------- */
var NS=Q.low?620:1100,snowPos=new Float32Array(NS*3),snowSpd=new Float32Array(NS),snowPh=new Float32Array(NS);
for(i=0;i<NS;i++){snowPos[i*3]=(rnd()-.5)*120;snowPos[i*3+1]=rnd()*48;snowPos[i*3+2]=(rnd()-.5)*120;snowSpd[i]=1+rnd()*2.2;snowPh[i]=rnd()*TAU}
var snowGeo=new THREE.BufferGeometry();snowGeo.setAttribute("position",new THREE.BufferAttribute(snowPos,3));
scene.add(new THREE.Points(snowGeo,new THREE.PointsMaterial({map:gt,size:mob?.85:1.05,transparent:true,opacity:.85,depthWrite:false})));
var NE=Q.low?70:120,embPos=new Float32Array(NE*3),embSpd=new Float32Array(NE);
function resetEmber(q){var a=rnd()*TAU,r=2+rnd()*16;embPos[q*3]=Math.cos(a)*r;embPos[q*3+1]=rnd()*3;embPos[q*3+2]=Math.sin(a)*r;embSpd[q]=.6+rnd()*1.2}
for(i=0;i<NE;i++){resetEmber(i);embPos[i*3+1]=rnd()*30}
var embGeo=new THREE.BufferGeometry();embGeo.setAttribute("position",new THREE.BufferAttribute(embPos,3));
scene.add(new THREE.Points(embGeo,new THREE.PointsMaterial({map:gt,color:0xffa24a,size:.55,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false})));

/* ---------- spark pool (fireworks, gift bursts, trails) ---------- */
var NSP=Q.low?520:900,spP=new Float32Array(NSP*3),spV=new Float32Array(NSP*3),spC=new Float32Array(NSP*3),spS=new Float32Array(NSP),spL=new Float32Array(NSP),spM=new Float32Array(NSP),spZ=new Float32Array(NSP),spG=new Float32Array(NSP),spH=new Float32Array(NSP),spI=0,DY=THREE.DynamicDrawUsage;
for(i=0;i<NSP;i++){spH[i]=rnd();spP[i*3+1]=-999}
var spGeo=new THREE.BufferGeometry();spGeo.setAttribute("position",new THREE.BufferAttribute(spP,3).setUsage(DY));spGeo.setAttribute("aS",new THREE.BufferAttribute(spS,1).setUsage(DY));spGeo.setAttribute("aP",new THREE.BufferAttribute(spH,1));spGeo.setAttribute("aC",new THREE.BufferAttribute(spC,3).setUsage(DY));
var spPts=new THREE.Points(spGeo,new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:VS,fragmentShader:FS}));spPts.frustumCulled=false;scene.add(spPts);
X.emit=function(x,y,z,vx,vy,vz,r,g,b,life,size,grav){var q=spI++%NSP,m=q*3;spP[m]=x;spP[m+1]=y;spP[m+2]=z;spV[m]=vx;spV[m+1]=vy;spV[m+2]=vz;spC[m]=r;spC[m+1]=g;spC[m+2]=b;spL[q]=spM[q]=life;spZ[q]=size;spG[q]=grav};

/* ---------- Santa's sleigh + shooting star ---------- */
function sm2(c,e){var m=std(c,.7,0,e||0);m.fog=false;return m}
function box(p,w,h,d,c,x,y,z,e){var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),sm2(c,e));m.position.set(x,y,z);p.add(m);return m}
var sleigh=new THREE.Group();
box(sleigh,3,.9,1.4,0xb3203f,0,.6,0,0x3a0610);box(sleigh,.5,1.4,1.4,0xb3203f,-1.4,1.15,0,0x3a0610);box(sleigh,3.4,.14,.14,0xe8bd63,0,.05,.6,0x5a3a00);box(sleigh,3.4,.14,.14,0xe8bd63,0,.05,-.6,0x5a3a00);
box(sleigh,.7,.9,.7,0xb3203f,-.2,1.5,0,0x3a0610);var sh2=new THREE.Mesh(new THREE.SphereGeometry(.3,8,6),sm2(0xf2c9a8));sh2.position.set(-.2,2.15,0);sleigh.add(sh2);
var hat2=new THREE.Mesh(new THREE.ConeGeometry(.32,.7,8),sm2(0xb3203f));hat2.position.set(-.2,2.65,0);sleigh.add(hat2);
for(i=0;i<4;i++){var rd=new THREE.Group(),dk=0x2a1810,de=0x1a0e06;box(rd,1.6,.7,.55,dk,0,.9,0,de);box(rd,.35,.8,.35,dk,.85,1.35,0,de);box(rd,.55,.4,.35,dk,1.15,1.8,0,de);
[[-.6,-.2],[-.6,.2],[.6,-.2],[.6,.2]].forEach(function(l){box(rd,.14,.8,.14,dk,l[0],.4,l[1],de)});
[-.12,.12].forEach(function(az){var an2=new THREE.Mesh(new THREE.ConeGeometry(.08,.8,5),sm2(0x5a3a1a));an2.position.set(1.1,2.25,az*2);an2.rotation.x=az*3;rd.add(an2)});
if(i===3){var nz=glow(0xff2a2a,1.3,1,1.5,1.75,0,0);rd.add(nz)}
rd.position.set(3.4+i*2.7,0,0);sleigh.add(rd)}
sleigh.add(glow(0xffd58a,9,.5,4,1.5,0,0));sleigh.scale.setScalar(3.2);sleigh.visible=false;scene.add(sleigh);
var SL={act:false,t:0,p0:new THREE.Vector3(),p1:new THREE.Vector3()},SS={act:false,t:0,p:new THREE.Vector3(),v:new THREE.Vector3()},slT=28,ssT=6;
X.launchSleigh=function(yaw){var f=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw)),r=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));SL.p0.copy(f).multiplyScalar(170).addScaledVector(r,-150);SL.p0.y=80;SL.p1.copy(f).multiplyScalar(170).addScaledVector(r,150);SL.p1.y=100;SL.t=0;SL.act=true;sleigh.visible=true};
X.shoot=function(yaw){var f=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw)),r=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));SS.p.copy(f).multiplyScalar(150).addScaledVector(r,-70+rnd()*60);SS.p.y=90+rnd()*40;SS.v.copy(r).multiplyScalar(110+rnd()*40);SS.v.y=-30-rnd()*20;SS.t=0;SS.act=true};

/* ---------- per-frame world animation ---------- */
X.tick=function(dt,t,yaw){
  var q,m,a;
  for(q=0;q<NS;q++){m=q*3;snowPos[m+1]-=snowSpd[q]*2.4*dt;snowPos[m]+=Math.sin(t*1.2+snowPh[q])*.4*dt;snowPos[m+2]+=Math.cos(t*.7+snowPh[q])*.15*dt;if(snowPos[m+1]<0){snowPos[m+1]=46;snowPos[m]=(rnd()-.5)*120;snowPos[m+2]=(rnd()-.5)*120}}
  snowGeo.attributes.position.needsUpdate=true;
  for(q=0;q<NE;q++){embPos[q*3+1]+=embSpd[q]*dt;embPos[q*3]+=Math.sin(t+q)*.35*dt;if(embPos[q*3+1]>28)resetEmber(q)}
  embGeo.attributes.position.needsUpdate=true;
  for(q=0;q<SMN;q++){a=smA[q]+dt*.11;if(a>1)a-=1;smA[q]=a;var c0=chim[Math.floor(q/10)];m=q*3;smP[m]=c0.x+a*2.4+Math.sin(t*.7+q)*a*1.2;smP[m+1]=c0.y+a*7.5;smP[m+2]=c0.z+Math.cos(t*.5+q)*a*.8}
  smGeo.attributes.position.needsUpdate=true;smGeo.attributes.aA.needsUpdate=true;
  for(q=0;q<fallP.length;q++){var fp2=fallP[q],ph=(fp2.userData.ph+t*.06)%1;fp2.position.set(Math.sin(ph*9+q)*.45,1.85-ph*1.3,Math.cos(ph*7+q)*.45);fp2.rotation.set(ph*8,ph*6+q,ph*5)}
  for(q=0;q<NSP;q++){if(spL[q]>0){spL[q]-=dt;m=q*3;if(spL[q]<=0){spS[q]=0;spP[m+1]=-999;continue}spV[m+1]-=spG[q]*dt;var dr=1-.7*dt;spV[m]*=dr;spV[m+1]*=dr;spV[m+2]*=dr;spP[m]+=spV[m]*dt;spP[m+1]+=spV[m+1]*dt;spP[m+2]+=spV[m+2]*dt;spS[q]=spZ[q]*(spL[q]/spM[q])}}
  spGeo.attributes.position.needsUpdate=true;spGeo.attributes.aS.needsUpdate=true;spGeo.attributes.aC.needsUpdate=true;
  slT-=dt;if(slT<0&&!SL.act){slT=45+rnd()*30;X.launchSleigh(yaw);if(X.onSleigh)X.onSleigh()}
  if(SL.act){SL.t+=dt;var u=SL.t/16;if(u>=1){SL.act=false;sleigh.visible=false}else{sleigh.position.lerpVectors(SL.p0,SL.p1,u);sleigh.position.y+=Math.sin(u*PI)*16+Math.sin(SL.t*3)*.8;var dx=SL.p1.x-SL.p0.x,dz=SL.p1.z-SL.p0.z;sleigh.rotation.y=Math.atan2(-dz,dx);sleigh.rotation.z=Math.sin(SL.t*2)*.05;
    var dl=Math.hypot(dx,dz);X.emit(sleigh.position.x-dx/dl*8,sleigh.position.y+3,sleigh.position.z-dz/dl*8,(rnd()-.5)*3,-2-rnd()*3,(rnd()-.5)*3,1,.82,.45,1.6,3.2,2);X.emit(sleigh.position.x-dx/dl*14,sleigh.position.y+3,sleigh.position.z-dz/dl*14,(rnd()-.5)*3,-2-rnd()*3,(rnd()-.5)*3,1,.9,.7,1.4,2.4,2)}}
  ssT-=dt;if(ssT<0&&!SS.act){ssT=8+rnd()*10;X.shoot(yaw)}
  if(SS.act){SS.t+=dt;SS.p.addScaledVector(SS.v,dt);if(SS.t>1.1)SS.act=false;else{X.emit(SS.p.x,SS.p.y,SS.p.z,0,0,0,.85,.92,1,.7,2.4,0);X.emit(SS.p.x,SS.p.y,SS.p.z,0,0,0,1,1,1,.4,3,0)}}
};
X.rose=roseGroup.position;X.snow=snowmanGroup.position;
})();
