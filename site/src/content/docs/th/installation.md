---
title: "การติดตั้ง"
description: "การติดตั้งการบูรณาการ TomTom ผ่าน Marketplace (HACS) หรือด้วยตนเอง"
---

ต้องใช้ Home Assistant **2024.12** หรือใหม่กว่า และ [คีย์ API ของ TomTom](../api-key/) ฟรี

## สิ่งที่คุณได้รับ

สามอย่างในการดาวน์โหลดครั้งเดียว:

- ตัว **การบูรณาการ** เอง
- **[การ์ด TomTom](../card/)** ให้บริการโดยการบูรณาการและส่งไปยังทุกแดชบอร์ด จึงไม่มีไฟล์ต้องคัดลอกไปไว้ใน `www` และไม่มีทรัพยากรต้องลงทะเบียน
  หลังติดตั้งครั้งแรก ให้โหลดหน้าแดชบอร์ดใหม่หนึ่งครั้ง เพราะหน้าที่เปิดอยู่แล้วยังไม่มีการ์ดนี้ จากนั้นเป็นต้นไป การอัปเดตจะไปถึงทุกหน้าที่เปิดอยู่เอง: หลัง Home Assistant รีสตาร์ต การ์ดจะตรวจว่ามีเวอร์ชันใดให้บริการอยู่ และเปลี่ยนเป็นเวอร์ชันใหม่ทันที โดยไม่ต้องโหลดหน้าใหม่และไม่ต้องล้างแคช
- **[บลูพรินต์ Report Alerts](../blueprint/)** วางไว้ใน `config/blueprints/automation/tomtom/` เมื่อเริ่มทำงาน

## Marketplace (HACS)

วิธีที่แนะนำ TomTom อยู่ในรายการเริ่มต้นของ Marketplace ซึ่งเป็นร้านค้าที่มากับ Home Assistant 2026.11 และคือ HACS ในเวอร์ชันก่อนหน้า จึงไม่ต้องเพิ่มคลังใดๆ:

[![เปิดคลัง Marketplace ใน My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=tomtom&category=Integration)

1. คลิกปุ่มด้านบน หรือเปิด Marketplace (HACS) ใน Home Assistant แล้วค้นหา "TomTom"
2. คลิก **Download**

## ด้วยตนเอง

ดาวน์โหลด `tomtom.zip` จาก [รุ่นล่าสุด](https://github.com/somansch/tomtom/releases/latest) แล้วแตกไฟล์ไปที่ `config/custom_components/tomtom`:

```bash
mkdir -p custom_components/tomtom
cd custom_components/tomtom
wget https://github.com/somansch/tomtom/releases/latest/download/tomtom.zip
unzip tomtom.zip
rm tomtom.zip
```
