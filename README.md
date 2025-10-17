# UpPass Form Renderer + Mini-Form Builder
A dynamic form renderer and mini-form builder built with Vue 3, TypeScript, and Tailwind CSS. This project demonstrates a structured approach to generating forms from JSON Schema, supporting admin-level form building and user-facing form rendering.

แนวคิดในการออกแบบ (Design Concept)
User-Centric UX/UI:
Builder ถูกออกแบบเพื่อ Non-tech users ให้สามารถเพิ่ม, ลบ, ลากสลับ, และแก้ไข Item ของฟอร์มได้ง่าย
Form Renderer สำหรับผู้ใช้ทั่วไป ให้ใช้งานง่าย อ่านง่าย และมี Feedback ชัดเจนเมื่อกรอกข้อมูลไม่ถูกต้อง
Dynamic & Configurable:
JSON Schema เป็นหัวใจสำคัญของระบบ ช่วยให้สามารถสร้างฟอร์มหลายรูปแบบโดยไม่ต้องแก้ไขโค้ด
Responsive & Accessible:
ใช้ Tailwind CSS รองรับทุกขนาดหน้าจอ และคำนึงถึง Accessibility เช่น การใช้ Label, Placeholder, และ Error Message
Interactive Feedback:
ใช้ Alerts แจ้งผู้ใช้งานเมื่อเกิด Error หรือเมื่อ Save/Submit ข้อมูลสำเร็จ
Security Awareness:
User-facing Form ไม่สามารถ Inspect HTML เพื่อดู Schema ได้โดยตรง และ Validation ถูกตรวจสอบฝั่ง Client ก่อน Submit

การตัดสินใจทางเทคนิคที่สำคัญ (Technical Decisions)
Framework & Language: Vue 3 + TypeScript เพื่อโค้ดที่มั่นคงและง่ายต่อการบำรุงรักษา
State Management: Pinia สำหรับจัดการ State ของ Builder และ Form
Component-Based Architecture:
แยกแต่ละ Input Type เป็น Component ของตัวเอง (TextInput.vue, NumberInput.vue, SelectInput.vue)
Builder ใช้ ItemCard.vue สำหรับจัดการ Config ของแต่ละ Item
Dynamic Rendering: Form Renderer โหลด JSON Schema จากไฟล์ mock (จำลอง API เพราะไม่มี Backend) และ render Component ตาม Type ของแต่ละ Item
Validation & Conditional Logic:
Rule: ตรวจสอบความถูกต้องของข้อมูล (required, maxlength)
Visible: แสดง/ซ่อน Item ตาม Rule ของ Item อื่น
Build Tooling: Vite + Tailwind CSS + TypeScript
Alerts & User Feedback: ใช้ SweetAlert แจ้งผู้ใช้เมื่อเกิด Error หรือเมื่อ Submit ข้อมูลสำเร็จ เพื่อประสบการณ์ผู้ใช้ที่สวยงามและชัดเจน

การใช้ AI ในการช่วยทำงาน
วิเคราะห์โจทย์และ Schema เพื่อออกแบบ Component Hierarchy
วางโครงสร้าง Vue 3 พร้อมติดตั้งไลบรารีที่จำเป็น (Pinia, Tailwind, TypeScript)
ช่วยแนะนำ Workflow: แบ่ง TASKS ตามโจทย์ → สร้างโครงสร้างไฟล์ → สร้างโค้ดที่ทำงานได้ก่อน → ทดสอบ → ปรับ UI
ตรวจโค้ดและแก้ไข Error ด้วย ChatGPT และ Workik
ช่วยออกแบบ UX/UI และ Tailwind Styling เมื่อระบบทำงานได้ครบถ้วน

Workflow การพัฒนา (Development Workflow)
วิเคราะห์โจทย์และ Schema
เข้าใจ Requirement ของ Builder และ Form Renderer
แยก Input Type อย่างน้อย 3 types: Text, Number, Select
ระบุ Config ของแต่ละ Item: Rule, Visible, Prefill, Props
สร้างโค้ดที่ทำงานได้จริง (Functionality First)
Render Form จาก Schema
Builder สามารถเพิ่ม, ลบ, ลากสลับ Item
Save/Export Schema
Form Renderer สามารถ Submit ข้อมูลและ Validate
ทดสอบโค้ดมากกว่า 20 ครั้ง
Test เพิ่ม/ลบ/ลากสลับ Item
Test Conditional Visibility และ Validation
Test Submit และ Alerts
ปรับ UI ให้สวยงาม
ใช้ Tailwind CSS จัด Layout และ Styling
ใส่ Transition และ Animation เบื้องต้น
เพิ่ม Alert feedback
ตรวจสอบโค้ดด้วย AI
ใช้ ChatGPT/Workik แก้ Code Error, Optimize Code และปรับ UX

วิธีรันโปรเจกต์ (How to Run)
Clone โปรเจกต์
git clone https://github.com/username/upass-form-builder.git
cd upass-form-builder
ติดตั้ง dependencies
npm install
รันในโหมดพัฒนา
npm run dev
เปิดที่ http://localhost:5173
Build สำหรับ Production
npm run build
ผลลัพธ์จะอยู่ในโฟลเดอร์ dist/
Preview Production Build (Optional)
npm run preview

Features
Builder: เพิ่ม, ลบ, ลากสลับ, แก้ไข Item
Form Renderer: โหลด Schema จาก mock JSON, Render Item ตาม Type, Validation, Conditional Visibility
Export Schema: ดาวน์โหลด JSON Schema 
Responsive & UX-Optimized Interface
Alerts แจ้งผู้ใช้เมื่อเกิด Error หรือ Submit สำเร็จ

