import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const overlay = document.getElementById('walkthrough');
const canvas = document.getElementById('walkCanvas');
const hint = document.getElementById('walkHint');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#b9d1d8');
scene.fog = new THREE.Fog('#b9d1d8', 18, 42);
const camera = new THREE.PerspectiveCamera(72, innerWidth / innerHeight, .05, 100);
camera.rotation.order = 'YXZ';
const hemi = new THREE.HemisphereLight('#f0f8ff', '#71624e', 2.1); scene.add(hemi);
const sun = new THREE.DirectionalLight('#fff1d6', 3.2); sun.position.set(-6, 12, 8); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); scene.add(sun);
const world = new THREE.Group(); scene.add(world);
const keys = new Set();
let yaw = Math.PI, pitch = 0, active = false, layout = null;

const mat = (color, roughness=.82) => new THREE.MeshStandardMaterial({ color, roughness });
function surfaceTexture(base, grout, tile=false){const c=document.createElement('canvas');c.width=512;c.height=512;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,512,512);
  if(tile){x.strokeStyle=grout;x.lineWidth=3;for(let p=0;p<=512;p+=64){x.beginPath();x.moveTo(p,0);x.lineTo(p,512);x.stroke();x.beginPath();x.moveTo(0,p);x.lineTo(512,p);x.stroke();}}
  else {let seed=17;for(let i=0;i<12000;i++){seed=(seed*9301+49297)%233280;const px=seed/233280*512;seed=(seed*9301+49297)%233280;const py=seed/233280*512;x.fillStyle=`rgba(80,65,45,${(seed/233280)*.035})`;x.fillRect(px,py,2,2);}}
  const texture=new THREE.CanvasTexture(c);texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.repeat.set(2,2);return texture;}
const wallMat=new THREE.MeshStandardMaterial({color:'#f0e9dc',map:surfaceTexture('#f0e9dc','#ded5c7'),roughness:.96});
const floorMat=new THREE.MeshStandardMaterial({color:'#d9cbb6',map:surfaceTexture('#d9cbb6','#c4b59f',true),roughness:.9});
const materials = { wall: wallMat, floor: mat('#bba98d'), trim: mat('#fffaf1'), glass: new THREE.MeshPhysicalMaterial({color:'#a9e2ed', roughness:.12, metalness:.04, transparent:true, opacity:.42, transmission:.18}) };
function box(parent, x,y,z,w,h,d, material, cast=true) { const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material); mesh.position.set(x+w/2,y+h/2,z+d/2); mesh.castShadow=cast; mesh.receiveShadow=true; parent.add(mesh); return mesh; }
function roomShape(r) { if (r.points?.length) return r.points.map(([x,z])=>[x/50,z/50]); const x=r.x/50,z=r.y/50,w=r.w/50,h=r.h/50; return [[x,z],[x+w,z],[x+w,z+h],[x,z+h]]; }
function addWallPart(a,b,t0,t1,y0,y1,thickness,material=materials.wall){
  if(t1-t0<.015||y1-y0<.015)return; const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz),part=(t1-t0)*length;
  const mesh=new THREE.Mesh(new THREE.BoxGeometry(part,y1-y0,thickness),material); const t=(t0+t1)/2;
  mesh.position.set(a[0]+dx*t,(y0+y1)/2,a[1]+dz*t);mesh.rotation.y=-Math.atan2(dz,dx);mesh.castShadow=true;mesh.receiveShadow=true;world.add(mesh);
}
function addFurniture(item){
  const x=item.x/50,z=item.y/50,w=Math.max(.16,item.w/50),d=Math.max(.16,item.h/50),name=item.name.toLowerCase();
  const wood=mat('#936746'), darkWood=mat('#62442f'), fabric=mat(item.color||'#5585a2'), cushion=mat('#e8e0d4'), metal=mat('#858d91',.35), white=mat('#f3f1eb'), steel=mat('#9daeb2',.28);
  const part=(px,py,pz,pw,ph,pd,m)=>box(world,px,py,pz,pw,ph,pd,m);
  if(/bed/.test(name)){
    part(x,.24,z,w,.2,d,darkWood);part(x+.045,.45,z+.045,w-.09,.14,d-.09,white);
    part(x+.05,.60,z+.05,w-.1,.12,Math.min(.30,d*.27),cushion);
    for(let i=0;i<2;i++)part(x+.09+i*(w*.39),.59,z+.10,w*.31,.12,.19,mat('#fffaf0'));
    for(const dx of [0,w-.07])for(const dz of [0,d-.07])part(x+dx,.02,z+dz,.07,.24,.07,darkWood);
  } else if(/sofa/.test(name)){
    part(x,.08,z,w,.28,d,darkWood);part(x,.35,z,w,.55,.16,fabric);part(x,.30,z,w,.16,d,fabric);
    part(x,.35,z,.16,.48,d,fabric);part(x+w-.16,.35,z,.16,.48,d,fabric);
    const cushionsN=Math.max(2,Math.round(w/.45));for(let i=0;i<cushionsN;i++)part(x+.18+i*(w-.36)/cushionsN,.42,z+.17,(w-.4)/cushionsN,.30,d-.34,cushion);
    for(const dx of [.08,w-.15])for(const dz of [.08,d-.15])part(x+dx,.01,z+dz,.07,.09,.07,darkWood);
  } else if(/chair/.test(name)){
    part(x+.08,.43,z+.08,w-.16,.10,d-.16,wood);part(x+.08,.55,z+.08,w-.16,.45,.08,fabric);
    for(const dx of [.1,w-.16])for(const dz of [.1,d-.16])part(x+dx,.04,z+dz,.045,.40,.045,darkWood);
  } else if(/wardrobe|kapat|cabbad|rack|storage|suitcase/.test(name)){
    const height=/suitcase/.test(name)?.28:1.9;part(x,.05,z,w,height,d,wood);
    if(!/suitcase/.test(name)){part(x+w*.48,.1,z-.012,.025,height-.1,.025,darkWood);part(x+w*.5,.1,z+d-.01,.025,height-.1,.025,darkWood);
      for(let i=1;i<4;i++)part(x+.03,.05+i*height/4,z+.025,w-.06,.018,d-.05,darkWood);
      part(x+w*.45,height*.52,z-.025,.035,.08,.035,metal);part(x+w*.52,height*.52,z-.025,.035,.08,.035,metal);}
  } else if(/fridge|refrigerator/.test(name)){
    part(x,.03,z,w,1.78,d,white);part(x+.035,.08,z-.015,w-.07,1.65,.035,steel);part(x+w*.78,.38,z-.055,.035,.38,.045,metal);part(x+w*.78,1.15,z-.055,.035,.34,.045,metal);
    part(x+.04,1.22,z-.02,w-.08,.025,.045,metal);
  } else if(/stove|gas/.test(name)){
    part(x,.78,z,w,.12,d,white);part(x,.05,z,w,.73,d,darkWood);
    for(let ix=0;ix<2;ix++)for(let iz=0;iz<2;iz++){const burner=new THREE.Mesh(new THREE.CylinderGeometry(.10,.10,.018,24),metal);burner.position.set(x+w*(.28+ix*.44),.91,z+d*(.28+iz*.44));world.add(burner);const flame=new THREE.Mesh(new THREE.CylinderGeometry(.055,.07,.025,20),mat('#272b30',.3));flame.position.set(x+w*(.28+ix*.44),.925,z+d*(.28+iz*.44));world.add(flame);}
  } else if(/sink/.test(name)){
    part(x,.78,z,w,.12,d,white);part(x,.05,z,w,.73,d,darkWood);part(x+w*.16,.84,z+d*.18,w*.68,.035,d*.62,steel);
    const tap=new THREE.Mesh(new THREE.TorusGeometry(.10,.018,8,20,Math.PI),metal);tap.rotation.z=Math.PI/2;tap.position.set(x+w*.52,1.02,z+d*.12);world.add(tap);
  } else if(/desk|laptop|table|dining/.test(name)){
    const top=.78;part(x,top,z,w,.07,d,wood);
    for(const dx of [.04,w-.10])for(const dz of [.04,d-.10])part(x+dx,.06,z+dz,.06,top-.06,.06,darkWood);
    if(/laptop/.test(name)){part(x+w*.25,.86,z+d*.2,w*.5,.025,d*.38,metal);part(x+w*.28,.89,z+d*.2,w*.44,.32,.025,mat('#202c38',.3));}
  } else if(/tv/.test(name)){
    part(x,.05,z,w,.62,d,wood);part(x+.04,.72,z-.04,w-.08,.85,.07,mat('#20272d',.25));part(x+.08,.78,z-.05,w-.16,.70,.025,mat('#527c87',.25));
  } else if(/mandir|devara|pooja/.test(name)){
    part(x,.05,z,w,.78,d,wood);part(x-.03,.82,z-.03,w+.06,.08,d+.06,darkWood);part(x+.04,.9,z+.04,w-.08,.60,d-.08,wood);
    part(x-.06,1.52,z-.08,w+.12,.09,d+.12,darkWood);part(x+w*.18,1.61,z+d*.18,w*.64,.20,d*.64,mat('#c7934d'));
    for(const dx of [.1,w-.16])part(x+dx,.12,z-.015,.045,.55,.045,darkWood);
  } else if(/tent/.test(name)){
    const fabricMat=new THREE.MeshStandardMaterial({color:item.color||'#69b9d5',side:THREE.DoubleSide,roughness:.9});
    const geo=new THREE.BufferGeometry();const v=new Float32Array([x,.05,z,x+w/2,1.15,z+d/2,x+w,.05,z,x,.05,z+d,x+w/2,1.15,z+d/2,x+w,.05,z+d]);geo.setAttribute('position',new THREE.BufferAttribute(v,3));geo.computeVertexNormals();world.add(new THREE.Mesh(geo,fabricMat));
  } else if(/toy|basket|bin|dustbin/.test(name)){
    const cylinder=new THREE.Mesh(new THREE.CylinderGeometry(Math.min(w,d)*.42,Math.min(w,d)*.32,.42,20),fabric);cylinder.position.set(x+w/2,.24,z+d/2);cylinder.castShadow=true;world.add(cylinder);
    const lid=new THREE.Mesh(new THREE.CylinderGeometry(Math.min(w,d)*.44,Math.min(w,d)*.44,.045,20),wood);lid.position.set(x+w/2,.46,z+d/2);world.add(lid);
  } else if(/stove|rack/.test(name)) part(x,.05,z,w,.9,d,wood);
  else {part(x,.08,z,w,.55,d,fabric);part(x+.03,.64,z+.03,w-.06,.05,d-.06,wood);}
}
function build(data) {
  world.clear(); layout=data; const shapes=(data.rooms||[]).map(roomShape); const pts=shapes.flat();
  const minX=Math.min(...pts.map(p=>p[0])), maxX=Math.max(...pts.map(p=>p[0])), minZ=Math.min(...pts.map(p=>p[1])), maxZ=Math.max(...pts.map(p=>p[1]));
  const floorGeo=new THREE.PlaneGeometry(maxX-minX+3,maxZ-minZ+3); const ground=new THREE.Mesh(floorGeo,mat('#9ca3a2')); ground.rotation.x=-Math.PI/2; ground.position.set((minX+maxX)/2,-.06,(minZ+maxZ)/2); ground.receiveShadow=true; world.add(ground);
  const h=2.65, wallT=.11;
  for(const room of data.rooms||[]) {
    const poly=roomShape(room); const shape=new THREE.Shape(); shape.moveTo(poly[0][0],poly[0][1]); poly.slice(1).forEach(p=>shape.lineTo(p[0],p[1])); shape.closePath();
    const geom=new THREE.ShapeGeometry(shape); const floor=new THREE.Mesh(geom,room.kind==='balcony'?mat('#b8d5cb'):floorMat); floor.rotation.x=-Math.PI/2; floor.position.y=.005; floor.receiveShadow=true; world.add(floor);
    for(let i=0;i<poly.length;i++){
      const a=poly[i],b=poly[(i+1)%poly.length],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);let side=null;
      if(Math.abs(dz)<.001){const edgeZ=(a[1]+b[1])/2;side=edgeZ===Math.min(...poly.map(p=>p[1]))?'top':'bottom';}
      if(Math.abs(dx)<.001)side=(a[0]+b[0])/2===Math.min(...poly.map(p=>p[0]))?'left':'right';
      const doors=(data.doors||[]).filter(q=>q.roomId===room.id&&q.wall===side).map(q=>({start:(q.offset||0)/50,end:((q.offset||0)+(q.width||40))/50,type:'door'}));
      const windows=(data.windows||[]).filter(q=>q.roomId===room.id&&q.wall===side).map(q=>({start:(q.offset||0)/50,end:((q.offset||0)+(q.width||40))/50,type:'window'}));
      const features=[...doors,...windows].map(f=>({...f,start:Math.max(0,Math.min(len,f.start)),end:Math.max(0,Math.min(len,f.end))})).filter(f=>f.end>f.start).sort((p,q)=>p.start-q.start);
      let cursor=0;
      for(const f of features){if(f.start>cursor)addWallPart(a,b,cursor/len,f.start/len,0,h,wallT);
        if(f.type==='door'){addWallPart(a,b,f.start/len,f.end/len,2.05,h,wallT);const width=f.end-f.start;addWallPart(a,b,f.start/len,f.start/len+.025,0,2.05,wallT,materials.trim);addWallPart(a,b,f.end/len-.025,f.end/len,0,2.05,wallT,materials.trim);}
        else {addWallPart(a,b,f.start/len,f.end/len,0,.82,wallT);addWallPart(a,b,f.start/len,f.end/len,2.15,h,wallT);const width=f.end-f.start;addWallPart(a,b,f.start/len,f.start/len+.025,.82,2.15,wallT,materials.trim);addWallPart(a,b,f.end/len-.025,f.end/len,.82,2.15,wallT,materials.trim);
          const centerT=((f.start+f.end)/2)/len;const cx=a[0]+dx*centerT,cz=a[1]+dz*centerT;const glass=new THREE.Mesh(new THREE.BoxGeometry(f.end-f.start,1.25,.025),materials.glass);glass.position.set(cx,1.48,cz);glass.rotation.y=-Math.atan2(dz,dx);world.add(glass);addWallPart(a,b,f.start/len,f.end/len,1.47,1.50,.055,materials.trim);}
        cursor=f.end;
      }
      if(cursor<len)addWallPart(a,b,cursor/len,1,0,h,wallT);
    }
    const center=poly.reduce((p,c)=>[p[0]+c[0]/poly.length,p[1]+c[1]/poly.length],[0,0]);
    const label=document.createElement('canvas'); label.width=512; label.height=96; const ctx=label.getContext('2d'); ctx.fillStyle='#ffffff'; ctx.font='bold 42px Arial'; ctx.textAlign='center'; ctx.fillText(room.name,256,60); const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(label),transparent:true,depthTest:false})); sprite.position.set(center[0],2.85,center[1]); sprite.scale.set(3.2,.6,1); world.add(sprite);
  }
  for(const item of data.items||[]) { const r=(data.rooms||[]).find(q=>q.id===item.roomId); if(r)addFurniture(item); }
  // Hinged wood panels align to the actual wall opening; arch/opening doors remain unobstructed.
  for(const door of data.doors||[]){const r=(data.rooms||[]).find(q=>q.id===door.roomId); if(!r||r.points||door.type==='opening')continue;const x=r.x/50,z=r.y/50,w=r.w/50,d=r.h/50,o=(door.offset||0)/50,width=(door.width||40)/50;let cx,cz,vertical=false;
    if(door.wall==='top'){cx=x+o+width/2;cz=z;}else if(door.wall==='bottom'){cx=x+o+width/2;cz=z+d;}else if(door.wall==='left'){cx=x;cz=z+o+width/2;vertical=true;}else{cx=x+w;cz=z+o+width/2;vertical=true;}
    const panel=new THREE.Mesh(new THREE.BoxGeometry(width,2.0,.055),mat('#936446'));panel.position.set(cx,1.04,cz);panel.rotation.y=vertical?Math.PI/2:0;panel.castShadow=true;world.add(panel);
    const knob=new THREE.Mesh(new THREE.SphereGeometry(.035,12,10),mat('#c5a66c',.25));knob.position.set(cx+(vertical?-.045:width*.34),.98,cz+(vertical?width*.34:-.045));world.add(knob);
  }
  camera.position.set((minX+maxX)/2,1.62,(minZ+maxZ)/2); yaw=Math.PI; pitch=0; camera.rotation.set(pitch,yaw,0); hint.textContent='Plan loaded · use WASD or arrow keys to walk';
}
function enter(){try{layout=JSON.parse(localStorage.getItem('flat302_house_map_state')||'null');}catch{} if(!layout?.rooms){hint.textContent='Open the floor plan once to load its saved layout.';return;} build(layout); overlay.hidden=false; document.body.style.overflow='hidden'; }
function exit(){overlay.hidden=true;document.body.style.overflow='';document.exitPointerLock?.();active=false;keys.clear();}
document.getElementById('btnWalkthrough').addEventListener('click',enter);
document.getElementById('walkExit').addEventListener('click',exit);
canvas.addEventListener('click',()=>canvas.requestPointerLock());
document.addEventListener('pointerlockchange',()=>{active=document.pointerLockElement===canvas;hint.textContent=active?'WASD / arrows to walk · Mouse to look · Esc to pause':'Click the scene to look around';});
document.addEventListener('mousemove',e=>{if(!active)return;yaw-=e.movementX*.0022;pitch=Math.max(-1.25,Math.min(1.25,pitch-e.movementY*.002));camera.rotation.set(pitch,yaw,0);});
document.addEventListener('keydown',e=>{if(['w','a','s','d','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){keys.add(e.key.toLowerCase());if(e.key.startsWith('Arrow'))keys.add(e.key);}});
document.addEventListener('keyup',e=>{keys.delete(e.key.toLowerCase());keys.delete(e.key);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!overlay.hidden)hint.textContent='Click the scene to resume looking around';});
function animate(){requestAnimationFrame(animate);if(!overlay.hidden){const f=new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw)), right=new THREE.Vector3(f.z,0,-f.x);const speed=.055; if(keys.has('w')||keys.has('arrowup'))camera.position.addScaledVector(f,-speed); if(keys.has('s')||keys.has('arrowdown'))camera.position.addScaledVector(f,speed); if(keys.has('a')||keys.has('arrowleft'))camera.position.addScaledVector(right,-speed); if(keys.has('d')||keys.has('arrowright'))camera.position.addScaledVector(right,speed);camera.position.y=1.62;renderer.render(scene,camera);}}
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
animate();
