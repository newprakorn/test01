# Data Dictionary

เอกสารนี้อธิบายโครงสร้างข้อมูลของชีทหลัก 2 ชีทสำหรับระบบบำรุงรักษาเครื่องจักร

## Asset_Master

ชีท `Asset_Master` ใช้เก็บข้อมูลคงที่ของเครื่องจักร เพื่อเป็นทะเบียนกลางและเป็นแหล่งอ้างอิงให้ชีทอื่น

| คอลัมน์ | ชนิดข้อมูล | จำเป็น | คำอธิบาย | ตัวอย่าง |
| --- | --- | --- | --- | --- |
| `Asset_ID` | Text | ใช่ | รหัสเครื่อง ต้องไม่ซ้ำกัน และใช้เป็น Key เชื่อมกับ `Maintenance_Log` | `M-001` |
| `Asset_Name` | Text | ใช่ | ชื่อเครื่องจักร | `Air Compressor 1` |
| `Asset_Type` | Text | ใช่ | ประเภทหรือกลุ่มเครื่องจักร | `Compressor` |
| `Install_Date` | Date | ไม่บังคับ | วันที่ติดตั้งเครื่องจักร | `2026-01-15` |
| `PM_Interval_Days` | Number | ใช่ | รอบการทำ Preventive Maintenance เป็นจำนวนวัน | `30` |
| `Next_PM_Date` | Date | ใช่ | วันที่ต้องทำ PM ครั้งถัดไป ใช้สำหรับแจ้งเตือน | `2026-07-01` |
| `Status` | Text | ไม่บังคับ | สถานะเครื่องจักร เช่น `Active`, `Inactive`, `Under Repair` | `Active` |
| `Notes` | Text | ไม่บังคับ | หมายเหตุเพิ่มเติม | `Critical line A` |

### กฎสำคัญของ Asset_Master

- `Asset_ID` เป็น Primary Key และต้องไม่ซ้ำ
- `Next_PM_Date` ควรถูกทำ Conditional Formatting เป็นสีแดงเมื่อวันที่น้อยกว่าหรือเท่ากับวันนี้
- `PM_Interval_Days` ควรเป็นตัวเลขมากกว่า 0

## Maintenance_Log

ชีท `Maintenance_Log` ใช้เก็บข้อมูลเคลื่อนไหวของงานซ่อมและงานบำรุงรักษา เพื่อใช้วิเคราะห์ปัญหาและ Downtime

| คอลัมน์ | ชนิดข้อมูล | จำเป็น | คำอธิบาย | ตัวอย่าง |
| --- | --- | --- | --- | --- |
| `Log_Date` | Date | ใช่ | วันที่เกิดงานซ่อมหรือทำ PM | `2026-06-09` |
| `Asset_ID` | Text | ใช่ | รหัสเครื่องที่เลือกจาก Dropdown ของ `Asset_Master` | `M-001` |
| `Asset_Name` | Formula/Text | ไม่บังคับ | ชื่อเครื่อง ดึงจาก `Asset_Master` ด้วยสูตร Lookup | `Air Compressor 1` |
| `Work_Type` | Enum | ใช่ | ประเภทงาน จำกัดค่าเป็น `PM` หรือ `CM` | `PM` |
| `Cause` | Text | ไม่บังคับ | สาเหตุของงานซ่อมหรือปัญหา | `Bearing noise` |
| `Downtime_Hours` | Number | ใช่ | เวลาหยุดเครื่อง หน่วยชั่วโมง | `2.5` |
| `Technician` | Text | ไม่บังคับ | ชื่อช่างผู้รับผิดชอบ | `Somchai` |
| `Action_Taken` | Text | ไม่บังคับ | รายละเอียดการแก้ไขหรือบำรุงรักษา | `Replaced bearing` |
| `Next_Action` | Text | ไม่บังคับ | งานติดตามหรือข้อเสนอแนะ | `Monitor vibration` |

### กฎสำคัญของ Maintenance_Log

- `Asset_ID` ต้องเลือกจากรายการใน `Asset_Master` เพื่อป้องกันรหัสเครื่องผิด
- `Work_Type` ต้องเป็น `PM` หรือ `CM` เท่านั้น
- `Downtime_Hours` ควรเป็นตัวเลขมากกว่าหรือเท่ากับ 0
- ข้อมูลในชีทนี้ควรถูกใช้เป็นแหล่งข้อมูลหลักสำหรับ Pivot Table และ Dashboard
