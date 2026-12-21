import { chromium } from '@playwright/test';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 640, height: 360 } });
await p.goto('http://localhost:4173/?test=1&quality=' + (process.argv[2] || 'medium') + '&missions=0');
await p.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 180000 });
await p.waitForTimeout(3000);
const r = await p.evaluate(() => {
  const g = window.__game; const out = {};
  g.scene.traverse((o) => {
    if (!(o.isMesh || o.isPoints || o.isLine) || !o.visible) return;
    let vis = true; o.traverseAncestors((a) => { if (!a.visible) vis = false; }); if (!vis) return;
    const geo = o.geometry; const n = geo.index ? geo.index.count / 3 : geo.attributes.position.count / 3;
    const inst = o.isInstancedMesh ? o.count : 1;
    const k = (o.name || o.parent?.name || o.type) + (o.isInstancedMesh ? ' [inst ' + Math.round(n) + 'x' + o.count + ' ' + (o.parent?.name||'') + ']' : '');
    out[k] = out[k] || { tris: 0, n: 0, shadow: o.castShadow };
    out[k].tris += n * inst; out[k].n++;
  });
  const arr = Object.entries(out).sort((a, b) => b[1].tris - a[1].tris).slice(0, 30);
  return { info: g.renderer.info.render, top: arr };
});
console.log(JSON.stringify(r.info));
for (const [k, v] of r.top) console.log(String(Math.round(v.tris)).padStart(9), v.n, v.shadow ? 'S' : ' ', k);
await b.close();
