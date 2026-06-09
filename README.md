# Maintenance Database Architecture

โปรเจกต์นี้กำหนดโครงสร้างฐานข้อมูลสำหรับระบบบำรุงรักษาเครื่องจักร โดยใช้ฐานข้อมูลหลัก 2 ชีทที่เชื่อมโยงกัน ได้แก่ `Asset_Master` และ `Maintenance_Log`

## โครงสร้างหลัก

| ชีท | บทบาท | เป้าหมาย |
| --- | --- | --- |
| `Asset_Master` | ทะเบียนเครื่องจักรและข้อมูลคงที่ | เป็น Master Data สำหรับอ้างอิงรหัสเครื่อง และใช้เตือนรอบ PM ด้วย Conditional Formatting |
| `Maintenance_Log` | บันทึกงานซ่อมและข้อมูลเคลื่อนไหว | เป็น Raw Data สำหรับวิเคราะห์ Critical Assets และสรุป Downtime |

## ไฟล์ในโปรเจกต์

- `templates/Asset_Master.csv` — เทมเพลตหัวตารางสำหรับทะเบียนเครื่องจักร
- `templates/Maintenance_Log.csv` — เทมเพลตหัวตารางสำหรับบันทึกงานซ่อม
- `docs/data_dictionary.md` — คำอธิบายฟิลด์ ชนิดข้อมูล และกฎการใช้งาน
- `google_apps_script/Code.gs` — Google Apps Script สำหรับสร้างชีท หัวตาราง Dropdown และ Conditional Formatting อัตโนมัติ

## วิธีใช้งานกับ Google Sheets

1. สร้าง Google Sheets ไฟล์ใหม่
2. เปิดเมนู **Extensions > Apps Script**
3. คัดลอกโค้ดจาก `google_apps_script/Code.gs` ไปวาง
4. กด Run ฟังก์ชัน `setupMaintenanceDatabase`
5. กลับมาที่ Google Sheets จะพบชีท `Asset_Master` และ `Maintenance_Log` พร้อมใช้งาน

## การเชื่อมโยงข้อมูล

- คอลัมน์ `Asset_ID` ใน `Maintenance_Log` ต้องเลือกจาก Dropdown ที่อ้างอิงรายการ `Asset_ID` ใน `Asset_Master`
- คอลัมน์ `Work_Type` ใน `Maintenance_Log` จำกัดค่าเป็น `PM` หรือ `CM`
- คอลัมน์ `Next_PM_Date` ใน `Asset_Master` ถูกตั้ง Conditional Formatting ให้ขึ้นสีแดงเมื่อถึงกำหนดหรือเลยกำหนด

## แนวทางวิเคราะห์ Critical Assets

หลังจากมีข้อมูลใน `Maintenance_Log` แล้ว สามารถใช้ Pivot Table หรือ Query เพื่อจัดอันดับเครื่องจักรที่มีปัญหาได้ เช่น

- ผลรวม `Downtime_Hours` แยกตาม `Asset_ID`
- จำนวนครั้งของงาน `CM` แยกตาม `Asset_ID`
- สาเหตุเสียซ้ำจากคอลัมน์ `Cause`
- ช่างที่รับผิดชอบและรูปแบบงานซ่อมที่พบมาก
