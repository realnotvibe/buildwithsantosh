import * as THREE from 'three';

const GREEN = 0xc7ff42;
const WHITE = 0xeef1e8;
const GREY = 0x879084;
const DARK = 0x050605;
const mat = (color, opacity = 1) => new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: opacity > .5, toneMapped: false });
const lineMat = (color, opacity = 1) => new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: false, toneMapped: false });

function edge(mesh, color = WHITE, opacity = .25) {
  const e = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry), lineMat(color, opacity));
  e.position.copy(mesh.position); e.rotation.copy(mesh.rotation); e.scale.copy(mesh.scale); return e;
}
function box(group, size, position, color = 0x171a16, opacity = .85, edgeColor = WHITE, edgeOpacity = .22) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(...size), mat(color, opacity));
  m.position.set(...position); group.add(m, edge(m, edgeColor, edgeOpacity)); return m;
}
function node(group, position, radius = .055, color = GREEN) {
  const m = new THREE.Mesh(new THREE.IcosahedronGeometry(radius, 1), mat(color)); m.position.set(...position); group.add(m); return m;
}
function line(group, from, to, color = WHITE, opacity = .24) {
  group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(...from), new THREE.Vector3(...to)]), lineMat(color, opacity)));
}
function circle(group, radius, position = [0,0,0], color = GREEN, opacity = .5, rotation = [0,0,0]) {
  const m = new THREE.Mesh(new THREE.TorusGeometry(radius, .012, 8, 80), mat(color, opacity));
  m.position.set(...position); m.rotation.set(...rotation); group.add(m); return m;
}
function labelBar(group, width, position, color = GREEN) { return box(group, [width, .045, .045], position, color, .9, color, .1); }

function person(group, position, color = WHITE, scale = 1) {
  const p = new THREE.Group();
  const head = new THREE.Mesh(new THREE.SphereGeometry(.16 * scale, 16, 12), mat(color, .9));
  head.position.y = .48 * scale;
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(.13 * scale, .42 * scale, 5, 10), mat(color, .72));
  body.position.y = .06 * scale;
  p.add(head, body); p.position.set(...position); group.add(p); return p;
}
function truckModel(group, position = [0,0,0]) {
  const t = new THREE.Group();
  box(t,[2.2,.72,.88],[-.42,.12,0],0x344619,.96,GREEN,.68);
  box(t,[.82,1.05,.88],[1.08,.25,0],GREEN,.82,GREEN,.8);
  box(t,[3.05,.15,.72],[.05,-.25,0],0x394036,.95,WHITE,.26);
  box(t,[.05,.3,.56],[1.5,.53,0],0xbad7d8,.58,WHITE,.25);
  box(t,[.05,.28,.56],[1.51,.1,0],0x1a1d19,.9,WHITE,.32);
  [-.9,.78].forEach(x=>[-.48,.48].forEach(z=>{
    const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.27,.27,.16,24),mat(0x111211,.98));
    wheel.rotation.x=Math.PI/2;wheel.position.set(x,-.36,z);t.add(wheel,edge(wheel,WHITE,.42));
  }));
  t.position.set(...position); group.add(t); return t;
}
function towerModel(group, position, height = 2.6) {
  const t = new THREE.Group();
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(.045,.08,height,10),mat(WHITE,.7)); mast.position.y=height/2;
  t.add(mast);
  for(let i=0;i<3;i++){const panel=box(t,[.12,.38,.06],[i%2?.16:-.16,height-.45-i*.32,0],i===1?GREEN:WHITE,.8,i===1?GREEN:WHITE,.2);panel.rotation.z=i%2?.12:-.12;}
  t.position.set(...position);group.add(t);return t;
}
function robotArm(group, position, mirror = 1) {
  const arm = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(.22,.28,.22,18),mat(0x222720,.9));
  const upper = box(arm,[.16,.75,.16],[0,.47,0],GREEN,.75,GREEN,.3); upper.position.x=.15*mirror; upper.rotation.z=-.35*mirror;
  const lower = box(arm,[.16,.66,.16],[.3*mirror,1.02,0],0xbec6ba,.9,WHITE,.42); lower.rotation.z=.55*mirror;
  const tool=node(arm,[.52*mirror,1.3,0],.095,GREEN);
  arm.add(base); arm.position.set(...position); group.add(arm); return arm;
}

function introStation() {
  const g = new THREE.Group();

  const noise = new THREE.Group();
  for (let i = 0; i < 11; i++) {
    const shard = new THREE.Mesh(
      new THREE.IcosahedronGeometry(.14 + (i % 4) * .055, 0),
      mat(i % 5 === 0 ? 0x5d645a : 0x272b26, .72),
    );
    const a = i * 2.4;
    shard.position.set(-1.55 + Math.sin(a) * .48, Math.cos(a * .7) * .78, Math.sin(a * .43) * .38);
    shard.rotation.set(a, a * .4, a * .2);
    noise.add(shard);
  }
  g.add(noise);

  const judgment = new THREE.Mesh(
    new THREE.OctahedronGeometry(.7, 0),
    new THREE.MeshPhysicalMaterial({ color: 0x26361a, emissive: 0x456c10, emissiveIntensity: 1.25, metalness: .62, roughness: .22 }),
  );
  judgment.position.set(0, 0, 0);
  judgment.userData.spin = .045;
  g.add(judgment, edge(judgment, GREEN, .72));

  const product = box(g, [1.15, 1.15, 1.15], [1.55, 0, 0], 0x1c2514, .94, GREEN, .82);
  product.userData.spin = .025;
  const inset = box(g, [.68, .68, .68], [1.55, 0, 0], GREEN, .12, GREEN, .35);
  inset.userData.spin = -.018;
  [-1.55, 0, 1.55].forEach((x, i) => {
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(.82, .96, .16, 48), mat(i === 1 ? 0x18200f : 0x101310, .92));
    plinth.position.set(x, -1.35, 0);
    g.add(plinth, edge(plinth, i === 1 ? GREEN : WHITE, i === 1 ? .32 : .1));
  });
  return g;
}

function scaniaStation() {
  const g = new THREE.Group();
  const workshop = new THREE.Group();
  box(workshop,[4.7,.12,2.7],[0,1.8,0],0x242a22,.82,WHITE,.35);
  [-2.25,2.25].forEach(x=>box(workshop,[.12,3.7,.12],[x,0,0],0x30362e,.9,WHITE,.42));
  box(workshop,[4.7,.1,2.7],[0,-1.82,0],0x151914,.92,GREEN,.28);
  g.add(workshop);
  const truck=truckModel(g,[-5.3,-1.22,0]);
  const leftBot=robotArm(g,[-1.55,-1.66,1.05],1);
  const rightBot=robotArm(g,[1.45,-1.66,-1.05],-1);
  const scan=circle(g,1.12,[-1.5,.02,0],GREEN,.68,[0,Math.PI/2,0]);scan.scale.y=.72;
  g.userData.animate=(t,story)=>{
    const phase=story*10;
    truck.position.x=phase<4?-5.3+phase*1.32:0;
    const repair=phase>4&&phase<8;
    leftBot.rotation.z=repair?Math.sin(t*3)*.18:0;
    rightBot.rotation.z=repair?-Math.sin(t*3+.8)*.18:0;
    scan.material.opacity=repair?.72:.05;
    scan.position.x=repair?-1.5+((phase-4)/4)*3:-1.5;
  };
  return g;
}

function axisStation() {
  const g = new THREE.Group();
  const cameraGroup=new THREE.Group();g.add(cameraGroup);
  box(cameraGroup,[1.5,1.05,1.25],[1.65,.85,0],0x171b17,.95,GREEN,.5);
  const lens=circle(cameraGroup,.34,[2.42,.85,0],GREEN,.85,[0,Math.PI/2,0]);
  box(cameraGroup,[.25,.35,.28],[1.4,0,0],0x20251f,.8,WHITE,.25);box(cameraGroup,[1.15,.16,.7],[1.4,-.28,0],0x20251f,.8,WHITE,.25);
  const customer=person(g,[-2.1,-.85,0],WHITE,1.15);
  const phone=box(customer,[.1,.38,.2],[.26,.35,0],GREEN,.9,GREEN,.2);
  const clock=circle(g,.55,[-.75,.9,0],WHITE,.48);const hand=labelBar(g,.42,[-.75,.9,.03],GREEN);hand.geometry.translate(.2,0,0);
  const alert=node(g,[1.65,1.75,0],.13,0xff6b3d);
  g.userData.animate=(t,story)=>{
    const phase=story*9;
    cameraGroup.rotation.z=phase<5?Math.sin(t*6)*.055:0;
    customer.rotation.z=phase<5?Math.sin(t*4)*.025:0;
    hand.rotation.z=-t*.8;
    alert.scale.setScalar(phase<5?.8+Math.sin(t*5)*.25:.35);
    lens.material.opacity=phase>5?.95:.35;
  };
  return g;
}

function ericssonStation() {
  const g = new THREE.Group();
  const callerA=person(g,[-2.65,-1.05,0],WHITE,1.15);
  const callerB=person(g,[2.65,-1.05,0],GREEN,1.15);
  const towerA=towerModel(g,[-1.05,-1.65,0],3.15);
  const towerB=towerModel(g,[1.05,-1.65,0],3.15);
  const waves=[];
  [-1.05,1.05].forEach((x,side)=>{for(let i=0;i<3;i++){const w=circle(g,.42+i*.36,[x,1.22,0],i===1?GREEN:WHITE,i===1?.65:.22,[Math.PI/2,0,0]);w.userData.phase=i+side;waves.push(w);}});
  const packets=[];for(let i=0;i<7;i++){const p=node(g,[-2.1+i*.7,.25,0],.04,i%2?GREEN:WHITE);p.userData.offset=i/7;packets.push(p);}
  g.userData.animate=(t,story)=>{
    packets.forEach(p=>{const q=(story*1.2+p.userData.offset)%1;p.position.x=-2.15+q*4.3;p.position.y=.25+Math.sin(q*Math.PI)*.85;});
    waves.forEach(w=>{const s=.9+Math.sin(t*2+w.userData.phase)*.12;w.scale.setScalar(s);});
    callerA.rotation.z=Math.sin(t*1.7)*.02;callerB.rotation.z=-Math.sin(t*1.7)*.02;
  };
  return g;
}

function nasdaqStation() {
  const g = new THREE.Group();
  const engine=new THREE.Mesh(new THREE.DodecahedronGeometry(.72),new THREE.MeshPhysicalMaterial({color:0x172211,emissive:0x263b09,emissiveIntensity:1,metalness:.8,roughness:.2}));g.add(engine,edge(engine,GREEN,.75));engine.userData.spin=.16;
  const buyers=[],sellers=[];
  for(let i=0;i<8;i++){buyers.push(person(g,[-3.1-(i%2)*.35,-1.45+i*.38,Math.sin(i)*.25],GREEN,.55));sellers.push(person(g,[3.1+(i%2)*.35,-1.45+i*.38,Math.cos(i)*.25],WHITE,.55));}
  const orders=[];for(let i=0;i<22;i++){const buy=i%2===0;const p=node(g,[buy?-2.8:2.8,(i%8-3.5)*.35,0],.035,buy?GREEN:WHITE);p.userData={buy,offset:i/22};orders.push(p);}
  const fills=[];for(let i=0;i<9;i++){const p=node(g,[0,0,0],.045,i%2?GREEN:WHITE);p.userData.offset=i/9;fills.push(p);}
  g.userData.animate=(t,story)=>{
    orders.forEach(p=>{const q=(story*1.25+p.userData.offset)%1;p.position.x=p.userData.buy?-2.7+q*2.7:2.7-q*2.7;p.position.y*=.985;});
    fills.forEach(p=>{const q=(story+p.userData.offset)%1;p.position.x=(q-.5)*5.6;p.position.y=Math.sin(q*Math.PI*4)*.22;});
    engine.rotation.y=t*.24;engine.rotation.x=t*.11;
  };
  return g;
}

function tele2Station() {
  const g=new THREE.Group();
  const user=person(g,[-2.6,-1.15,0],WHITE,1.2);
  const phone=box(g,[.35,.72,.12],[-1.95,-.55,.15],0x151915,.95,WHITE,.3);
  const gaugeBg=box(g,[.18,1.8,.12],[-1.3,.45,.15],0x232722,.7,WHITE,.12);
  const gauge=box(g,[.16,1.7,.14],[-1.3,.4,.16],GREEN,.85,GREEN,.2);
  gauge.geometry.translate(0,-.85,0);
  const request=box(g,[.8,.18,.42],[-.25,-1.25,0],GREEN,.8,GREEN,.35);
  const buckets=[];for(let i=0;i<6;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.27,.31,.75,20,1,true),mat(i<2?GREEN:0x1c211b,i<2?.8:.55));b.position.set(.65+i*.55,-.95,0);g.add(b,edge(b,i<2?GREEN:WHITE,i<2?.35:.12));buckets.push(b);}
  const packets=[];for(let i=0;i<7;i++){const p=node(g,[-.1+i*.48,-.35,0],.035,GREEN);p.userData.offset=i/7;packets.push(p);}
  g.userData.animate=(t,phase)=>{
    phase=THREE.MathUtils.clamp(phase,0,1);
    const level=phase<.42?1-phase/.42:phase<.56?0:(phase-.56)/.44;
    gauge.scale.y=Math.max(.02,level);
    request.scale.setScalar(phase>.42&&phase<.62?1+Math.sin(t*7)*.12:1);
    packets.forEach(p=>{const q=(t*.35+p.userData.offset)%1;p.visible=phase>.48;p.position.x=-.05+q*3.35;});
    buckets.forEach((b,i)=>{const fill=phase>.55?Math.min(1,(phase-.55)*4-i*.1):0;b.scale.y=.25+Math.max(0,fill)*.75;});
  };
  return g;
}

function ifsStation(){
  const g=new THREE.Group();
  const building=box(g,[1.9,1.6,1.35],[2.15,-.75,0],0x1b211a,.9,GREEN,.3);
  for(let x=-.55;x<=.55;x+=.55)for(let y=-.35;y<=.35;y+=.7)box(g,[.24,.28,.05],[2.15+x,-.75+y,.7],GREEN,.25,GREEN,.15);
  const asset=new THREE.Mesh(new THREE.CylinderGeometry(.48,.58,.95,20),mat(0x242924,.88));asset.position.set(2.15,.45,0);g.add(asset,edge(asset,WHITE,.3));
  const dispatch=box(g,[1.45,1.15,.12],[-2.3,.7,0],0x121612,.9,WHITE,.25);
  for(let i=0;i<4;i++)labelBar(g,.8-i*.1,[-2.55,.98-i*.24,.08],i===1?GREEN:GREY);
  const van=new THREE.Group();box(van,[1.2,.52,.7],[0,.2,0],0x1c2517,.95,GREEN,.4);box(van,[.45,.68,.7],[.7,.27,0],0x26351b,.95,GREEN,.55);[-.38,.55].forEach(x=>[-.38,.38].forEach(z=>circle(van,.17,[x,-.12,z],WHITE,.7,[Math.PI/2,0,0])));van.position.set(-2.8,-1.35,0);g.add(van);
  const tech=person(g,[1.05,-1.25,0],GREEN,.9);tech.visible=false;
  const status=node(g,[2.15,1.25,0],.12,0xff6b3d);
  g.userData.animate=(t,story)=>{
    story=THREE.MathUtils.clamp(story,0,1);
    const drive=THREE.MathUtils.smoothstep(story,.15,.62);van.position.x=-2.8+drive*3.35;
    tech.visible=story>.62;tech.rotation.z=story>.62?Math.sin(t*3)*.04:0;
    status.material.color.setHex(story>.84?GREEN:0xff6b3d);status.scale.setScalar(.8+Math.sin(t*4)*.16);
    asset.rotation.y=story>.84?t*.18:0;
  };
  return g;
}

function studioStation(){
  const g=new THREE.Group();const colors=[GREEN,0xb5d9ff,0xffc35a,0xd7a6ff,0xff8a72,WHITE];
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2;const pod=new THREE.Mesh(new THREE.IcosahedronGeometry(.48,1),mat(colors[i],.72));pod.position.set(Math.cos(a)*2.05,Math.sin(a)*1.4,Math.sin(a*2)*.45);pod.userData.spin=.04+i*.01;g.add(pod,edge(pod,colors[i],.65));line(g,[0,0,0],[pod.position.x,pod.position.y,pod.position.z],colors[i],.24);}
  const school=box(g,[1.1,1.1,1.1],[0,0,0],0x1d2611,.9,GREEN,.75);school.userData.spin=.06;return g;
}

function githubStation(){
  const g=new THREE.Group();
  for(let i=0;i<7;i++){const panel=box(g,[3.8-i*.18,.12,2.3-i*.1],[Math.sin(i)*.3,(i-3)*.43,0],i===3?0x26320f:0x151815,i===3?.82:.58,i===3?GREEN:WHITE,i===3?.6:.15);panel.rotation.y=(i-3)*.055;for(let j=0;j<4;j++)labelBar(g,.65+j*.22,[panel.position.x-1.25+j*.05,panel.position.y+.08,panel.position.z+.65-j*.35],j===1?GREEN:GREY);}
  return g;
}

function recommendationStation(){
  const g=new THREE.Group();
  for(let i=0;i<20;i++){const a=i/20*Math.PI*2;const r=i%2?2.65:2.15;const n=node(g,[Math.cos(a)*r,Math.sin(a)*1.45,Math.sin(a*3)*.35],i%5===0?.09:.035,i%5===0?GREEN:WHITE);n.userData.phase=i;line(g,[0,0,0],[n.position.x,n.position.y,n.position.z],i%5===0?GREEN:GREY,i%5===0?.3:.07);}
  const heart=new THREE.Mesh(new THREE.OctahedronGeometry(.7),mat(0x27360f,.9));g.add(heart,edge(heart,GREEN,.8));heart.userData.spin=.08;return g;
}

function aboutStation(){const g=new THREE.Group();circle(g,2.7,[0,0,0],GREEN,.45);circle(g,2.25,[0,0,0],WHITE,.2);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;line(g,[Math.cos(a)*2.25,Math.sin(a)*2.25,0],[Math.cos(a)*2.7,Math.sin(a)*2.7,0],i%2?GREEN:WHITE,i%2?.45:.13);}return g;}
function contactStation(){const g=new THREE.Group();[2.8,2.3,1.8].forEach((r,i)=>{const c=circle(g,r,[0,0,0],i===1?GREEN:WHITE,i===1?.8:.25);c.userData.spin=i%2?.05:-.03;});const p=new THREE.Mesh(new THREE.OctahedronGeometry(.8),mat(0x27360f,.9));g.add(p,edge(p,GREEN,.8));p.userData.spin=.1;return g;}

export function initWorld(canvas){
  let renderer;try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});}catch{return{update(){}};}
  renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<800?1.1:1.45));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;renderer.setClearColor(DARK,1);
  const scene=new THREE.Scene();scene.background=new THREE.Color(DARK);scene.fog=new THREE.FogExp2(DARK,.043);const camera=new THREE.PerspectiveCamera(42,1,.1,180);
  const stations=[introStation(),scaniaStation(),axisStation(),ericssonStation(),nasdaqStation(),tele2Station(),ifsStation(),studioStation(),githubStation(),recommendationStation(),aboutStation(),contactStation()];
  const basePositions=stations.map((_,i)=>{
    if(i===0||i===7||i===8||i===9) return new THREE.Vector3(i===0?5.35:3.5,i===0?-.35:.15,-i*10.5);
    return new THREE.Vector3(i%2===0?2.8:-2.8,.15,-i*10.5);
  });
  const positions=basePositions.map(position=>position.clone());
  stations.forEach((s,i)=>{
    s.position.copy(positions[i]);
    if(i===0)s.scale.setScalar(.78);
    if(i>=1&&i<=6)s.scale.setScalar(1.12);
    if(i>0){
      const pedestal=new THREE.Mesh(new THREE.CylinderGeometry(3.15,3.35,.11,64),new THREE.MeshPhysicalMaterial({color:0x0c0e0c,metalness:.38,roughness:.62}));
      pedestal.position.y=-2.18;
      s.add(pedestal,edge(pedestal,WHITE,.08));
    }
    scene.add(s);
  });
  const light=new THREE.PointLight(GREEN,24,14,2);scene.add(light,new THREE.AmbientLight(0x20251d,3));
  const pointer=new THREE.Vector2();let target=0,progress=0,mobileMode=false;addEventListener('pointermove',e=>{pointer.x=e.clientX/innerWidth-.5;pointer.y=e.clientY/innerHeight-.5;},{passive:true});
  const resize=()=>{
    mobileMode=canvas.clientWidth<800;
    positions.forEach((position,index)=>{
      if(mobileMode){
        position.set(0,index===0?.15:-.15,-index*10.5);
        stations[index].scale.setScalar(index===0?.58:index<=6?.7:.66);
      }else{
        position.copy(basePositions[index]);
        stations[index].scale.setScalar(index===0?.78:index>=1&&index<=6?1.12:1);
      }
      stations[index].position.copy(position);
    });
    camera.fov=mobileMode?52:42;
    camera.aspect=canvas.clientWidth/Math.max(canvas.clientHeight,1);
    camera.updateProjectionMatrix();renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);
  };new ResizeObserver(resize).observe(canvas);resize();
  const clock=new THREE.Clock();let raf;
  const animate=()=>{
    const t=clock.getElapsedTime();
    progress+=(target-progress)*.055;
    const raw=progress*(stations.length-1);
    const chapter=Math.min(stations.length-1,Math.floor(raw));
    const chapterProgress=raw-chapter;
    const travel=THREE.MathUtils.smoothstep(chapterProgress,.68,1);
    const scaled=chapter+travel;
    const idx=Math.min(stations.length-1,Math.floor(scaled));
    const local=scaled-idx;
    const next=Math.min(stations.length-1,idx+1);
    const worldProgress=scaled/(stations.length-1);
    const z=THREE.MathUtils.lerp(6,-(stations.length-1)*10.5+6,worldProgress);
    const side=mobileMode?0:THREE.MathUtils.lerp(positions[idx].x>0?-1.25:1.25,positions[next].x>0?-1.25:1.25,local);
    camera.position.set(side+pointer.x*(mobileMode?.12:.42),mobileMode?.2:.45-pointer.y*(mobileMode?.08:.28),z);
    camera.lookAt(mobileMode?0:THREE.MathUtils.lerp(positions[idx].x,positions[next].x,local)*.46,mobileMode?-.12:0,z-6.6);
    light.position.set(camera.position.x+2,2.4,camera.position.z-4);
    stations.forEach((s,si)=>{
      s.visible=Math.abs(si-scaled)<.72;
      const story=si<chapter?1:si===chapter?chapterProgress:0;
      if(s.userData.animate)s.userData.animate(t,story);
      s.rotation.y=Math.sin(t*.14+si)*.045+pointer.x*.035;
      s.rotation.x=Math.cos(t*.11+si)*.018-pointer.y*.02;
      s.children.forEach(ch=>{
        if(ch.userData.spin){ch.rotation.y+=ch.userData.spin*.008;ch.rotation.x+=ch.userData.spin*.003;}
        if(ch.userData.float)ch.position.y+=Math.sin(t+si)*.0008;
        if(ch.userData.phase!==undefined&&ch.geometry?.type==='IcosahedronGeometry'){const q=.84+Math.sin(t*1.2+ch.userData.phase)*.16;ch.scale.setScalar(q);}
      });
    });
    renderer.render(scene,camera);raf=requestAnimationFrame(animate);
  };
  animate();document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(raf);else animate();});return{update(v){target=THREE.MathUtils.clamp(v,0,1);}};
}
