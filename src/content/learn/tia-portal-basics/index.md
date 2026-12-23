---
title: TIA Portal เบื้องต้น
subtitle: จากโปรเจกต์เปล่า จนรันได้จริงบน PLCSIM
summary: เรียน TIA Portal V20 กับ S7-1500 ทีละบท ด้วยภาพแคปจริงทุกขั้น ทุกบทใช้โปรเจกต์เดียวกันต่อกันไป ไม่ต้องมี PLC จริง เริ่มจากสร้างโปรเจกต์ จนเขียน Ladder, FB, SCL, PID และต่อ SCADA ได้
order: 1
level: เริ่มต้น
tools: [TIA Portal V20, PLCSIM Advanced, S7-1500]
modules:
  - n: 0
    title: เตรียมเครื่อง
    lessons:
      - { no: '0.1', title: ติดตั้ง TIA Portal V20 และ PLCSIM Advanced }
      - { no: '0.2', title: ตั้ง IP โน้ตบุ๊กแล้ว Ping หา PLC }
      - { no: '0.3', title: หน้าตา TIA Portal และส่วนต่าง ๆ ของหน้าจอ }
  - n: 1
    title: โปรเจกต์แรก
    lessons:
      - { no: '1.1', title: สร้างโปรเจกต์ เลือก CPU และตั้ง IP }
      - { no: '1.2', title: Download ลง PLCSIM Advanced แล้ว Go online }
      - { no: '1.3', title: Ladder แรก Start/Stop มอเตอร์ }
  - n: 2
    title: พื้นฐานการเขียนโปรแกรม
    lessons:
      - { no: '2.1', title: ชนิดข้อมูล PLC tags และการตั้งชื่อ Tag }
      - { no: '2.2', title: Timer และ Counter }
      - { no: '2.3', title: เปรียบเทียบ คำนวณ และ Move }
      - { no: '2.4', title: Watch table กับ Force table }
      - { no: '2.5', title: แบบฝึกหัด มอเตอร์ 2 ตัวเริ่มตามลำดับ }
  - n: 3
    title: จัดโครงโปรแกรมแบบมืออาชีพ
    lessons:
      - { no: '3.1', title: OB FC FB DB ต่างกันยังไง }
      - { no: '3.2', title: FB มอเตอร์ตัวเดียวใช้ซ้ำหลายตัว }
      - { no: '3.3', title: UDT และ Global DB }
      - { no: '3.4', title: เขียนลำดับการทำงานด้วย LAD (Set/Reset, Edge, Step) }
      - { no: '3.5', title: Alarm และ Fault ในโปรแกรม }
  - n: 4
    title: Analog และ PID
    lessons:
      - { no: '4.1', title: Scaling 4–20 mA เป็นค่าจริง }
      - { no: '4.2', title: จำลองถังน้ำใน PLC }
      - { no: '4.3', title: PID_Compact คุมระดับน้ำ }
      - { no: '4.4', title: Step test และจูนแบบมีหลักฐาน }
  - n: 5
    title: สื่อสารกับอุปกรณ์อื่น
    lessons:
      - { no: '5.1', title: SCL เบื้องต้น สำหรับคนที่เขียน LAD เป็นแล้ว }
      - { no: '5.2', title: PUT/GET ระหว่าง S7-1500 สองตัว }
      - { no: '5.3', title: Modbus TCP ด้วย MB_SERVER }
      - { no: '5.4', title: OPC UA Server บน S7-1500 }
      - { no: '5.5', title: Access Control และ Users & Roles }
  - n: 6
    title: HMI และ SCADA
    lessons:
      - { no: '6.1', title: หน้าจอ HMI แรก }
      - { no: '6.2', title: ต่อ Ignition กับ PLCSIM }
  - n: 7
    title: ทักษะหน้างาน
    lessons:
      - { no: '7.1', title: Upload และ Compare ก่อนแก้โปรแกรม }
      - { no: '7.2', title: Archive และ Backup โปรเจกต์ }
      - { no: '7.3', title: Diagnostics หาสาเหตุ CPU STOP }
      - { no: '7.4', title: 5 ข้อก่อนแก้โปรแกรมหน้างาน }
      - { no: '7.5', title: ตั้งรหัสผ่านก่อนส่งมอบงาน }
  - n: 8
    title: โปรเจกต์จบคอร์ส
    lessons:
      - { no: '8.1', title: ระบบเติมน้ำ 3 ถัง ตั้งแต่ I/O List ถึงหน้าจอ }
---

คอร์สนี้ไม่ได้เกี่ยวข้องกับ Siemens ผู้เรียนต้องมี TIA Portal และ PLCSIM Advanced ของตัวเอง ใช้ตัวทดลองใช้ได้
