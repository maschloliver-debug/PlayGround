import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const scene=new THREE.Scene(); scene.background=new THREE.Color(0x62b8ed); scene.fog=new THREE.Fog(0x69baf5,90,190);
const camera=new THREE.PerspectiveCamera(50,innerWidth/innerHeight,.1,300);
const renderer=new THREE.WebGLRenderer({antialias:true}); renderer.setSize(innerWidth,innerHeight); renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.shadowMap.enabled=true; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.12; renderer.outputColorSpace=THREE.SRGBColorSpace; renderer.shadowMap.type=THREE.PCFSoftShadowMap; document.body.prepend(renderer.domElement);
// soft stadium atmosphere
const sunGlow=new THREE.Mesh(new THREE.SphereGeometry(4,20,12),new THREE.MeshBasicMaterial({color:0xfff1bd}));sunGlow.position.set(-58,78,-80);scene.add(sunGlow);
scene.add(new THREE.HemisphereLight(0xffffff,0x287a52,2.2)); const sun=new THREE.DirectionalLight(0xffffff,3); sun.position.set(-30,70,30); sun.castShadow=true; sun.shadow.mapSize.set(1024,1024); sun.shadow.camera.left=sun.shadow.camera.bottom=-70; sun.shadow.camera.right=sun.shadow.camera.top=70; scene.add(sun);

// Procedural lawn texture
const canvas=document.createElement('canvas');canvas.width=canvas.height=256;const ctx=canvas.getContext('2d');ctx.fillStyle='#55a84a';ctx.fillRect(0,0,256,256);for(let i=0;i<800;i++){ctx.fillStyle=i%2?'rgba(255,255,255,.025)':'rgba(12,70,30,.035)';ctx.fillRect(Math.random()*256,Math.random()*256,2+Math.random()*5,2+Math.random()*5)}const grass=new THREE.CanvasTexture(canvas);grass.wrapS=grass.wrapT=THREE.RepeatWrapping;grass.repeat.set(12,20);
const field=new THREE.Mesh(new THREE.BoxGeometry(72,1,120),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.86,map:grass})); field.position.y=-.5; field.receiveShadow=true; scene.add(field);
function line(w,d,x,z,c=0xffffff){const m=new THREE.Mesh(new THREE.BoxGeometry(w,.025,d),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.9}));m.position.set(x,.02,z);scene.add(m)}
line(.35,120,0,0); line(72,.35,0,0); line(72,.35,0,-60); line(72,.35,0,60);
for(let i=-50;i<51;i+=6)line(.12,2,i<-15?i:999,999);
const ringGeo=new THREE.TorusGeometry(8,.25,8,40); const blueRing=new THREE.Mesh(ringGeo,new THREE.MeshBasicMaterial({color:0x57aaff})); blueRing.position.set(0,1,-60); blueRing.rotation.x=Math.PI/2; scene.add(blueRing); const redRing=blueRing.clone(); redRing.material=redRing.material.clone(); redRing.material.color.set(0xff6655); redRing.position.z=60; scene.add(redRing);

// stadium floodlights and crowd atmosphere
for(const side of [-1,1]){for(const z of [-48,48]){const mast=new THREE.Mesh(new THREE.BoxGeometry(.35,22,.35),new THREE.MeshStandardMaterial({color:0x33404d,metalness:.7,roughness:.25}));mast.position.set(side*48,11,z);scene.add(mast);const panel=new THREE.Mesh(new THREE.BoxGeometry(7,3,.5),new THREE.MeshStandardMaterial({color:0xeef7ff,emissive:0xcfeaff,emissiveIntensity:.8}));panel.position.set(side*48,21,z);scene.add(panel)}}
// distant clouds
for(let i=0;i<18;i++){const cloud=new THREE.Group();for(let j=0;j<3;j++){const puffy=new THREE.Mesh(new THREE.SphereGeometry(3+Math.random()*2,10,8),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.55}));puffy.position.set(j*4,Math.random()*1.2,0);cloud.add(puffy)}cloud.position.set(-90+i*11,55+Math.random()*12,-75-Math.random()*30);scene.add(cloud)}
// stadium walls and stands
const wallMat=new THREE.MeshStandardMaterial({color:0xe6e6dc,roughness:.7});
for(const z of [-61,61]){const w=new THREE.Mesh(new THREE.BoxGeometry(74,7,1),wallMat);w.position.set(0,3,z);w.receiveShadow=true;scene.add(w)}
for(const x of [-37,37]){const w=new THREE.Mesh(new THREE.BoxGeometry(1,7,122),wallMat);w.position.set(x,3,0);scene.add(w)}
for(let i=0;i<30;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(36,1,3),new THREE.MeshStandardMaterial({color:i%3===0?0x2678aa:0xf2f2e8}));b.position.set(0,8+i*.45,-65-i*.35);b.rotation.x=-.18;scene.add(b)}

const keys={};addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key===' ')keys[' ']=true});addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false;if(e.key===' ')keys[' ']=false});

document.querySelectorAll('[data-key]').forEach(b=>{const k=b.dataset.key;const set=v=>{keys[k]=v;b.classList.toggle('active',v)};b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);set(true)});b.addEventListener('pointerup',()=>set(false));b.addEventListener('pointercancel',()=>set(false))});

function makeCar(color){const g=new THREE.Group();
const paint=new THREE.MeshPhysicalMaterial({color,metalness:.42,roughness:.24,clearcoat:1,clearcoatRoughness:.12});
const body=new THREE.Mesh(new THREE.BoxGeometry(4.6,1.05,7.2),paint);body.position.set(0,1.25,-.15);body.castShadow=true;g.add(body);
const hood=new THREE.Mesh(new THREE.BoxGeometry(4.2,.45,2.5),paint);hood.position.set(0,1.95,-2.35);hood.rotation.x=-.12;hood.castShadow=true;g.add(hood);
const cabin=new THREE.Mesh(new THREE.BoxGeometry(3.05,1.15,3.15),new THREE.MeshPhysicalMaterial({color:0x10243a,metalness:.25,roughness:.12,transparent:true,opacity:.92}));cabin.position.set(0,2.15,-.15);cabin.castShadow=true;g.add(cabin);
const roof=new THREE.Mesh(new THREE.BoxGeometry(3.2,.16,2.15),paint);roof.position.set(0,2.82,-.15);roof.castShadow=true;g.add(roof);
for(const x of [-2.22,2.22]){const skirt=new THREE.Mesh(new THREE.BoxGeometry(.22,.38,5.8),new THREE.MeshStandardMaterial({color:0x111722,metalness:.5,roughness:.25}));skirt.position.set(x,.62,.15);skirt.castShadow=true;g.add(skirt)}
for(const x of [-2.45,2.45])for(const z of [-2.35,2.35]){const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.82,.82,.68,20),new THREE.MeshStandardMaterial({color:0x090b0d,metalness:.15,roughness:.55}));wheel.rotation.z=Math.PI/2;wheel.position.set(x,.82,z);wheel.castShadow=true;g.add(wheel);const rim=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.71,12),new THREE.MeshStandardMaterial({color:0xdde5ec,metalness:.85,roughness:.18}));rim.rotation.z=Math.PI/2;rim.position.set(x,.82,z);g.add(rim)}
for(const x of [-1.35,1.35]){const head=new THREE.Mesh(new THREE.BoxGeometry(.75,.18,.12),new THREE.MeshBasicMaterial({color:0xdffaff}));head.position.set(x,1.72,-3.78);g.add(head);const tail=new THREE.Mesh(new THREE.BoxGeometry(.75,.22,.12),new THREE.MeshBasicMaterial({color:0xff3b24}));tail.position.set(x,1.45,3.55);g.add(tail)}
const spoiler=new THREE.Group();const wing=new THREE.Mesh(new THREE.BoxGeometry(4.5,.18,.7),paint);wing.position.y=.15;spoiler.add(wing);for(const x of [-1.65,1.65]){const support=new THREE.Mesh(new THREE.BoxGeometry(.16,.75,.16),paint);support.position.set(x,-.3,.05);spoiler.add(support)}spoiler.position.set(0,2.05,3.15);g.add(spoiler);return g}
const car=makeCar(0x1590ff);
const boostFlame=new THREE.Group();
for(const x of [-1.25,1.25]){const flame=new THREE.Mesh(new THREE.ConeGeometry(.38,3.2,12),new THREE.MeshBasicMaterial({color:0xffa52b,transparent:true,opacity:.85}));flame.rotation.x=-Math.PI/2;flame.position.set(x,.75,4.2);boostFlame.add(flame)}
boostFlame.visible=false;car.add(boostFlame);
car.position.set(0,.1,-18);scene.add(car);
const ai=makeCar(0xff5a32);ai.position.set(0,.1,15);scene.add(ai);

const ball=new THREE.Mesh(new THREE.SphereGeometry(2.2,32,20),new THREE.MeshStandardMaterial({color:0xf4f4e8,roughness:.45}));ball.position.set(0,2.2,0);ball.castShadow=true;scene.add(ball);ball.userData.vel=new THREE.Vector3();
// Large glowing goal frames
for(const z of [-60,60]){const goal=new THREE.Group();const mat=new THREE.MeshBasicMaterial({color:z<0?0x168cff:0xff4d32,transparent:true,opacity:.85});for(const x of [-9,9]){const post=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,8,16),mat);post.position.set(x,4,z);goal.add(post)}const bar=new THREE.Mesh(new THREE.BoxGeometry(18.7,.7,.7),mat);bar.position.set(0,8,z);goal.add(bar);scene.add(goal)}
const goalLight=new THREE.PointLight(0xffaa33,0,20);
scene.add(goalLight);

let blue=0,red=0,time=180,playing=false,paused=false,boost=100,last=performance.now(),cooldown=0;
const menu=document.getElementById('menu'),msg=document.getElementById('msg');
document.getElementById('play').onclick=()=>{menu.classList.add('hidden');playing=true;paused=false;resetBall();announce('KICKOFF')};
document.getElementById('pause').onclick=()=>{if(!playing)return;paused=!paused;document.getElementById('pause').textContent=paused?'▶':'Ⅱ'};
function announce(t){msg.textContent=t;msg.classList.add('show');setTimeout(()=>msg.classList.remove('show'),1000)}
function resetBall(){ball.position.set(0,2.2,0);ball.userData.vel.set(0,0,0);car.position.set(0,.1,-18);car.rotation.set(0,0,0);ai.position.set(0,.1,15);ai.rotation.set(0,0,0)}
function goal(team){if(team==='blue')blue++;else red++;document.getElementById(team).textContent=team==='blue'?blue:red;announce(team.toUpperCase()+' GOAL!');resetBall();cooldown=1.2}

function animate(now){requestAnimationFrame(animate);const dt=Math.min((now-last)/1000,.033);last=now;if(!playing||paused){renderer.render(scene,camera);return}
 time-=dt;if(time<=0){time=0;playing=false;announce(blue===red?'DRAW':(blue>red?'BLUE WINS':'RED WINS'))} document.getElementById('timer').textContent=Math.floor(time/60)+':'+String(Math.floor(time%60)).padStart(2,'0');
 if(cooldown>0){cooldown-=dt}else{
 let forward=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0);let turn=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0);let speed=turn;car.rotation.y+=turn*-2.1*dt;const heading=new THREE.Vector3(Math.sin(car.rotation.y),0,Math.cos(car.rotation.y));let drive=forward*14*(keys[' ']&&boost>0?1.55:1);car.position.addScaledVector(heading,drive*dt);if(keys[' ']&&boost>0&&forward){boostFlame.visible=true;boost-=28*dt}else{boostFlame.visible=false;boost}=Math.min(100,boost+5*dt);car.position.x=THREE.MathUtils.clamp(car.position.x,-34,34);car.position.z=THREE.MathUtils.clamp(car.position.z,-58,58);
 ai.rotation.y=Math.atan2(ball.position.x-ai.position.x,ball.position.z-ai.position.z);const ah=new THREE.Vector3(Math.sin(ai.rotation.y),0,Math.cos(ai.rotation.y));ai.position.addScaledVector(ah,10*dt);ai.position.x=THREE.MathUtils.clamp(ai.position.x,-34,34);ai.position.z=THREE.MathUtils.clamp(ai.position.z,-58,58);
 }
 document.getElementById('boostFill').style.width=boost+'%';
 const v=ball.userData.vel;v.y-=16*dt;ball.position.addScaledVector(v,dt);ball.position.y=Math.max(2.2,ball.position.y);if(ball.position.y===2.2)v.y=Math.max(0,v.y);
 ball.position.x=THREE.MathUtils.clamp(ball.position.x,-34.5,34.5);ball.position.z=THREE.MathUtils.clamp(ball.position.z,-58.5,58.5);if(Math.abs(ball.position.x)>=34.5)v.x*=-.75;if(Math.abs(ball.position.z)>=58.5)v.z*=-.75;
 for(const c of [car,ai]){const d=ball.position.distanceTo(c.position);if(d<5){const push=ball.position.clone().sub(c.position).normalize();ball.userData.vel.addScaledVector(push,5);ball.userData.vel.y+=2.5}}
 if(ball.position.z<-59.5&&Math.abs(ball.position.x)<9){goal('red')}if(ball.position.z>59.5&&Math.abs(ball.position.x)<9){goal('blue')}
 ball.rotation.x+=v.z*dt*.3;ball.rotation.z-=v.x*dt*.3;
 const target=car.position.clone().add(new THREE.Vector3(0,8,16).applyAxisAngle(new THREE.Vector3(0,1,0),car.rotation.y));camera.position.lerp(target,1-Math.pow(.001,dt));camera.lookAt(car.position.clone().add(new THREE.Vector3(0,2,-5).applyAxisAngle(new THREE.Vector3(0,1,0),car.rotation.y)));renderer.render(scene,camera)
}
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
camera.position.set(0,12,26);camera.lookAt(0,0,-8);requestAnimationFrame(animate);
