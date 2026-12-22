# icon-assets

ไอคอนและรูปที่ใช้ร่วมกันในระบบ LINE OA ของพี่เบียร์ (Power NC · powerpump45 · JV mansion)

> **repo นี้เป็น Public** ใครก็เปิดดูได้ — ใส่ได้เฉพาะไอคอนและโลโก้ **ห้ามใส่** รูปคน สลิป เอกสาร หรือไฟล์ที่มีข้อมูลส่วนตัว

## ใช้ยังไง
ลิงก์รูปผ่าน jsDelivr (โหลดเร็ว จำไว้ในเครื่อง) ล็อกรุ่นด้วยรหัส commit เสมอ:

```
https://cdn.jsdelivr.net/gh/patinyakr-lab/icon-assets@<รหัส commit>/tabler/<สี>/<ชื่อไอคอน>.png
```

ตัวอย่าง (ชุดแรก 5 พ.ย. 2569): `https://cdn.jsdelivr.net/gh/patinyakr-lab/icon-assets@d2ecb5bab3/tabler/007AFF/trophy.png`

ล็อกด้วยรหัส commit เพราะ jsDelivr จำไฟล์ของ `@main` ไว้นานหลายชั่วโมง ส่วนรหัส commit ไม่มีวันเปลี่ยน · เพิ่มหรือแก้ไอคอนแล้ว ให้เอารหัส commit ใหม่ไปใส่ในโค้ดของโปรเจกต์ที่ใช้

| โปรเจกต์ | ใช้รหัส commit |
|---|---|
| powernc-competition | `d2ecb5bab3` |

## ไอคอนที่มี (Tabler Icons 3.35.0 · สัญญาอนุญาต MIT · เส้นหนา 1.75 · 96×96 พิกเซล)
| ชื่อ | ใช้กับ | ตัวอย่าง |
|---|---|---|
| `circle-plus` | สร้างใหม่ (สร้างรายการแข่ง) | ![](tabler/007AFF/circle-plus.png) |
| `receipt` | สลิป (สลิปรอตรวจ · ส่งสลิป) | ![](tabler/007AFF/receipt.png) |
| `list-details` | รายการทั้งหมด | ![](tabler/007AFF/list-details.png) |
| `users` | ทีมงาน | ![](tabler/007AFF/users.png) |
| `user-circle` | ข้อมูลของฉัน | ![](tabler/007AFF/user-circle.png) |
| `arrows-exchange` | สลับฝั่ง (ฝั่งผู้สมัคร · เมนูทีมงาน) | ![](tabler/007AFF/arrows-exchange.png) |
| `trophy` | สมัครแข่ง | ![](tabler/007AFF/trophy.png) |
| `calendar-event` | รายการที่เปิดรับ | ![](tabler/007AFF/calendar-event.png) |
| `shirt-sport` | ทีมของฉัน | ![](tabler/007AFF/shirt-sport.png) |
| `calendar-x` | ลา สาย ออกก่อน | ![](tabler/007AFF/calendar-x.png) |
| `chart-pie` | วันลาที่เหลือ | ![](tabler/007AFF/chart-pie.png) |
| `cash` | เงินเดือน | ![](tabler/007AFF/cash.png) |
| `checklist` | งานของฉัน | ![](tabler/007AFF/checklist.png) |
| `clipboard-list` | งานทีม | ![](tabler/007AFF/clipboard-list.png) |
| `run` | มาฝึก | ![](tabler/007AFF/run.png) |
| `users-group` | คลาสกลุ่ม | ![](tabler/007AFF/users-group.png) |
| `chart-bar` | สรุปวันนี้ | ![](tabler/007AFF/chart-bar.png) |
| `book-2` | การ์ดงาน | ![](tabler/007AFF/book-2.png) |
| `help-circle` | คู่มือ | ![](tabler/007AFF/help-circle.png) |
| `player-play` | ลองทำ | ![](tabler/007AFF/player-play.png) |
| `arrow-back-up` | กลับเป็นเจ้าของ | ![](tabler/007AFF/arrow-back-up.png) |
| `clock` | ลงเวลา | ![](tabler/007AFF/clock.png) |
| `logout` | ออกงาน | ![](tabler/007AFF/logout.png) |
| `flag` | ต้องตาม | ![](tabler/007AFF/flag.png) |

## สี (ทุกไอคอนมีครบทุกสี)
| สี | ใช้กับ |
|---|---|
| `007AFF` | ฟ้า Apple · ช่องปกติ |
| `FFFFFF` | ขาว · ช่องหลักพื้นฟ้า |
| `FF9500` | ส้ม Apple · มีเรื่องรอ |
| `8E8E93` | เทา Apple · ไม่ได้ใช้งาน |

## เพิ่มไอคอนหรือสี
1. หาชื่อไอคอนที่ https://tabler.io/icons (ใช้แบบ outline)
2. เพิ่มชื่อใน `icons.json` (หรือเพิ่มสีใน `colors`)
3. รัน `node tools/build-icons.js` (ต้องมี node, npm, rsvg-convert) → ได้ไฟล์ใน `tabler/<สี>/`
4. ส่งเข้า main แล้วเอารหัส commit ใหม่ไปใส่ในโค้ดของโปรเจกต์ที่ใช้

## ของเฉพาะโปรเจกต์
- `powernc/` · `pp45/` · `jv/` — โลโก้หรือรูปของแต่ละโปรเจกต์ (powernc และ jv ยังว่าง)
- `pp45/bar-staff.png` · `bar-boss.png` · `bar-owner.png` — รูปแถบล่างของ LINE OA powerpump45 (2500×1080) ทำจาก `tools/build-pp45-bar.js`
