// Offline renderer. Run with Node, three, Playwright, Chrome and FFmpeg.
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { readFile, mkdir, rename } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import sharp from "sharp";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const pkg = dirname(require.resolve("three"));
const out = "public/reels";
const names = ["kitchen","products","partners","resources","events","contact","about","offset","liquid","uv","specialty","media","pressroom","coatings"];
const requested = process.argv.slice(2).filter(x=>names.includes(x));
const light = process.argv.includes("--light");
const still = process.argv.includes("--still");
const browser = await chromium.launch({channel:"chrome",headless:true});
await mkdir(out,{recursive:true});
try {
  const page = await browser.newPage();
  page.on("pageerror", e=>console.error(e));
  await page.route("**/*",async route=>{
    const path = new URL(route.request().url()).pathname;
    if(path==="/") return route.fulfill({contentType:"text/html",body:'<script type="importmap">{"imports":{"three":"/three.module.js"}}</script>'});
    const local = {
      "/stage.js": "scripts/reel-stage.mjs",
      "/three.module.js":resolve(pkg,"three.module.js"),
      "/three.core.js":resolve(pkg,"three.core.js"),
      "/room.js":resolve(pkg,"../examples/jsm/environments/RoomEnvironment.js"),
      "/round.js":resolve(pkg,"../examples/jsm/geometries/RoundedBoxGeometry.js"),
    }[path];
    if(!local) return route.abort();
    return route.fulfill({contentType:"application/javascript",body:await readFile(local)});
  });
  await page.goto(light ? "http://localhost/?light" : "http://localhost/");
  await page.evaluate(async()=>{window.stage=await import('/stage.js')});
  for (const name of requested.length ? requested : names) {
    await page.evaluate(n=>window.stage.setup(n),name);
    const target=out+"/"+name+(light?"-light":"");
    const frame=async i=>Buffer.from(await page.evaluate(i=>window.stage.render(i/144),i),"base64");
    const first=await frame(0);
    if(still) {
      await sharp(first).resize(600).jpeg({quality:90}).toFile("check-"+name+".jpg");
      continue;
    }
    const ff=spawn("ffmpeg",["-loglevel","error","-y","-f","image2pipe","-framerate","24","-vcodec","mjpeg","-i","-","-c:v","libx264","-threads","4","-preset","veryfast","-crf","17","-pix_fmt","yuv420p","-movflags","+faststart",target+".tmp.mp4"],{stdio:["pipe","ignore","inherit"]});
    const done=once(ff,"close");
    for(let i=0;i<144;i++) {
      if(!ff.stdin.write(i ? await frame(i) : first)) await once(ff.stdin,"drain");
    }
    ff.stdin.end();
    if((await done)[0]) throw new Error("Encoding failed for "+name);
    await rename(target+".tmp.mp4",target+".mp4");
    await sharp(first).webp({quality:92}).toFile(target+".webp");
    console.log(name);
  }
} finally { await browser.close(); }

