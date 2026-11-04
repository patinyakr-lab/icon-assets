// ทำไฟล์ไอคอน PNG จาก Tabler Icons (สัญญาอนุญาต MIT) ตามรายการใน icons.json
// วิธีใช้ (ต้องมี node, npm, rsvg-convert):  node tools/build-icons.js
// ผล: tabler/<สี>/<ชื่อ>.png ทุกไอคอน ทุกสี · ไฟล์เดิมเขียนทับ
'use strict';
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'icons.json'), 'utf8'));

// ดึงไฟล์ Tabler ตามรุ่นที่ล็อกไว้ ลงโฟลเดอร์ชั่วคราว
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tabler-'));
execFileSync('npm', ['pack', '@tabler/icons@' + cfg.tabler_version, '--silent'], { cwd: tmp });
const tgz = fs.readdirSync(tmp).find(f => f.endsWith('.tgz'));
execFileSync('tar', ['xzf', tgz], { cwd: tmp });
const SRC = path.join(tmp, 'package', 'icons', 'outline');

let made = 0;
Object.keys(cfg.icons).forEach(name => {
  const file = path.join(SRC, name + '.svg');
  if (!fs.existsSync(file)) throw new Error('ไม่พบไอคอน ' + name + ' ใน Tabler ' + cfg.tabler_version);
  const svg = fs.readFileSync(file, 'utf8');
  Object.keys(cfg.colors).forEach(hex => {
    const out = path.join(ROOT, 'tabler', hex, name + '.png');
    fs.mkdirSync(path.dirname(out), { recursive: true });
    const colored = svg.replace(/currentColor/g, '#' + hex).replace(/stroke-width="2"/, 'stroke-width="' + cfg.stroke_width + '"');
    const svgFile = path.join(tmp, name + '-' + hex + '.svg');
    fs.writeFileSync(svgFile, colored);
    execFileSync('rsvg-convert', ['-w', String(cfg.size_px), '-h', String(cfg.size_px), '-o', out, svgFile]);
    made++;
  });
});
fs.rmSync(tmp, { recursive: true, force: true });
console.log('ทำไอคอนแล้ว ' + made + ' ไฟล์ (' + Object.keys(cfg.icons).length + ' ไอคอน × ' + Object.keys(cfg.colors).length + ' สี)');
