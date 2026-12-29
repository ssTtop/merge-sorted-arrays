# Merge Sorted Arrays

A TypeScript function that merges three sorted integer arrays into one array in ascending order, without using any sort function.

## Requirements

- Node.js 22.18 or later

## Download

[Download ZIP](https://github.com/ssTtop/merge-sorted-arrays/archive/refs/heads/main.zip), extract it, then open a terminal in the extracted folder.

Or clone with git:

```bash
git clone https://github.com/ssTtop/merge-sorted-arrays.git
cd merge-sorted-arrays
```

## Install

```bash
npm install
```

## Run

```bash
npm start
```

## Test

```bash
npm test
```

## How it works
### การทำงานของฟังก์ชัน merge
1. ในไฟล์ merge.ts สร้างฟังก์ชัน merge ที่รับ array ทั้ง 3 เข้ามา
2. สร้างตัวแปร index ทั้ง 3 ได้แก่ i,j,k โดยเริ่มที่ตำแหน่งของค่าที่น้อยที่สุดของแต่ละกอง  
i = 0  
j = 0  
k = collection_3.length-1  
เนื่องจาก collection_3 เรียงจากมากไปน้อยจึงเริ่มจากตัวสุดท้าย
3. loop เช็คเงื่อนไขเปรียบเทียบตัวที่น้อยที่สุดของแต่ละกองที่ยังไม่ถูกใช้ ตัวไหนมีค่าน้อยสุดให้เอาไปเพิ่มใน array ผลลัพธ์ ทำการวนลูปจนกว่าทุกค่าในทั้ง 3 array ถูกใช้งานครบ จากนั้นจึง return array ผลลัพธ์
### การทำงานของเทสเคส
1. ในไฟล์ merge.test.ts ทำการ import ฟังก์ชัน test,expect จาก library vitest สำหรับการสร้างเทสเคส ทดสอบ และเปรียบเทียบผลลัพธ์
2. ทำการ import ฟังก์ชัน merge จากไฟล์ merge.ts 
3. สร้างเทสเคสในหลายกรณีตามขอบเขตของโจทย์ เช่น array มีขนาด เท่ากัน/ต่างกัน หรือ array ว่าง
4. รันด้วยคำสั่ง `npm test` เพื่อทดสอบผลลัพธ์ 
### การทำงานของไฟล์ main.ts
1. import ฟังก์ชัน merge จากไฟล์ merge.ts
2. ใส่ input ที่ต้องการ
4. รันด้วยคำสั่ง `npm start` เพื่อแสดงผลการทำงาน