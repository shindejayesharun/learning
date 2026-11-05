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
const materials = { wall: mat('#f0e9dc'), floor: mat('#bba98d'), trim: mat('#fffaf1'), glass: new THREE.MeshStandardMaterial({color:'#96d7e8', roughness:.18, metalness:.12, transparent:true, opacity:.62}) };
function box(parent, x,y,z,w,h,d, material, cast=true) { const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material); mesh.position.set(x+w/2,y+h/2,z+d/2); mesh.castShadow=cast; mesh.receiveShadow=true; parent.add(mesh); return mesh; }
function roomShape(r) { if (r.points?.length) return r.points.map(([x,z])=>[x/50,z/50]); const x=r.x/50,z=r.y/50,w=r.w/50,h=r.h/50; return [[x,z],[x+w,z],[x+w,z+h],[x,z+h]]; }
function build(data) {
  world.clear(); layout=data; const shapes=(data.rooms||[]).map(roomShape); const pts=shapes.flat();
  const minX=Math.min(...pts.map(p=>p[0])), maxX=Math.max(...pts.map(p=>p[0])), minZ=Math.min(...pts.map(p=>p[1])), maxZ=Math.max(...pts.map(p=>p[1]));
  const floorGeo=new THREE.PlaneGeometry(maxX-minX+3,maxZ-minZ+3); const ground=new THREE.Mesh(floorGeo,mat('#9ca3a2')); ground.rotation.x=-Math.PI/2; ground.position.set((minX+maxX)/2,-.06,(minZ+maxZ)/2); ground.receiveShadow=true; world.add(ground);
  const h=2.65, wallT=.11;
  for(const room of data.rooms||[]) {
    const poly=roomShape(room); const shape=new THREE.Shape(); shape.moveTo(poly[0][0],poly[0][1]); poly.slice(1).forEach(p=>shape.lineTo(p[0],p[1])); shape.closePath();
    const geom=new THREE.ShapeGeometry(shape); const floor=new THREE.Mesh(geom,mat(room.kind==='balcony'?'#b8d5cb':'#d9cbb6')); floor.rotation.x=-Math.PI/2; floor.position.y=.005; floor.receiveShadow=true; world.add(floor);
    for(let i=0;i<poly.length;i++){ const a=poly[i],b=poly[(i+1)%poly.length]; const dx=b[0]-a[0], dz=b[1]-a[1], len=Math.hypot(dx,dz); const wall=new THREE.Mesh(new THREE.BoxGeometry(len,h,wallT),materials.wall); wall.position.set((a[0]+b[0])/2,h/2,(a[1]+b[1])/2); wall.rotation.y=-Math.atan2(dz,dx); wall.castShadow=true; wall.receiveShadow=true; world.add(wall); }
    const center=poly.reduce((p,c)=>[p[0]+c[0]/poly.length,p[1]+c[1]/poly.length],[0,0]);
    const label=document.createElement('canvas'); label.width=512; label.height=96; const ctx=label.getContext('2d'); ctx.fillStyle='#ffffff'; ctx.font='bold 42px Arial'; ctx.textAlign='center'; ctx.fillText(room.name,256,60); const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(label),transparent:true,depthTest:false})); sprite.position.set(center[0],2.85,center[1]); sprite.scale.set(3.2,.6,1); world.add(sprite);
  }
  for(const item of data.items||[]) { const r=(data.rooms||[]).find(q=>q.id===item.roomId); if(!r)continue; const x=item.x/50,z=item.y/50,w=Math.max(.12,item.w/50),d=Math.max(.12,item.h/50); let height=.72;
    if(/bed/i.test(item.name)) height=.48; if(/wardrobe|kapat|rack|fridge/i.test(item.name)) height=1.8; if(/desk|table|stove|sink/i.test(item.name)) height=.9; if(/tent/i.test(item.name)) height=1.1;
    const furniture=box(world,x,.01,z,w,height,d,mat(item.color||'#b77949')); furniture.userData.name=item.name;
    if(/bed/i.test(item.name)){ box(world,x,.49,z,w,.08,d*.2,mat('#fff7e8')); }
    if(/mandir|devara/i.test(item.name)){ box(world,x,.75,z,w,.8,d,mat('#b87931')); }
  }
  // Doors are shown as warm wood panels at their attached wall positions; the walkthrough remains open for easy navigation.
  for(const door of data.doors||[]){const r=(data.rooms||[]).find(q=>q.id===door.roomId); if(!r||r.points)continue;const x=r.x/50,z=r.y/50,w=r.w/50,d=r.h/50,o=(door.offset||0)/50,th=.055;let px=x,pz=z;
    if(door.wall==='top'){px+=o;pz=z;}else if(door.wall==='bottom'){px+=o;pz+=d;}else if(door.wall==='left'){px=x;pz+=o;}else{px+=w;pz+=o;}
    const panel=box(world,px,.02,pz,.72,2.05,.08,mat('#936446'));panel.rotation.y=(door.wall==='left'||door.wall==='right')?Math.PI/2:0;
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
