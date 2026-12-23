// Run node scripts/render-reels.mjs [scene names] with FFmpeg on PATH.
// Compose the 960 x 480 artwork on the right of a panoramic stage.
import sharp from "sharp";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdirSync } from "node:fs";

const out = "public/reels";
mkdirSync(out, {recursive:true});
const c="#00c4f5", m="#ff267d", y="#ffca26", v="#8558f4", k="#161736", paper="#f0f4ff";
const inks=[c,m,y,v];
const {sin,cos,PI}=Math;
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
const rect=(x,y,w,h,fill,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const dot=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const path=(d,fill,stroke="none",width=0)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const group=(x,y,a,body,scale=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${scale})">${body}</g>`;
const shade="url(#shade)", steel="url(#steel)";
const drop=path("M0 -33 Q24 -4 24 9 A24 24 0 1 1 -24 9 Q-24 -4 0 -33",paper);
const check=path("M-22 0 -6 16 24 -17","none",k,10);
function can(col){
  return rect(-73,-74,146,156,col,13)+rect(-73,-74,146,156,shade,13)
    +rect(-76,-81,152,16,steel,7)+rect(-76,72,152,13,steel,6)
    +drop+rect(-37,46,74,5,paper,2);
}
function sheet(col){
  return rect(-83,-111,166,222,paper,10)+rect(-65,-90,130,67,col,4)
    +repeat(5,i=>rect(-63,-4+18*i,i===4?72:124,5,"#989bb4",2))
    +repeat(4,i=>rect(-63+i*21,83,19,11,inks[i]));
}
function carton(col){
  return path("M-70 -45 0 -78 70 -45 70 44 0 80 -70 44Z",col)
    +path("M-70 -45 0 -10 70 -45 0 -78Z","#ffffff66")
    +path("M0 -10 70 -45 70 44 0 80Z","#08153155")
    +path("M-44 -57 26 -23 26 12 44 3 44 -32 -26 -66Z",paper);
}
const scenes = {
  products(t,a){
    return repeat(4,i=>{
      const f=(1+cos(a-i*PI/2))/2;
      return group(183+i*198,198-26*f,0,can(inks[i]),.78+.32*f);
    })+rect(93,303,774,4,"#525575",2)+rect(391-298*cos(a),300,178,10,paper,5);
  },
  kitchen(t,a){
    const fan=repeat(7,i=>group(320,295,(i-3)*(15+4*sin(a)),rect(-34,-234,68,260,paper,9)
      +repeat(4,j=>rect(-28,-226+j*46,56,43,[c,"#278eff",v,m,"#ff563c","#ff892d",y][i],3))
      +dot(0,0,10,k)));
    const offset=27*(1-cos(a));
    return fan+group(687,188,0,rect(-102,-115,204,230,paper,12)
      +rect(-87,-98,87,158,m)+rect(0,-98,87,158,`rgb(252,${Math.round(53+offset)},138)`)
      +rect(-85,78,112,8,k,3)+dot(74,82,10,m))
      +rect(584,182+75*sin(a),206,4,"#fff",2);
  },
  partners(t,a){
    return repeat(3,i=>group(250+i*230,175+12*sin(a+2*i),0,carton(inks[i]),1.22))
      +rect(105,290,750,18,steel,9)+repeat(15,i=>dot(129+i*50,299,5,k))
      +group(190+580*t,299,0,dot(0,0,35,paper)+check, .9*sin(PI*t));
  },
  resources(t,a){
    return repeat(3,i=>group(315+i*165,187-12*cos(a+i), (i-1)*(11+6*sin(a)),sheet(inks[i])))
      +group(677,241+14*sin(a),0,dot(0,0,54,c)+path("M0 -30V16 M-20 -1 0 19 20 -1 M-24 31H24","none",k,9));
  },
  events(t,a){
    return group(412,180,-5,rect(-175,-125,350,254,paper,18)+rect(-175,-125,350,63,m,16)
      +rect(-175,-92,350,32,m)+repeat(5,i=>rect(-135+i*64,-148,15,48,steel,7))
      +repeat(21,i=>dot(-136+i%7*45,-21+Math.floor(i/7)*56,12,"#c2c9e0"))
      +dot(44,35,27,y)+group(44,35,0,check,.57))
      +group(662,215+12*sin(a),9*cos(a),rect(-75,-95,150,198,c,13)
      +rect(-23,-81,46,10,k,5)+dot(0,-22,29,paper)+rect(-41,14,82,32,paper,15)
      +rect(-50,65,100,7,k,3));
  },
  contact(t,a){
    return group(480,205+7*sin(a),0,path("M-184 -42 0 -171 184 -42 184 122 -184 122Z","#363978")
      +group(0,5+57*sin(a),0,sheet(m),1.2)
      +path("M-184 -42 0 59 184 -42 184 122 -184 122Z",c)
      +path("M-184 122 0 11 184 122Z","#4696fe")
      +group(151,72,0,dot(0,0,48,y)+check,1+.07*cos(a)))
      +repeat(3,i=>rect(113+28*cos(a+i),158+i*34,120-i*20,7,inks[i],4));
  },
};
const processColors={
  about:[c,m,y,k], offset:[c,m,y,k], liquid:[c,v], uv:[v,m], specialty:[y,"#adb8dd"],
  media:[c,m], pressroom:["#536594","#909db2"], coatings:["#69d9e5","#e2f3ff"]
};
function press(name,t,a){
  const colors=processColors[name];
  const film=name==="liquid"||name==="coatings";
  const roll=(color,angle)=>dot(0,0,74,color)+dot(0,0,63,steel)+dot(0,0,52,color)
    +group(0,0,angle,repeat(6,i=>dot(35*cos(i*PI/3),35*sin(i*PI/3),6,"#11173799")))
    +dot(0,0,19,steel)+dot(0,0,9,k);
  const start=480-94*(colors.length-1);
  const track=rect(-940,238,1920,46,film?"#aacfea":paper)
    +repeat(30,i=>rect((i-12)*81-81*colors.length*(1-t),245,69,32,colors[i%colors.length],3));
  const web=name==="about" ? repeat(6,i=>group(170*i-32,313,0,roll("#525475",360*t),.39)) : "";
  let extras="";
  if(name==="uv") extras=rect(680,123,118,41,steel,8)+path("M690 164H788L830 238H648Z","#ab63ff99")+rect(690,158,98,9,"#f4dfff");
  if(name==="liquid") extras=repeat(2,i=>group(start+i*188,55+10*sin(a+i),0,drop,.65));
  if(name==="media") extras=group(161,179,0,roll(paper,360*t),1.36)+group(788,179,0,roll(paper,360*t),1.36);
  if(name==="coatings") extras=path("M610 238 790 26 845 26 664 238Z","#bdecff99")+group(794,92,0,roll(paper,-360*t),.8);
  if(name==="specialty") extras=repeat(6,i=>group(i%2?728+i*15:250-i*24,86+i*24,0,path("M0 -24 Q3 -3 20 0 Q3 3 0 24 Q-3 3 -20 0 Q-3 -3 0 -24",y),.7+.3*cos(a+i)));
  if(name==="pressroom") extras=repeat(2,i=>group(210+i*540,182,0,roll("#384162",-360*t),.75));
  return track+web+extras+colors.map((col,i)=>group(start+188*i,164,0,roll(col,-360*t))).join("");
}
for(const name in processColors) scenes[name]=(t,a)=>press(name,t,a);

const svg = (scene,t)=>Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="600">
<defs>
<linearGradient id="steel"><stop stop-color="#8186a1"/><stop offset=".35" stop-color="#fff"/><stop offset=".72" stop-color="#bcc4df"/><stop offset="1" stop-color="#777998"/></linearGradient>
<linearGradient id="shade"><stop stop-color="#060a2d" stop-opacity=".4"/><stop offset=".25" stop-color="#fff" stop-opacity=".16"/><stop offset=".6" stop-opacity="0"/><stop offset="1" stop-color="#000020" stop-opacity=".45"/></linearGradient>
<radialGradient id="sky" cx=".74" cy=".45" r=".65"><stop stop-color="#442593"/><stop offset="1" stop-color="#100d28"/></radialGradient>
<pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="1.55" fill="#818abb" opacity=".3"/></pattern>
</defs>
${rect(0,0,1920,600,"url(#sky)")+rect(0,0,1920,600,"url(#grid)")}
${group(940,120,0,scene(t,t*2*PI))}</svg>`);

async function render(name){
  const scene=scenes[name];
  await sharp(svg(scene,0)).webp({quality:90}).toFile(out+"/"+name+".webp");
  const ff=spawn("ffmpeg",["-loglevel","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s","1920x600","-r","24","-i","-","-c:v","libx264","-preset","veryfast","-crf","18","-pix_fmt","yuv420p","-movflags","+faststart",out+"/"+name+".mp4"],{stdio:["pipe","ignore","inherit"]});
  const done=once(ff,"close");
  for(let i=0;i<144;i++){
    const buf=await sharp(svg(scene,i/144)).removeAlpha().raw().toBuffer();
    if(!ff.stdin.write(buf)) await once(ff.stdin,"drain");
  }
  ff.stdin.end();
  if((await done)[0]) throw new Error("Failed to encode "+name);
  console.log(name);
}
const names=process.argv.slice(2);
for(const name of names.length?names:Object.keys(scenes)) await render(name);

