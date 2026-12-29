# Merge Sorted Arrays

A TypeScript function that merges three sorted integer arrays into one array in ascending order, without using any sort function.

## How it works

1. เริ่มจากสร้างฟังก์ชันที่รับ array ทั้ง 3 เข้ามา
2. สร้างตัวแปร index ทั้ง 3 ได้แก่ i,j,k ของแต่ละกองโดยที่ค่าเริ่มต้นของ i=0, j=0, k=collection_3.length-1 เนื่องจาก array 3 เรียงจากมากไปน้อย
3. loop เช็คเงื่อนไขเปรียบเทียบตัวที่น้อยที่สุดของแต่ละกองที่ยังไม่ถูกใช้ ของกองไหนที่มีค่าน้อยสุดให้เอาไปเพิ่มใน array ผลลัพธ์ ทำการวนลูปจนกว่าทุกค่าในทั้ง 3 array จะถูกใช้งานครบ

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