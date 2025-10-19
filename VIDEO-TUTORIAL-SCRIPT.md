# 🎥 VIDEO TUTORIAL SCRIPT
## Instalasi Arofahajj Platform dari Nol Hingga Online

---

## 📹 VIDEO SERIES OUTLINE

### Episode 1: Persiapan & Instalasi Software (15 menit)
### Episode 2: Setup Database & Project (20 menit)
### Episode 3: Konfigurasi & Running Local (25 menit)
### Episode 4: Testing & Production Build (15 menit)
### Episode 5: Deploy ke Shared Hosting (25 menit)

---

## 🎬 EPISODE 1: PERSIAPAN & INSTALASI SOFTWARE

### [00:00 - 01:00] Introduction
```
🎵 Upbeat intro music

🎤 Host: "Halo teman-teman! Selamat datang di video tutorial Arofahajj!
Saya akan memandu kalian dari nol hingga website berjalan online.
Tidak perlu pengalaman programming, ikuti saja langkah demi langkah!"
```

### [01:00 - 03:00] System Requirements
```
🎤 Host: "Pertama, pastikan laptop kalian memenuhi requirements:
- RAM minimal 8GB (recommended 16GB)
- Storage 20GB free space
- OS Windows 10/11, macOS, atau Ubuntu
- Koneksi internet stabil

Kalau sudah siap, kita mulai!"
```

### [03:00 - 08:00] Install XAMPP
```
🎤 Host: "Langkah pertama, install XAMPP.
Buka browser, ketik apachefriends.org"

🖥️ Screen recording:
- Navigate to apachefriends.org
- Click download for Windows
- Show installer download progress
- Run installer as administrator
- Show installation steps
- Select Apache and MySQL only
- Complete installation

🎤 Host: "Setelah install, buka XAMPP Control Panel.
Klik Start pada Apache dan MySQL.
Lihat, backgroundnya berubah hijau, berarti sudah running!"
```

### [08:00 - 12:00] Verify XAMPP
```
🎤 Host: "Sekarang kita test apakah XAMPP sudah berjalan.
Buka browser, ketik localhost"

🖥️ Screen recording:
- Open browser
- Type localhost
- Show XAMPP welcome page

🎤 Host: "Perfect! XAMPP sudah terinstall dengan benar."
```

### [12:00 - 15:00] Install Node.js
```
🎤 Host: "Selanjutnya, install Node.js.
Buka nodejs.org dan download versi LTS"

🖥️ Screen recording:
- Navigate to nodejs.org
- Click LTS download
- Run installer
- Show installation steps
- Complete installation
- Restart computer

🎤 Host: "Setelah restart, buka Command Prompt dan test instalasi"
```

---

## 🎬 EPISODE 2: SETUP DATABASE & PROJECT

### [00:00 - 02:00] Verify Node.js
```
🎤 Host: "Kita cek dulu apakah Node.js sudah terinstall dengan benar"

🖥️ Screen recording:
- Open Command Prompt
- Type: node --version
- Show version output
- Type: npm --version
- Show version output

🎤 Host: "Great! Node.js sudah terinstall"
```

### [02:00 - 08:00] Create Database
```
🎤 Host: "Sekarang kita buat database untuk aplikasi kita"

🖥️ Screen recording:
- Open browser
- Go to localhost/phpmyadmin
- Click "New" tab
- Type database name: arofahajj_db
- Click "Create"
- Go to "User accounts" tab
- Click "Add user account"
- Fill in user details:
  - Username: arofahajj_user
  - Host: localhost
  - Password: arofahajj123
- Check "Grant all privileges"
- Select database: arofahajj_db
- Click "Go"

🎤 Host: "Database sudah siap digunakan!"
```

### [08:00 - 15:00] Download Project
```
🎤 Host: "Selanjutnya, download project Arofahajj dari GitHub"

🖥️ Screen recording:
- Open browser
- Go to github.com/arofahajj/platform
- Click "Code" → "Download ZIP"
- Show download progress
- Open Downloads folder
- Right-click ZIP file
- Extract to C:\xampp\htdocs\arofahajj
- Show extraction progress
- Open extracted folder
- Show folder structure

🎤 Host: "Project sudah ada di folder htdocs"
```

---

## 🎬 EPISODE 3: KONFIGURASI & RUNNING LOCAL

### [00:00 - 05:00] Environment Setup
```
🎤 Host: "Sekarang kita setup environment file"

🖥️ Screen recording:
- Open Command Prompt
- Navigate to project folder: cd C:\xampp\htdocs\arofahajj
- Copy .env.example to .env: copy .env.example .env
- Open .env file with Notepad
- Show file contents
- Edit DATABASE_URL: mysql://arofahajj_user:arofahajj123@localhost:3306/arofahajj_db
- Edit NEXTAUTH_URL: http://localhost:3000
- Generate random secret for NEXTAUTH_SECRET
- Save file

🎤 Host: "Environment file sudah siap!"
```

### [05:00 - 12:00] Install Dependencies
```
🎤 Host: "Langkah berikutnya, install semua dependencies yang dibutuhkan"

🖥️ Screen recording:
- In terminal, type: npm install
- Show installation progress
- Wait for completion
- Show success message
- Install Prisma CLI: npm install -g prisma
- Show installation success

🎤 Host: "Dependencies sudah terinstall"
```

### [12:00 - 18:00] Database Setup
```
🎤 Host: "Sekarang kita setup database schema"

🖥️ Screen recording:
- Type: npx prisma generate
- Show generation success
- Type: npx prisma db push
- Show database push success
- (Optional) Type: npm run db:seed
- Show seed success

🎤 Host: "Database sudah siap dengan semua tabel yang dibutuhkan"
```

### [18:00 - 25:00] Run Development Server
```
🎤 Host: "Saatnya menjalankan aplikasi!"

🖥️ Screen recording:
- Type: npm run dev
- Show compilation progress
- Show server ready message
- Open browser
- Go to localhost:3000
- Show Arofahajj homepage
- Navigate through different pages
- Test registration form
- Fill in registration details
- Submit form
- Show success message
- Test login with new account
- Show successful login

🎤 Host: "Aplikasi sudah berjalan dengan sempurna!"
```

---

## 🎬 EPISODE 4: TESTING & PRODUCTION BUILD

### [00:00 - 05:00] Database Testing
```
🎤 Host: "Mari kita test apakah data tersimpan dengan benar di database"

🖥️ Screen recording:
- Open phpMyAdmin
- Select arofahajj_db
- Click "Structure" tab
- Show all tables created
- Click "users" table
- Click "Browse" tab
- Show new user data from registration
- Verify data integrity

🎤 Host: "Data tersimpan dengan benar!"
```

### [05:00 - 10:00] API Testing
```
🎤 Host: "Sekarang kita test API endpoints"

🖥️ Screen recording:
- Open browser
- Go to localhost:3000/api/auth/register
- Show JSON response
- Test other API endpoints
- Show proper responses

🎤 Host: "API berfungsi dengan baik"
```

### [10:00 - 15:00] Production Build
```
🎤 Host: "Saatnya build aplikasi untuk production"

🖥️ Screen recording:
- Stop development server (Ctrl+C)
- Type: npm run build
- Show build progress
- Show build completion
- Type: npm start
- Show production server starting
- Open browser to localhost:3000
- Test application in production mode
- Stop production server

🎤 Host: "Production build berhasil!"
```

---

## 🎬 EPISODE 5: DEPLOY KE SHARED HOSTING

### [00:00 - 05:00] Hosting Preparation
```
🎤 Host: "Sekarang kita deploy aplikasi ke shared hosting"

🖥️ Screen recording:
- Open browser
- Go to cpanel domain:2083
- Login to cPanel
- Show cPanel dashboard

🎤 Host: "Pertama, kita setup database di hosting"
```

### [05:00 - 12:00] Hosting Database Setup
```
🎤 Host: "Setup database di hosting"

🖥️ Screen recording:
- Find and click "MySQL Databases"
- Create new database: arofahajj_db
- Create new database user
- Set password
- Grant all privileges
- Note database credentials

🎤 Host: "Database hosting sudah siap"
```

### [12:00 - 18:00] Upload Project
```
🎤 Host: "Upload project files ke hosting"

🖥️ Screen recording:
- Open File Manager
- Navigate to public_html
- Upload project ZIP file
- Extract ZIP file
- Delete ZIP file
- Show extracted files

🎤 Host: "Project sudah di-upload ke hosting"
```

### [18:00 - 25:00] Node.js Setup
```
🎤 Host: "Setup Node.js application di hosting"

🖥️ Screen recording:
- Find "Setup Node.js App"
- Click "Create Application"
- Configure:
  - Node.js version: 20.x.x
  - Application mode: Production
  - Application root: /public_html
  - Application URL: https://yourdomain.com
  - Application startup file: server.js
- Click "Create"
- Click "Run NPM Install"
- Wait for installation
- Click "Edit" for environment variables
- Add DATABASE_URL with hosting credentials
- Add NEXTAUTH_URL with domain
- Add NEXTAUTH_SECRET
- Add NEXT_PUBLIC_APP_URL
- Click "Save"
- Open Terminal in cPanel
- Navigate to public_html
- Run: npx prisma db push
- Run: npx prisma generate
- Go back to Node.js setup
- Click "Restart"

🎤 Host: "Aplikasi sudah di-deploy!"
```

### [25:00 - 30:00] Final Verification
```
🎤 Host: "Mari kita test aplikasi di domain"

🖥️ Screen recording:
- Open browser
- Go to https://yourdomain.com
- Show website loading
- Test registration
- Test login
- Test all features
- Show everything working

🎤 Host: "Selamat! Website Arofahajj sudah online! 🎉"
```

---

## 🎬 OUTRO & CLOSING

### [30:00 - 32:00] Recap & Summary
```
🎤 Host: "Hari ini kita telah berhasil:
✅ Install XAMPP dan Node.js
✅ Setup database
✅ Download dan konfigurasi project
✅ Jalankan aplikasi secara lokal
✅ Test semua fitur
✅ Build untuk production
✅ Deploy ke shared hosting
✅ Website online dan berfungsi!

🎵 Outro music starts

🎤 Host: "Terima kasih telah mengikuti tutorial ini!
Jangan lupa subscribe, like, dan share video ini.
Kalau ada pertanyaan, tulis di komentar ya.
See you di video berikutnya!"
```

---

## 📹 PRODUCTION NOTES

### Equipment Needed:
- 📹 Screen recording software (OBS Studio)
- 🎤 Microphone (USB mic recommended)
- 💻 Computer with good specs
- 🌐 Stable internet connection

### Recording Tips:
- Record in 1080p resolution
- Use clear audio
- Show mouse cursor
- Zoom in on important details
- Add text overlays for key commands
- Use background music (royalty-free)

### Editing Notes:
- Add intro/outro music
- Include text overlays
- Add progress indicators
- Include timestamps
- Add closed captions
- Include resource links in description

---

## 📚 ADDITIONAL RESOURCES

### Links to Include:
- XAMPP Download: https://www.apachefriends.org/
- Node.js Download: https://nodejs.org/
- GitHub Repository: https://github.com/arofahajj/platform
- Documentation: https://docs.arofahajj.com
- Support Email: support@arofahajj.com

### Video Chapters:
- 0:00 Introduction
- 1:00 System Requirements
- 3:00 Install XAMPP
- 8:00 Verify XAMPP
- 12:00 Install Node.js
- 15:00 Create Database
- 22:00 Download Project
- 30:00 Environment Setup
- 35:00 Install Dependencies
- 42:00 Database Setup
- 48:00 Run Development Server
- 55:00 Database Testing
- 60:00 API Testing
- 65:00 Production Build
- 70:00 Hosting Setup
- 75:00 Upload Project
- 80:00 Node.js Setup
- 85:00 Final Verification
- 90:00 Conclusion

---

**Created by:** Arofahajj Development Team  
**Video Duration:** 90 minutes total  
**Difficulty Level:** Beginner Friendly  
**Last Updated:** 24 Juni 2024

---

*Happy Coding! 💻✨*