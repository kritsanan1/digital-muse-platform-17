# คู่มือการใช้งาน Digital Muse Platform

## ภาพรวมของระบบ

Digital Muse Platform เป็นแพลตฟอร์มสำหรับการสร้างภาพด้วย AI โดยใช้ Replicate API และจัดเก็บข้อมูลด้วย Supabase โดยมีฟีเจอร์หลักดังนี้:

- สร้างภาพด้วย AI จากคำอธิบาย (text-to-image)
- ปรับแต่งสไตล์และพารามิเตอร์ต่างๆ ของภาพ
- จัดเก็บและแสดงผลภาพที่สร้าง
- จัดการผู้ใช้และสิทธิ์การใช้งาน

## การเริ่มต้นใช้งาน

### ข้อกำหนดเบื้องต้น

- Node.js 18.0.0 หรือสูงกว่า
- npm 8.0.0 หรือสูงกว่า
- บัญชี Supabase (https://supabase.com)
- บัญชี Replicate (https://replicate.com)

### การติดตั้ง

1. โคลนโปรเจคจาก GitHub:
   ```
   git clone https://github.com/kritsanan1/digital-muse-platform-17.git
   cd digital-muse-platform-17
   ```

2. ติดตั้ง dependencies:
   ```
   npm install
   ```

3. สร้างไฟล์ `.env` โดยใช้ `.env.example` เป็นตัวอย่าง:
   ```
   cp .env.example .env
   ```

4. แก้ไขไฟล์ `.env` เพื่อใส่ค่า API keys ของคุณ:
   ```
   # Supabase Configuration
   VITE_SUPABASE_URL=https://xxxxxxxxxxxxxxxxxxxxxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

   # Replicate Configuration
   VITE_REPLICATE_API_TOKEN=r8_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```

5. รันโปรเจคในโหมด development:
   ```
   npm run dev
   ```

6. เข้าถึงเว็บไซต์ที่ http://localhost:8080

### การ Build สำหรับ Production

1. Build โปรเจค:
   ```
   npm run build
   ```

2. ทดสอบ build:
   ```
   npm run preview
   ```

## การใช้งานฟีเจอร์หลัก

### การสร้างภาพด้วย AI

1. คลิกที่เมนู "Studio" หรือปุ่ม "Create Art"
2. ป้อนคำอธิบายภาพที่ต้องการสร้างในช่อง "Creative Vision"
3. เลือกสไตล์ของภาพ (Photorealistic, Painterly, Conceptual)
4. ปรับแต่งพารามิเตอร์ต่างๆ ตามต้องการ
5. คลิกปุ่ม "Generate" เพื่อสร้างภาพ

### การปรับแต่งสไตล์และพารามิเตอร์

1. ใช้แถบเลื่อน "Artistic Style" เพื่อปรับความเข้มของสไตล์
2. ใช้แถบเลื่อน "Creativity" เพื่อปรับความสร้างสรรค์ของภาพ
3. ใช้แถบเลื่อน "Mood Intensity" เพื่อปรับความเข้มของอารมณ์ในภาพ
4. คลิกที่แท็บ "Light", "Comp", "Mood" เพื่อปรับแต่งแสง, องค์ประกอบ, และอารมณ์ของภาพ

### การจัดเก็บและแสดงผลภาพ

1. คลิกปุ่ม "Save" เพื่อบันทึกภาพที่สร้าง
2. คลิกปุ่ม "Export" เพื่อดาวน์โหลดภาพ
3. คลิกปุ่ม "Share" เพื่อแชร์ภาพ
4. คลิกที่เมนู "Gallery" เพื่อดูภาพทั้งหมดที่เคยสร้าง

## การแก้ไขปัญหาเบื้องต้น

### ปัญหาการเชื่อมต่อกับ API

1. ตรวจสอบว่าได้ใส่ค่า API keys ที่ถูกต้องในไฟล์ `.env`
2. ตรวจสอบว่าบัญชี Supabase และ Replicate ของคุณยังใช้งานได้
3. ตรวจสอบว่ามีการเชื่อมต่ออินเทอร์เน็ต

### ปัญหาการสร้างภาพ

1. ตรวจสอบว่าคำอธิบายภาพมีความยาวเพียงพอและมีรายละเอียดที่ชัดเจน
2. ลองใช้โมเดลอื่นหากโมเดลปัจจุบันไม่สามารถสร้างภาพได้
3. ตรวจสอบว่าบัญชี Replicate ของคุณมีเครดิตเพียงพอ

### ปัญหาการแสดงผล

1. ลองรีเฟรชหน้าเว็บ
2. ลองใช้เบราว์เซอร์อื่น
3. ลบแคชของเบราว์เซอร์และลองใหม่อีกครั้ง

## การติดต่อสอบถาม

หากมีคำถามหรือพบปัญหาในการใช้งาน สามารถติดต่อได้ที่:

- GitHub Issues: https://github.com/kritsanan1/digital-muse-platform-17/issues
- Email: support@example.com

