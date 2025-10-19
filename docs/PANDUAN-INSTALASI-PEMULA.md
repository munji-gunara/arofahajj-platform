# 🚀 PANDUAN INSTALASI LENGKAP UNTUK PEMULA
## Arofahajj Platform - Dari Nol Hingga Online

---

## 📋 DAFTAR ISI
1. [Persiapan Awal](#1-persiapan-awal)
2. [Instalasi Software Dasar](#2-instalasi-software-dasar)
3. [Setup Database](#3-setup-database)
4. [Instalasi Project](#4-instalasi-project)
5. [Konfigurasi Environment](#5-konfigurasi-environment)
6. [Menjalankan Project](#6-menjalankan-project)
7. [Testing & Verifikasi](#7-testing--verifikasi)
8. [Deploy ke Shared Hosting](#8-deploy-ke-shared-hosting)
9. [Troubleshooting](#9-troubleshooting)

---

## 1. PERSIAPAN AWAL

### ✅ Checklist Persiapan:
- [ ] Laptop/PC dengan spesifikasi minimal:
  - RAM: 8GB (direkomendasikan 16GB)
  - Storage: 20GB free space
  - OS: Windows 10/11, macOS, atau Ubuntu 18.04+
- [ ] Koneksi internet stabil
- [ ] Kopi atau teh (opsional, tapi direkomendasikan! ☕)
- [ ] Waktu luang 2-3 jam

---

## 2. INSTALASI SOFTWARE DASAR

### 📦 Step 2.1: Install XAMPP (Control Panel Web Server)

#### Untuk Windows:
1. **Download XAMPP**
   - Buka browser: https://www.apachefriends.org/
   - Klik "Download" → Pilih "XAMPP for Windows"
   - Pilih versi 8.2.12 atau yang terbaru
   - Klik "Download" (file size ~165MB)

2. **Install XAMPP**
   - Buka file installer yang sudah di-download
   - Klik "Next" → "Next" → Biarkan default
   - Centang Apache dan MySQL (jangan centang FileZilla, Mercury, Tomcat)
   - Klik "Next" → "Next" → "Next" → "Finish"

3. **Start XAMPP**
   - Buka XAMPP Control Panel
   - Klik "Start" pada Apache dan MySQL
   - Jika berhasil, background akan hijau

#### Untuk macOS:
1. Download XAMPP for macOS dari website yang sama
2. Install dengan drag-and-drop ke Applications
3. Buka XAMPP dari Applications folder
4. Start Apache dan MySQL

#### Untuk Ubuntu/Linux:
```bash
# Download XAMPP
wget https://downloadsapachefriends.global.ssl.fastly.net/8.2.12/xampp-linux-x64-8.2.12-0-installer.run

# Berikan permission
chmod 755 xampp-linux-x64-8.2.12-0-installer.run

# Install
sudo ./xampp-linux-x64-8.2.12-0-installer.run

# Start XAMPP
sudo /opt/lampp/lampp start
```

### ✅ Verifikasi XAMPP:
- [ ] Buka browser, ketik: `http://localhost`
- [ ] Harus muncul halaman "Welcome to XAMPP"

### 📦 Step 2.2: Install Node.js (JavaScript Runtime)

1. **Download Node.js**
   - Buka: https://nodejs.org/
   - Klik "LTS" (Long Term Support) version
   - Contoh: Node.js 20.x.x LTS

2. **Install Node.js**
   - Buka installer
   - Klik "Next" → "Next" → "Next" → "Install" → "Finish"
   - Restart komputer (disarankan)

3. **Verifikasi Install**
   - Buka Command Prompt (Windows) atau Terminal (macOS/Linux)
   - Ketik: `node --version`
   - Harus muncul: `v20.x.x`
   - Ketik: `npm --version`
   - Harus muncul: `10.x.x`

### ✅ Checklist Software Dasar:
- [ ] XAMPP terinstall dan Apache+MySQL running
- [ ] Node.js terinstall
- [ ] npm berfungsi
- [ ] Bisa akses http://localhost

---

## 3. SETUP DATABASE

### 🗄️ Step 3.1: Buat Database di phpMyAdmin

1. **Buka phpMyAdmin**
   - Buka browser: `http://localhost/phpmyadmin`
   - Akan muncul dashboard phpMyAdmin

2. **Buat Database Baru**
   - Klik tab "New" di menu kiri
   - Di "Database name", ketik: `arofahajj_db`
   - Klik "Create"

3. **Buat User Database**
   - Klik tab "User accounts"
   - Klik "Add user account"
   - Isi:
     - User name: `arofahajj_user`
     - Host name: `localhost`
     - Password: `arofahajj123` (atau password aman lainnya)
   - Centang "Grant all privileges on database name"
   - Pilih database: `arofahajj_db`
   - Klik "Go" di bagian bawah

### ✅ Checklist Database:
- [ ] Database `arofahajj_db` sudah dibuat
- [ ] User `arofahajj_user` sudah dibuat dengan password
- [ ] User sudah memiliki hak akses ke database

---

## 4. INSTALASI PROJECT

### 📁 Step 4.1: Download Project

1. **Download dari GitHub**
   - Buka browser: https://github.com/arofahajj/platform
   - Klik tombol hijau "Code" → "Download ZIP"
   - Simpan di folder Downloads

2. **Extract Project**
   - Buka folder Downloads
   - Klik kanan file ZIP → "Extract All..."
   - Extract ke: `C:\xampp\htdocs\arofahajj` (Windows)
   - Atau `/Applications/XAMPP/htdocs/arofahajj` (macOS)

### 📁 Step 4.2: Atur Folder Project

1. **Buka Folder Project**
   - Navigasi ke folder project yang sudah di-extract
   - Contoh: `C:\xampp\htdocs\arofahajj`

2. **Struktur Folder Harus Seperti Ini:**
```
arofahajj/
├── src/
├── public/
├── package.json
├── next.config.js
├── tailwind.config.js
├── prisma/
└── ... (file lainnya)
```

### ✅ Checklist Project:
- [ ] Project sudah di-download
- [ ] Project sudah di-extract ke folder htdocs
- [ ] Struktur folder benar

---

## 5. KONFIGURASI ENVIRONMENT

### 🔧 Step 5.1: Buat File Environment

1. **Buka Folder Project di Terminal**
   - Buka Command Prompt/Terminal
   - Navigasi ke folder project:
   ```bash
   cd C:\xampp\htdocs\arofahajj
   ```

2. **Copy File Environment**
   ```bash
   # Copy file .env.example ke .env
   copy .env.example .env
   ```
   (Untuk macOS/Linux: `cp .env.example .env`)

3. **Edit File .env**
   - Buka file `.env` dengan Notepad atau VS Code
   - Isi dengan konfigurasi berikut:

```env
# Database
DATABASE_URL="mysql://arofahajj_user:arofahajj123@localhost:3306/arofahajj_db"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here-very-long-random-string"

# API Keys (gunakan yang gratis untuk development)
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Payment Gateway (opsional untuk development)
MIDTRANS_CLIENT_KEY=""
MIDTRANS_SERVER_KEY=""

# Email (opsional untuk development)
RESEND_API_KEY=""

# ZAI SDK (opsional untuk development)
ZAI_API_KEY=""
```

### 🔧 Step 5.2: Install Dependencies

1. **Install Node.js Dependencies**
   ```bash
   npm install
   ```
   - Tunggu proses install (5-10 menit tergantung internet)
   - Harus muncul "added xxx packages in yyy seconds"

2. **Install Prisma CLI**
   ```bash
   npm install -g prisma
   ```

### 🔧 Step 5.3: Setup Database Schema

1. **Generate Prisma Client**
   ```bash
   npx prisma generate
   ```
   - Harus muncul "Prisma Client generated"

2. **Push Database Schema**
   ```bash
   npx prisma db push
   ```
   - Harus muncul "Database schema pushed"

3. **Seed Data (Opsional)**
   ```bash
   npm run db:seed
   ```
   - Untuk memasukkan data awal

### ✅ Checklist Environment:
- [ ] File .env sudah dibuat dan diisi
- [ ] npm install berhasil
- [ ] Prisma client ter-generate
- [ ] Database schema ter-push
- [ ] Database sudah memiliki tabel-tabel yang diperlukan

---

## 6. MENJALANKAN PROJECT

### 🚀 Step 6.1: Start Development Server

1. **Start Server**
   ```bash
   npm run dev
   ```
   - Tunggu beberapa detik
   - Harus muncul:
   ```
   ready - started server on 0.0.0.0:3000, url: http://localhost:3000
   ```

2. **Buka di Browser**
   - Buka browser: `http://localhost:3000`
   - Harus muncul halaman Arofahajj

### 🚀 Step 6.2: Test Fitur Dasar

1. **Test Navigasi**
   - Klik menu-menu yang ada
   - Pastikan semua halaman bisa diakses

2. **Test Form Registrasi**
   - Coba daftar akun baru
   - Isi form dan submit
   - Cek apakah data masuk ke database

3. **Test Login**
   - Coba login dengan akun yang sudah dibuat
   - Pastikan berhasil masuk

### ✅ Checklist Running:
- [ ] Development server berjalan
- [ ] Bisa akses http://localhost:3000
- [ ] Halaman utama muncul dengan benar
- [ ] Navigasi berfungsi
- [ ] Form registrasi berfungsi
- [ ] Login berfungsi

---

## 7. TESTING & VERIFIKASI

### 🧪 Step 7.1: Test Database Connection

1. **Buka phpMyAdmin**
   - Buka: `http://localhost/phpmyadmin`
   - Pilih database `arofahajj_db`
   - Klik tab "Structure"
   - Harus muncul tabel-tabel seperti:
     - users
     - packages
     - orders
     - dll.

2. **Test Data Entry**
   - Registrasi user baru melalui website
   - Cek di phpMyAdmin → tabel users
   - Harus muncul data user baru

### 🧪 Step 7.2: Test API Endpoints

1. **Test API dengan Browser**
   - Buka: `http://localhost:3000/api/auth/register`
   - Harus muncul JSON response

2. **Test dengan Postman (opsional)**
   - Install Postman
   - Test endpoint API yang ada
   - Pastikan response sesuai

### ✅ Checklist Testing:
- [ ] Database connection berhasil
- [ ] Data tersimpan dengan benar
- [ ] API endpoints berfungsi
- [ ] Semua fitur utama berjalan

---

## 8. DEPLOY KE SHARED HOSTING

### 🌐 Step 8.1: Persiapan untuk Production

1. **Build Project untuk Production**
   ```bash
   npm run build
   ```
   - Tunggu proses build selesai
   - Harus muncul "Build completed"

2. **Test Production Build**
   ```bash
   npm start
   ```
   - Test di: `http://localhost:3000`
   - Pastikan semua berfungsi

### 🌐 Step 8.2: Setup di Shared Hosting

#### Untuk cPanel Hosting:

1. **Login ke cPanel**
   - Buka: `https://domainanda.com:2083`
   - Login dengan username dan password hosting

2. **Setup Database di Hosting**
   - Cari "MySQL Databases"
   - Buat database baru: `arofahajj_db`
   - Buat user database
   - Hubungkan user dengan database

3. **Upload File Project**
   - Buka "File Manager"
   - Upload folder project ke `public_html`
   - Extract file ZIP jika perlu

4. **Install Node.js di cPanel**
   - Cari "Setup Node.js App"
   - Pilih versi Node.js (sama dengan development)
   - Set "Application root": `/public_html`
   - Set "Application URL": `https://domainanda.com`
   - Set "Application startup file": `server.js`
   - Klik "Create"

5. **Update Environment Variables**
   - Di Node.js setup, klik "Edit"
   - Update DATABASE_URL dengan database hosting
   - Update NEXTAUTH_URL dengan domain hosting
   - Klik "Save"

6. **Run NPM Install**
   - Di Node.js setup, klik "Run NPM Install"
   - Tunggu proses selesai

7. **Run Database Migration**
   - Di "Terminal" cPanel, jalankan:
   ```bash
   cd public_html
   npx prisma db push
   ```

8. **Restart Application**
   - Klik "Restart" di Node.js setup

### 🌐 Step 8.3: Verifikasi Production

1. **Test Website**
   - Buka: `https://domainanda.com`
   - Pastikan website muncul dengan benar

2. **Test Fitur**
   - Test registrasi, login, dan fitur lainnya
   - Pastikan semua berfungsi

### ✅ Checklist Production:
- [ ] Build production berhasil
- [ ] Database hosting sudah setup
- [ ] File sudah di-upload
- [ ] Node.js app sudah terinstall
- [ ] Environment variables sudah di-update
- [ ] Website bisa diakses online
- [ ] Semua fitur berfungsi di production

---

## 9. TROUBLESHOOTING

### 🔧 Common Issues & Solutions:

#### Issue 1: Port 3000 Already in Use
**Problem:** `Error: listen EADDRINUSE :::3000`
**Solution:**
```bash
# Kill process di port 3000
npx kill-port 3000
# Atau restart komputer
```

#### Issue 2: Database Connection Failed
**Problem:** `Can't connect to MySQL server`
**Solution:**
- Pastikan XAMPP MySQL sudah running
- Cek username, password, dan nama database di .env
- Restart XAMPP MySQL service

#### Issue 3: npm install Error
**Problem:** `npm ERR! code ERESOLVE`
**Solution:**
```bash
# Clear npm cache
npm cache clean --force
# Delete node_modules dan package-lock.json
rmdir /s node_modules
del package-lock.json
# Install ulang
npm install
```

#### Issue 4: Prisma Generate Error
**Problem:** `Error: P3001`
**Solution:**
- Cek DATABASE_URL di .env
- Pastikan database sudah dibuat
- Restart terminal/command prompt

#### Issue 5: Build Failed
**Problem:** `Build failed`
**Solution:**
- Cek error message di terminal
- Pastikan semua dependencies terinstall
- Cek file .env untuk production

### 📞 Bantuan Tambahan:
- **Documentation:** Lihat folder `docs/` di project
- **GitHub Issues:** https://github.com/arofahajj/platform/issues
- **Community:** Join Discord/Telegram group
- **Email:** support@arofahajj.com

---

## 🎉 SELAMAT! ANDA BERHASIL!

### ✅ Final Checklist:
- [ ] ✅ XAMPP terinstall dan running
- [ ] ✅ Node.js terinstall
- [ ] ✅ Project berhasil di-download
- [ ] ✅ Database setup selesai
- [ ] ✅ Environment terkonfigurasi
- [ ] ✅ Project berjalan di localhost
- [ ] ✅ Semua fitur berfungsi
- [ ] ✅ Website berhasil di-deploy ke hosting

### 🎯 Next Steps:
1. **Customize Design:** Ubah warna, logo, dan tampilan
2. **Add Features:** Tambah fitur baru sesuai kebutuhan
3. **Optimize Performance:** Setup caching dan CDN
4. **Marketing:** Promosikan website Anda
5. **Maintenance:** Rutin backup dan update

---

## 📞 Kontak Support

Jika Anda mengalami masalah atau pertanyaan:
- **Email:** support@arofahajj.com
- **WhatsApp:** +62 812-3456-7890
- **Documentation:** https://docs.arofahajj.com
- **YouTube Tutorial:** https://youtube.com/@arofahajj

---

## 📝 Catatan Penting

1. **Security:** Jangan share file .env ke publik!
2. **Backup:** Rutin backup database dan file
3. **Update:** Selalu update dependencies untuk security
4. **Monitor:** Pantau error dan performance
5. **Testing:** Test semua fitur sebelum production

---

**Created by:** Arofahajj Development Team  
**Last Updated:** 24 Juni 2024  
**Version:** 1.0.0

---

*Terima kasih telah menggunakan panduan ini! Semoga sukses dengan project Arofahajj Anda! 🚀*