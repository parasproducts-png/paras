/** node scripts/render-ink.mjs [still] — offline 3D render, requires ffmpeg */
import * as THREE from "three";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { rename } from "node:fs/promises";
import sharp from "sharp";
const { sin, cos, PI, min, max, exp } = Math;
const output = "public/images/ink-knot";
const size = 1200, fps = 24, frames = 8 * fps;
const mesh = new THREE.TorusKnotGeometry(2, .69, 640, 144, 2, 3);
const { position, normal, uv } = mesh.attributes;
const pixels = Buffer.alloc(size * size * 4);
const depth = new Float32Array(size * size);
const vertices = Array.from({length: position.count}, () => new Float32Array(6));
const palette = [0x00ddff,0x008bff,0x2822cb,0x8724ee,0xff0086,0xff2050,0xff8411,0xffda26,0xff4185,0x441bcc,0x00ddff].map(n=>[n>>16,n>>8&255,n&255]);
function render(t) {
  depth.fill(-Infinity);
  pixels.fill(0);
  const rot = new THREE.Euler(.27*sin(t), .31*cos(t), -.55+.18*sin(t));
  const p = new THREE.Vector3(), n = new THREE.Vector3();
  for(let i=0;i<vertices.length;i++){
    const v = vertices[i], u = uv.getX(i)*2*PI, a = uv.getY(i)*2*PI;
    p.fromBufferAttribute(position,i).applyEuler(rot);
    n.fromBufferAttribute(normal,i).applyEuler(rot);
    const vein = a+3*u+.6*sin(5*u+t)+t;
    p.addScaledVector(n,.09*sin(vein*3)+.035*cos(vein*5+2*u)+.1*sin(7*u+t));
    v[0]=size*(.5+p.x/7.9);
    v[1]=size*(.5-p.y/7.9);
    v[2]=p.z;
    const band=10*((u+.43*sin(vein)+.11*cos(vein*4)+.075*sin(vein*11+sin(3*u))+.035*cos(vein*23)+t)/(2*PI)+2)%10;
    const index=Math.floor(band), mix=band-index;
    const {x,y,z}=n;
    const diffuse=(.55+.39*y+.27*z-.18*x)*(.83+.13*p.z);
    const gloss=195*exp(-100*(y-.48+.22*x)**2-4*(x+.36)**2)
      +155*exp(-330*(x-.72)**2-4*y*y)+60*(1-Math.abs(z))**4;
    for(let k=0;k<3;k++) v[3+k]=max(0,(palette[index][k]*(1-mix)+palette[index+1][k]*mix)*diffuse*1.3+gloss);
  }
  const ids=mesh.index.array;
  for(let i=0;i<ids.length;i+=3){
    const a=vertices[ids[i]], b=vertices[ids[i+1]], c=vertices[ids[i+2]];
    const bx=b[0]-a[0], by=b[1]-a[1], cx=c[0]-a[0], cy=c[1]-a[1], det=bx*cy-by*cx;
    if(det>=0) continue;
    const right=max(a[0],b[0],c[0]), bottom=max(a[1],b[1],c[1]);
    for(let y=Math.ceil(min(a[1],b[1],c[1]));y<=bottom;y++){
      for(let x=Math.ceil(min(a[0],b[0],c[0]));x<=right;x++){
        const s=((x-a[0])*cy-(y-a[1])*cx)/det, f=((y-a[1])*bx-(x-a[0])*by)/det, w=1-s-f;
        if(s<0||f<0||w<0) continue;
        const j=y*size+x, z=w*a[2]+s*b[2]+f*c[2];
        if(depth[j]>=z) continue;
        depth[j]=z;
        pixels[j*4+3]=255;
        for(let k=3;k<6;k++) pixels[j*4+k-3]=min(255,w*a[k]+s*b[k]+f*c[k]);
      }
    }
  }
}
// Only covered pixels are opaque, including around the openings in the knot.
function frame(t){
  render(t);
  return sharp(pixels,{raw:{width:size,height:size,channels:4}}).resize(600);
}
async function main(){
  await frame(0).webp({quality:92}).toFile(output + "-still.webp");
  if(process.argv.includes("still")) return;
  const ff=spawn("ffmpeg",[
    "-loglevel","error","-y","-f","rawvideo","-pix_fmt","rgba","-s","600x600","-r",String(fps),"-i","-",
    "-c:v","libwebp_anim","-quality","76","-compression_level","4","-loop","0",output+".tmp.webp"
  ],{stdio:["pipe","ignore","inherit"]});
  const done=once(ff,"close");
  for(let i=0;i<frames;i++){
    const rgba=await frame(2*PI*i/frames).raw().toBuffer();
    if(!ff.stdin.write(rgba)) await once(ff.stdin,"drain");
  }
  ff.stdin.end();
  if ((await done)[0]) throw new Error("WebP encoding failed");
  await rename(output+".tmp.webp", output+".webp");
}
await main();
