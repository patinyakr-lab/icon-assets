// ทำรูปแถบล่างของ LINE OA powerpump45 (พนักงาน · ผู้จัดการและผู้ช่วย · เจ้าของ)
// วิธีใช้ (ต้องมี node, npm, playwright + chromium และต่อเน็ตเพื่อโหลดฟอนต์ Anuphan):  node tools/build-pp45-bar.js
// ผล: pp45/bar-<ตำแหน่ง>.png ขนาด 2500×1080 (ไลน์รับไม่เกิน 1 MB)
// ตำแหน่งปุ่มต้องตรงกับ brAreas_ ใน src/pp-bar.gs ของ powerpump45-line-oa: เปลี่ยนที่นี่ ต้องเปลี่ยนที่นั่นด้วย
'use strict';
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const VER = JSON.parse(fs.readFileSync(path.join(ROOT, 'icons.json'), 'utf8')).tabler_version;
const W = 2500, H = 1080, PAD = 40, GAP = 30, BTN_H = 750, STRIP_Y = 820, FIRST = 1.35;   // ปุ่มแรกกว้างกว่าปุ่มอื่น 1.35 เท่า
const BARS = {
  staff: [['clock', 'ลงเวลา'], ['checklist', 'วันนี้'], ['run', 'มาฝึก'], ['layout-grid', 'เมนู']],
  boss: [['clock', 'ลงเวลา'], ['flag', 'ต้องตาม'], ['checklist', 'วันนี้'], ['run', 'มาฝึก'], ['layout-grid', 'เมนู']],
  owner: [['flag', 'ต้องตาม'], ['run', 'มาฝึก'], ['user-circle', 'ลูกค้า'], ['layout-grid', 'เมนู']]
};

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tabler-'));
execFileSync('npm', ['pack', '@tabler/icons@' + VER, '--silent'], { cwd: tmp });
execFileSync('tar', ['xzf', fs.readdirSync(tmp).find(f => f.endsWith('.tgz'))], { cwd: tmp });
const icon = (n, px) => fs.readFileSync(path.join(tmp, 'package', 'icons', 'outline', n + '.svg'), 'utf8')
  .replace('<svg', '<svg style="width:' + px + 'px;height:' + px + 'px;display:block;flex:none"').replace(/stroke-width="2"/, 'stroke-width="1.75"');

function html(items) {
  const unit = (W - PAD * 2 - GAP * (items.length - 1)) / (items.length - 1 + FIRST);
  let x = PAD;
  const btns = items.map(([ic, label], i) => {
    const w = i ? unit : unit * FIRST;
    const s = `<div class="b" style="left:${x}px;top:${PAD}px;width:${w}px;height:${BTN_H}px;background:${i ? '#26364F' : '#0066D6'}">${icon(ic, i ? 210 : 230)}<span style="font-size:${i ? (items.length > 4 ? 104 : 118) : 136}px">${label}</span></div>`;
    x += w + GAP;
    return s;
  }).join('');
  return `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anuphan:wght@600;700&display=block">
<style>body{margin:0;width:${W}px;height:${H}px;background:#14233B;position:relative;color:#fff;font-family:Anuphan;font-weight:600}
.b{position:absolute;border-radius:64px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:44px;line-height:1.3;white-space:nowrap}</style>
${btns}<div class="b" style="left:${PAD}px;top:${STRIP_Y}px;width:${W - PAD * 2}px;height:${H - STRIP_Y - PAD}px;flex-direction:row;gap:36px;background:#1D2D47;font-size:100px">${icon('help-circle', 116)}<span>คู่มือการใช้งาน</span></div>`;
}

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: W, height: H } });
  for (const k of Object.keys(BARS)) {
    await p.setContent(html(BARS[k]), { waitUntil: 'networkidle' });
    const ok = await p.evaluate(async () => { await document.fonts.ready; return [...document.fonts].some(f => f.family === 'Anuphan' && f.status === 'loaded') && [...document.querySelectorAll('.b')].every(e => e.scrollWidth <= e.clientWidth); });
    if (!ok) throw new Error('ฟอนต์ไม่ขึ้น หรือชื่อปุ่มล้น: ' + k);
    const out = path.join(ROOT, 'pp45', 'bar-' + k + '.png');
    await p.screenshot({ path: out });
    if (fs.statSync(out).size > 1000000) throw new Error('รูปใหญ่เกิน 1 MB: ' + out);
    console.log('pp45/bar-' + k + '.png', Math.round(fs.statSync(out).size / 1024) + ' KB');
  }
  await b.close();
  fs.rmSync(tmp, { recursive: true, force: true });
})().catch(e => { console.error(e); process.exit(1); });
