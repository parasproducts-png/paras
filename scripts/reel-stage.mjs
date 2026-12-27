import * as T from "three";
import { RoomEnvironment } from "/room.js";
import { RoundedBoxGeometry } from "/round.js";
const {PI,sin,cos}=Math, tau=PI*2;
const cyan=0x00bdf8, pink=0xff116a, gold=0xffb600, violet=0x6330ee, ink=0x12112b, white=0xf8f5ff;
const colors=[cyan,pink,gold,ink];
const renderer=new T.WebGLRenderer({antialias:true});
renderer.setSize(1600,720);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=T.PCFShadowMap;
const scene=new T.Scene();
const camera=new T.PerspectiveCamera(30,1600/720,.1,80);
camera.setViewOffset(1600,720,-348,0,1600,720);
camera.position.set(0,0,15);
const env=new T.PMREMGenerator(renderer);
scene.environment=env.fromScene(new RoomEnvironment(),.04).texture;
scene.environmentIntensity=.85;
const key=new T.DirectionalLight(0xfff2f5,2.1);
key.position.set(-4,8,6);key.castShadow=true;
key.shadow.mapSize.set(1024,1024);
Object.assign(key.shadow.camera,{left:-6,right:6,bottom:-6,top:6});
key.shadow.normalBias=.025;
scene.add(key);
const rim=new T.DirectionalLight(0x93dfff,2.8);
rim.position.set(4,3,-4);scene.add(rim);
function texture(w,h,draw){
  const canvas=document.createElement("canvas");
  canvas.width=w;canvas.height=h;
  draw(canvas.getContext("2d"),w,h);
  const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
  return tex;
}
const light=location.search==="?light";
scene.background=texture(1600,720,(ctx,w,h)=>{
  const g=ctx.createRadialGradient(1130,260,15,1130,320,860);
  g.addColorStop(0,light?"#fff7fc":"#534391");g.addColorStop(.5,light?"#ded6ff":"#292153");g.addColorStop(1,light?"#f8f6ff":"#0d0a24");
  ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  const g2=ctx.createRadialGradient(1450,520,20,1450,520,540);
  g2.addColorStop(0,light?"#00c4f548":"#009ed03f");g2.addColorStop(1,"#009ed000");
  ctx.fillStyle=g2;ctx.fillRect(0,0,w,h);
});
let root,steps=[];
function group(parent,x=0,y=0,z=0){
  const part=new T.Group();parent.add(part);part.position.set(x,y,z);return part;
}
function material(color,metalness=.05,roughness=.26){
  return new T.MeshStandardMaterial({color,roughness,metalness});
}
function mesh(parent,geom,surface,x=0,y=0,z=0){
  const part=new T.Mesh(geom,surface.isMaterial?surface:material(surface));
  part.castShadow=part.receiveShadow=true;
  part.position.set(x,y,z);parent.add(part);return part;
}
const chrome=()=>material(0xe0def0,.95,.19);
const box=(p,x,y,z,w,h,d,col,r=.055)=>mesh(p,new RoundedBoxGeometry(w,h,d,3,r),col,x,y,z);
const cylinder=(p,x,y,z,r,h,col)=>mesh(p,new T.CylinderGeometry(r,r,h,80),col,x,y,z);
const ring=(p,x,y,z,r,t,col)=>mesh(p,new T.TorusGeometry(r,t,20,100),col,x,y,z);
const ball=(p,x,y,z,r,col)=>mesh(p,new T.SphereGeometry(r,48,32),col,x,y,z);
function decal(p,x,y,z,w,h,tex){
  const m=material(white,0,.44);m.map=tex;
  return mesh(p,new T.PlaneGeometry(w,h),m,x,y,z);
}
function hex(col){return "#"+col.toString(16).padStart(6,"0")}
function shadow(){
  const tex=texture(128,128,ctx=>{
    const g=ctx.createRadialGradient(64,64,0,64,64,64);
    g.addColorStop(0,light?"#35127f55":"#030015a0");g.addColorStop(1,"#03001500");
    ctx.fillStyle=g;ctx.fillRect(0,0,128,128);
  });
  const m=new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false});
  const plane=mesh(scene,new T.PlaneGeometry(7.8,1.2),m,0,-3.05,-1.7);
  plane.castShadow=false;
}
shadow();
function can(p,x,y,z,r,col,open=false){
  const g=group(p,x,y,z);
  cylinder(g,0,0,0,r,r*1.26,material(col,.2,.21));
  for(const sign of [-1,1]){
    cylinder(g,0,sign*r*.61,0,1.022*r,.105*r,chrome());
    ring(g,0,sign*r*.663,0,.96*r,.042*r,chrome()).rotation.x=PI/2;
  }
  if(!open)cylinder(g,0,.67*r,0,.85*r,.02,material(col,.16,.3));
  const tex=texture(640,256,(ctx,w,h)=>{
    ctx.fillStyle=hex(col);ctx.fillRect(0,0,w,h);
    ctx.fillStyle=col===gold?"#16132b":"#fff";
    ctx.textAlign="center";ctx.font="bold 126px Arial";ctx.fillText("PARAS",320,134);
    ctx.font="bold 42px Arial";ctx.fillText("P R O D U C T S",320,204);
  });
  const mat=material(white,.18,.27);mat.map=tex;
  mesh(g,new T.CylinderGeometry(r+.008,r+.008,.56*r,64,1,true,-.7,1.4),mat);
  return g;
}
function inkPool(g,r,col){
  const geom=new T.PlaneGeometry(1,1,120,72);
  const pos=geom.attributes.position;
  const mat=material(col,.13,.12);mat.side=T.DoubleSide;
  mesh(g,geom,mat);
  steps.push(a=>{
    for(let j=0;j<=72;j++)for(let i=0;i<=120;i++){
      const b=tau*i/120, q=.002+.916*j/72;
      const wave=sin(q*14-3*b+2*a)*.045+sin(20*q-5*b+a)*.012;
      pos.setXYZ(j*121+i,r*q*cos(b),r*(.71+wave*q+.14*(1-q)**4),r*q*sin(b));
    }
    pos.needsUpdate=true;geom.computeVertexNormals();
  });
}
function kitchen(){
  const deck=group(root,.25,-1.26,-.7);
  deck.rotation.x=-.15;
  const shades=[cyan,0x005ade,violet,0xa02ed1,pink,0xff4630,gold];
  shades.forEach((col,i)=>{
    const leaf=group(deck,0,0,-.105*i);
    box(leaf,0,2.5,0,1.02,5.3,.09,white,.04);
    for(let j=0;j<5;j++)box(leaf,0,4.62-j*.83,.052,.90,.79,.018,material(new T.Color(col).lerp(new T.Color(white),j*j*.037)),.01);
    steps.push(a=>leaf.rotation.z=(i-4)*(.257+.055*sin(a))-.2);
  });
  const tin=can(root,-1.33,-1.18,1.05,1.58,pink,true);
  tin.rotation.x=.38;inkPool(tin,1.58,pink);
  const drop=ball(root,-1.38,.95,1.1,.38,material(pink,.22,.09));
  drop.scale.y=1.3;
  steps.push(a=>{drop.position.y=.9+.32*cos(a*2);tin.rotation.y=.19*sin(a);});
  root.scale.setScalar(.80);
}
function products(){
  colors.forEach((col,i)=>{
    const g=can(root,(i%2?1:-1)*1.38,i<2?1.13:-1.13,i<2?-.35:.45,1.25,col);
    g.rotation.x=.24;
    steps.push(a=>{g.rotation.y=.32*sin(a+i);g.position.y=(i<2?1.13:-1.13)+.13*cos(a+i);});
  });
  root.rotation.z=-.16;
  root.scale.setScalar(.94);
}
function chain(){
  [cyan,pink,gold].forEach((col,i)=>{
    const loop=ring(root,(i-1)*2,0,0,1.36,.34,material(col,.42,.17));
    steps.push(a=>{loop.rotation.x=(i===1?1.09:-.36)+.27*sin(a);loop.rotation.y=.29*cos(a);});
  });
  root.rotation.z=.46;
}
function printTexture(col,title,sub){
  return texture(480,640,(ctx,w,h)=>{
    ctx.fillStyle=hex(col);ctx.fillRect(0,0,w,h);
    ctx.fillStyle="#ffffff";ctx.font="bold 32px Arial";ctx.fillText("PARAS",32,55);
    for(let i=0;i<3;i++){
      ctx.fillStyle=hex([gold,pink,cyan][i]);ctx.beginPath();ctx.arc(110+i*146,259,115,0,tau);ctx.fill();
      ctx.fillStyle=hex(ink);ctx.beginPath();ctx.arc(130+i*146,272,55,0,tau);ctx.fill();
    }
    ctx.fillStyle="#ffffff";ctx.font="bold 74px Arial";ctx.fillText(title,28,511,424);
    ctx.font="28px Arial";ctx.fillText(sub,32,567);
  });
}
function books(){
  root.scale.setScalar(.9);
  [violet,ink,0xa50850].forEach((col,i)=>{
    const g=group(root,(i-1)*1.85,i===1?0:-.26,i===1?.9:-.4);
    box(g,0,0,0,3.07,4.1,.34,white,.04);
    box(g,-1.52,0,0,.13,4.16,.44,col);
    box(g,0,0,.19,3.13,4.15,.05,col);
    decal(g,0,0,.221,3.1,4.13,printTexture(col,["MEDIA","INKS","GUIDES"][i],"TECHNICAL SERIES"));
    steps.push(a=>{g.rotation.y=-.38+.23*sin(a+i);g.rotation.z=(1-i)*(.28+.105*cos(a));g.position.y=(i===1?0:-.26)+.18*cos(a+i);});
  });
}
function events(){
  const tag=group(root,0,-.32,0);
  box(tag,0,0,0,3.54,4.72,.19,chrome(),.095);
  decal(tag,0,0,.101,3.42,4.56,printTexture(violet,"VISITOR","PRINT EXHIBITION"));
  box(tag,0,2,.108,.98,.16,.08,ink);
  ring(tag,0,2.39,.12,.39,.083,chrome()).rotation.y=1.2;
  [-1,1].forEach((s,i)=>{box(tag,s*.8,4.65,0,.52,4.6,.16,[cyan,pink][i]).rotation.z=-s*.37;});
  steps.push(a=>{tag.rotation.z=.2*sin(a);tag.rotation.y=.43*cos(a);tag.position.x=.52*sin(a);});
}
function contact(){
  const g=group(root,0,-.9,0);
  box(g,0,0,-.39,5.6,3.4,.24,violet);
  const letter=group(g,0,1,0);
  box(letter,0,0,0,4.84,3.42,.12,white);
  for(let i=0;i<4;i++)box(letter,-.36,.34-i*.32,.07,3.26,.095,.04,0x7974a6);
  colors.forEach((c,i)=>box(letter,-1.77+i*.47,1.02,.075,.36,.36,.06,c));
  steps.push(a=>letter.position.y=1.2+.68*sin(a));
  function fold(coords,z,col){
    const shape=new T.Shape(coords.map(([x,y])=>new T.Vector2(x,y)));
    mesh(g,new T.ExtrudeGeometry(shape,{depth:.08,bevelThickness:.025,bevelSize:.025,bevelSegments:3}),col,0,0,z);
  }
  fold([[-2.8,-1.7],[-2.8,1.7],[0,-.06],[2.8,1.7],[2.8,-1.7]],.25,cyan);
  fold([[-2.8,-1.7],[0,.2],[2.8,-1.7]],.42,0x215dda);
  const seal=cylinder(g,0,-.18,.65,.48,.2,material(gold,.46));seal.rotation.x=PI/2;
  g.rotation.z=-.12;
}

// The web moves between a pair of drums. Their angular velocities follow the web.
function roller(g,x,y,r,len,col){
  const pivot=group(g,x,y,0);
  const part=group(pivot);
  part.rotation.x=PI/2;
  cylinder(part,0,0,0,r,len,material(col,.22,.23));
  for(const sign of [-1,1]){
    const end=sign*len/2;
    cylinder(part,0,end,0,r*1.02,.13,chrome());
    cylinder(part,0,end+sign*.09,0,r*.86,.09,material(ink,.52));
    cylinder(part,0,end+sign*.15,0,r*.65,.12,chrome());
    cylinder(part,0,end+sign*.30,0,r*.29,.43,material(0x404264,.6));
    for(let i=0;i<6;i++)cylinder(part,cos(i*PI/3)*r*.49,end+sign*.225,sin(i*PI/3)*r*.49,r*.07,.04,ink);
  }
  return pivot;
}
function web(p,width,length,colored=true){
  const tex=texture(1024,512,(ctx,w,h)=>{
    ctx.fillStyle="#faf8ff";ctx.fillRect(0,0,w,h);
    if(!colored)return;
    for(let i=0;i<8;i++){
      ctx.fillStyle=hex(colors[i%4]);ctx.fillRect(i*128+5,34,118,384);
      ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(i*128+64,126,37,0,tau);ctx.fill();
      ctx.fillStyle=hex(ink);ctx.fillRect(i*128+5,443,85,10);
      ctx.fillRect(i*128+5,465,55,6);
    }
  });
  tex.wrapS=T.RepeatWrapping;tex.repeat.x=length/(tau*.79);
  steps.push(a=>tex.offset.x=-a/tau);
  const mat=material(white,.03,.38);mat.map=tex;mat.side=T.DoubleSide;
  const paper=mesh(p,new T.PlaneGeometry(length,width),mat);
  paper.rotation.x=-PI/2;
  return paper;
}
function processScene(name){
  if(name==="liquid"){
    root.scale.setScalar(.88);
    const tin=can(root,0,-1.35,0,2.06,cyan,true);
    tin.rotation.x=.39;
    inkPool(tin,2.06,cyan);
    const nozzle=group(root,0,2.95,0);
    cylinder(nozzle,0,0,0,.69,1.6,chrome());
    cylinder(nozzle,0,-.76,0,.47,.7,material(0x354672,.55));
    cylinder(nozzle,0,-1.14,0,.43,.14,chrome());
    const bead=ball(root,0,1,0,.35,material(cyan,.27,.1));
    steps.push(a=>{
      const t=(a/PI)%1;
      bead.position.y=1.79-2.4*t*t;
      bead.scale.setScalar(.42+.61*sin(t*PI));bead.scale.y*=1.65;
      tin.rotation.y=.27*sin(a);
    });
    return;
  }
  if(name==="specialty"){
    root.scale.setScalar(.88);
    const goldInk=material(0xffae17,.87,.165);
    const loop=mesh(root,new T.TorusKnotGeometry(1.84,.65,300,60,2,3),goldInk);
    steps.push(a=>loop.rotation.set(.35*sin(a),a,.34));
    for(let i=0;i<6;i++){
      const drop=ball(root,0,0,0,.11+.045*(i%3),i%2?chrome():goldInk);
      steps.push(a=>drop.position.set(3.18*cos(i+a),2.9*sin(i+a),1.2*cos(a+i)));
    }
    return;
  }
  if(name==="media"||name==="coatings"){
    const rolls=group(root);
    rolls.rotation.set(.25,-.55,.18);
    const lam=name==="coatings";
    for(let i=0;i<3;i++){
      const g=group(rolls,0,(i-1)*1.25,0);
      const mat=material([cyan,white,pink][i],lam?.4:.08,.22);mat.side=T.DoubleSide;
      const geometry=new T.PlaneGeometry(5.8,3.5,96,2);
      const pos=geometry.attributes.position;
      mesh(g,geometry,mat);
      steps.push(a=>{
        for(let j=0;j<pos.count;j++){
          const u=geometry.attributes.uv.getX(j);
          const h=(lam?1-u:1)*(.97+.26*cos(a));
          pos.setXYZ(j,5.8*(u-.5),.38*sin(tau*u-a)+(i-1)*(h-1.25),3.5*(geometry.attributes.uv.getY(j)-.5));
        }
        pos.needsUpdate=true;geometry.computeVertexNormals();
      });
    }
    if(lam){
      for(const sign of [-1,1]){
        const drum=roller(rolls,2.95,.66*sign,.63,3.6,0xdad9ff);
        steps.push(a=>drum.rotation.z=sign*a);
      }
      rolls.scale.setScalar(.84);
    }else{
      const spool=roller(rolls,-2.6,0,1.32,3.6,white);
      steps.push(a=>spool.rotation.z=a);
      rolls.position.x=.42;rolls.scale.setScalar(.89);
    }
    return;
  }
  if(name==="pressroom"){
    const unit=group(root);
    unit.rotation.set(.46,-.91,.28);
    for(let i=0;i<3;i++){
      const pivot=roller(unit,0,(i-1)*1.76,.76,5.8,[ink,cyan,0x8992ba][i]);
      steps.push(a=>{pivot.rotation.z=(i%2?1:-1)*a;pivot.position.y=(i-1)*(1.77+.23*sin(a));});
    }
    root.scale.setScalar(.83);
    return;
  }
  const press=group(root);
  press.rotation.set(.44,-.53,-.13);
  const uv=name==="uv";
  const about=name==="about";
  const channels=about?colors:uv?[violet]:[cyan,pink,gold];
  for(let i=0;i<channels.length;i++){
    const x=(i-(channels.length-1)/2)*1.7-(uv?1.3:0);
    for(const sign of [1,-1]){
      const drum=roller(press,x,.81*sign,.79,3.3,sign>0?channels[i]:0x454568);
      steps.push(a=>drum.rotation.z=sign*a);
    }
  }
  web(press,3.24,8.2);
  if(uv){
    box(press,1.36,1.6,0,1.6,.8,3.9,material(ink,.4),.12);
    box(press,1.36,1.18,0,1.46,.13,3.65,new T.MeshBasicMaterial({color:0xe3baff}));
    const lamp=new T.PointLight(0x8623ff,12,4);
    lamp.position.set(1.33,.6,.9);press.add(lamp);
    const beam=material(violet);beam.transparent=true;beam.opacity=.38;beam.depthWrite=false;
    box(press,1.36,.59,0,1.45,1.16,3.62,beam);
    steps.push(a=>{lamp.intensity=13+5*sin(3*a);beam.opacity=.3+.06*sin(3*a);});
  }
  if(about){
    for(const sign of [-1,1])box(press,0,-1.55,sign*1.95,7.4,.48,.29,chrome());
  }
  root.scale.setScalar(about?.74:.8);
  steps.push(a=>press.rotation.y=-.54-.14*sin(a));
}

export function setup(name){
  if(root){
    root.traverse(p=>{p.geometry?.dispose();p.material?.map?.dispose();p.material?.dispose()});
    scene.remove(root);
  }
  root=group(scene);steps=[];
  const create={kitchen,products,partners:chain,resources:books,events,contact}[name];
  if(create)create();else processScene(name);
}
export function render(t){
  const a=t*tau;
  root.rotation.y=.28*sin(a);
  root.rotation.x=.09+.09*cos(a);
  root.position.y=.105*sin(2*a);
  steps.forEach(fn=>fn(a));
  renderer.render(scene,camera);
  return renderer.domElement.toDataURL("image/jpeg",.96).split(",")[1];
}

