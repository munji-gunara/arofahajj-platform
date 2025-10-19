# 📋 CHECKLIST INSTALASI AROFAHAJJ
## Panduan Visual Pemula dari Nol Hingga Online

---

## 🎯 OVERVIEW

| Tahap | Estimasi Waktu | Difficulty Level |
|-------|----------------|------------------|
| 1. Persiapan Awal | 15 menit | ⭐ |
| 2. Instalasi Software | 30 menit | ⭐⭐ |
| 3. Setup Database | 15 menit | ⭐⭐ |
| 4. Download Project | 10 menit | ⭐ |
| 5. Konfigurasi | 45 menit | ⭐⭐⭐ |
| 6. Running Local | 15 menit | ⭐⭐ |
| 7. Testing | 20 menit | ⭐⭐ |
| 8. Production Build | 20 menit | ⭐⭐⭐ |
| 9. Deploy Hosting | 60 menit | ⭐⭐⭐⭐ |

**Total Estimasi: 3.5 jam**

---

## 📝 CHECKLIST INTERAKTIF

### 🏁 TAHAP 1: PERSIAPAN AWAL (15 menit)

#### ✅ Hardware & Software Check
- [ ] **Laptop/PC Minimum Specs**
  - [ ] RAM: 8GB+ (16GB recommended)
  - [ ] Storage: 20GB free space
  - [ ] OS: Windows 10/11, macOS, Ubuntu 18.04+
  
- [ ] **Software Requirements**
  - [ ] Browser modern (Chrome/Firefox/Edge)
  - [ ] Koneksi internet stabil
  - [ ] Text editor (VS Code recommended)

#### 🎯 Target Hasil:
```
✅ PC/Laptop siap untuk instalasi
✅ Internet berfungsi dengan baik
✅ Browser dan text editor terinstall
```

---

### 📦 TAHAP 2: INSTALASI SOFTWARE (30 menit)

#### ✅ Install XAMPP
- [ ] **Download XAMPP**
  - [ ] Visit: https://www.apachefriends.org/
  - [ ] Download versi terbaru untuk OS Anda
  - [ ] Save file installer

- [ ] **Install XAMPP**
  - [ ] Run installer as Administrator
  - [ ] Next → Next → Next (default settings)
  - [ ] Centang: ✅ Apache ✅ MySQL
  - [ ] Uncheck: ❌ FileZilla ❌ Mercury ❌ Tomcat
  - [ ] Install → Finish

- [ ] **Start XAMPP Services**
  - [ ] Buka XAMPP Control Panel
  - [ ] Click "Start" pada Apache
  - [ ] Click "Start" pada MySQL
  - [ ] Verify: Background hijau ✅

#### ✅ Install Node.js
- [ ] **Download Node.js**
  - [ ] Visit: https://nodejs.org/
  - [ ] Click "LTS" (Long Term Support)
  - [ ] Download installer

- [ ] **Install Node.js**
  - [ ] Run installer
  - [ ] Next → Next → Next → Install → Finish
  - [ ] Restart komputer

- [ ] **Verify Installation**
  - [ ] Open Command Prompt/Terminal
  - [ ] Type: `node --version` → Should show: `v20.x.x`
  - [ ] Type: `npm --version` → Should show: `10.x.x`

#### 🎯 Target Hasil:
```
✅ XAMPP terinstall dengan Apache + MySQL running
✅ Node.js terinstall dan terverifikasi
✅ Bisa akses http://localhost (XAMPP welcome page)
```

---

### 🗄️ TAHAP 3: SETUP DATABASE (15 menit)

#### ✅ Create Database
- [ ] **Open phpMyAdmin**
  - [ ] Browser: http://localhost/phpmyadmin
  - [ ] Login (default: no password)

- [ ] **Create Database**
  - [ ] Click "New" tab
  - [ ] Database name: `arofahajj_db`
  - [ ] Click "Create"

- [ ] **Create User**
  - [ ] Click "User accounts" tab
  - [ ] Click "Add user account"
  - [ ] User name: `arofahajj_user`
  - [ ] Host name: `localhost`
  - [ ] Password: `arofahajj123`
  - [ ] Check: "Grant all privileges on database name"
  - [ ] Select database: `arofahajj_db`
  - [ ] Click "Go"

#### 🎯 Target Hasil:
```
✅ Database 'arofahajj_db' created
✅ User 'arofahajj_user' created with privileges
✅ Database ready for connection
```

---

### 📁 TAHAP 4: DOWNLOAD PROJECT (10 menit)

#### ✅ Download & Extract
- [ ] **Download from GitHub**
  - [ ] Visit: https://github.com/arofahajj/platform
  - [ ] Click "Code" → "Download ZIP"
  - [ ] Save to Downloads folder

- [ ] **Extract Project**
  - [ ] Open Downloads folder
  - [ ] Right-click ZIP file → "Extract All..."
  - [ ] Extract to: 
    - Windows: `C:\xampp\htdocs\arofahajj`
    - macOS: `/Applications/XAMPP/htdocs/arofahajj`

- [ ] **Verify Structure**
  - [ ] Open folder `arofahajj`
  - [ ] Should contain:
    ```
    📁 src/
    📁 public/
    📄 package.json
    📄 next.config.js
    📄 tailwind.config.js
    📁 prisma/
    📄 .env.example
    ```

#### 🎯 Target Hasil:
```
✅ Project downloaded and extracted
✅ Folder structure correct
✅ Ready for configuration
```

---

### ⚙️ TAHAP 5: KONFIGURASI (45 menit)

#### ✅ Environment Setup
- [ ] **Open Terminal in Project Folder**
  - [ ] Command Prompt/Terminal
  - [ ] Navigate: `cd C:\xampp\htdocs\arofahajj`

- [ ] **Create .env File**
  - [ ] Copy: `copy .env.example .env`
  - [ ] Open .env file with Notepad/VS Code

- [ ] **Edit .env File**
  ```env
  # Database
  DATABASE_URL="mysql://arofahajj_user:arofahajj123@localhost:3306/arofahajj_db"
  
  # NextAuth
  NEXTAUTH_URL="http://localhost:3000"
  NEXTAUTH_SECRET="your-super-secret-random-string-here-make-it-long"
  
  # App URL
  NEXT_PUBLIC_APP_URL="http://localhost:3000"
  
  # Payment (kosongkan dulu untuk development)
  MIDTRANS_CLIENT_KEY=""
  MIDTRANS_SERVER_KEY=""
  
  # Email (kosongkan dulu untuk development)
  RESEND_API_KEY=""
  
  # ZAI SDK (kosongkan dulu untuk development)
  ZAI_API_KEY=""
  ```
  - [ ] Save .env file

#### ✅ Install Dependencies
- [ ] **Install Node Dependencies**
  ```bash
  npm install
  ```
  - [ ] Wait for completion (5-10 minutes)
  - [ ] Should see: "added xxx packages in yyy seconds"

- [ ] **Install Prisma CLI**
  ```bash
  npm install -g prisma
  ```

#### ✅ Database Setup
- [ ] **Generate Prisma Client**
  ```bash
  npx prisma generate
  ```
  - [ ] Should see: "Prisma Client generated"

- [ ] **Push Database Schema**
  ```bash
  npx prisma db push
  ```
  - [ ] Should see: "Database schema pushed"

- [ ] **(Optional) Seed Data**
  ```bash
  npm run db:seed
  ```

#### 🎯 Target Hasil:
```
✅ .env file created and configured
✅ All dependencies installed
✅ Database schema pushed
✅ Database tables created
```

---

### 🚀 TAHAP 6: RUNNING LOCAL (15 menit)

#### ✅ Start Development Server
- [ ] **Start Server**
  ```bash
  npm run dev
  ```
  - [ ] Wait for compilation
  - [ ] Should see: "ready - started server on 0.0.0.0:3000"

- [ ] **Open Browser**
  - [ ] Visit: http://localhost:3000
  - [ ] Should see Arofahajj homepage

#### ✅ Basic Testing
- [ ] **Test Navigation**
  - [ ] Click all menu items
  - [ ] Verify pages load correctly

- [ ] **Test Registration**
  - [ ] Click "Register" button
  - [ ] Fill registration form
  - [ ] Submit form
  - [ ] Verify success message

- [ ] **Test Login**
  - [ ] Click "Login" button
  - [ ] Enter credentials
  - [ ] Verify successful login

#### 🎯 Target Hasil:
```
✅ Development server running
✅ Website accessible at localhost:3000
✅ Registration and login working
✅ Basic navigation functional
```

---

### 🧪 TAHAP 7: TESTING (20 menit)

#### ✅ Database Testing
- [ ] **Verify Data Storage**
  - [ ] Open: http://localhost/phpmyadmin
  - [ ] Select database: `arofahajj_db`
  - [ ] Click "Structure" tab
  - [ ] Should see tables: users, packages, orders, etc.

- [ ] **Test User Registration**
  - [ ] Register new user via website
  - [ ] Check phpMyAdmin → users table
  - [ ] Verify new user data exists

#### ✅ API Testing
- [ ] **Test API Endpoints**
  - [ ] Visit: http://localhost:3000/api/auth/register
  - [ ] Should see JSON response
  - [ ] Test other API endpoints if needed

#### ✅ Functionality Testing
- [ ] **Test All Major Features**
  - [ ] User registration/login
  - [ ] Dashboard access
  - [ ] Package browsing
  - [ ] Order creation
  - [ ] Profile management

#### 🎯 Target Hasil:
```
✅ Database connection working
✅ Data storing correctly
✅ API endpoints responding
✅ All major features functional
```

---

### 🏗️ TAHAP 8: PRODUCTION BUILD (20 menit)

#### ✅ Build for Production
- [ ] **Stop Development Server**
  - [ ] Press `Ctrl + C` in terminal

- [ ] **Build Project**
  ```bash
  npm run build
  ```
  - [ ] Wait for build completion
  - [ ] Should see: "Build completed"

- [ ] **Test Production Build**
  ```bash
  npm start
  ```
  - [ ] Visit: http://localhost:3000
  - [ ] Verify everything works

- [ ] **Stop Production Server**
  - [ ] Press `Ctrl + C`

#### 🎯 Target Hasil:
```
✅ Production build successful
✅ All features working in production mode
✅ Ready for deployment
```

---

### 🌐 TAHAP 9: DEPLOY KE HOSTING (60 menit)

#### ✅ Prepare Hosting Environment
- [ ] **Login to cPanel**
  - [ ] Visit: https://yourdomain.com:2083
  - [ ] Enter hosting credentials

- [ ] **Setup Database**
  - [ ] Find "MySQL Databases"
  - [ ] Create database: `arofahajj_db`
  - [ ] Create database user
  - [ ] Grant privileges
  - [ ] Note database credentials

#### ✅ Upload Files
- [ ] **Upload Project**
  - [ ] Open "File Manager"
  - [ ] Navigate to `public_html`
  - [ ] Upload project ZIP file
  - [ ] Extract ZIP file
  - [ ] Delete ZIP file

#### ✅ Setup Node.js Application
- [ ] **Configure Node.js**
  - [ ] Find "Setup Node.js App"
  - [ ] Create application:
    - Node.js version: 20.x.x
    - Application mode: Production
    - Application root: `/public_html`
    - Application URL: `https://yourdomain.com`
    - Application startup file: `server.js`
  - [ ] Click "Create"

- [ ] **Install Dependencies**
  - [ ] In Node.js setup, click "Run NPM Install"
  - [ ] Wait for completion

- [ ] **Configure Environment**
  - [ ] Click "Edit" in Node.js setup
  - [ ] Add environment variables:
    ```
    DATABASE_URL=mysql://user:pass@localhost:3306/db_name
    NEXTAUTH_URL=https://yourdomain.com
    NEXTAUTH_SECRET=your-secret-string
    NEXT_PUBLIC_APP_URL=https://yourdomain.com
    ```
  - [ ] Click "Save"

#### ✅ Database Migration
- [ ] **Run Database Setup**
  - [ ] Open "Terminal" in cPanel
  - [ ] Navigate: `cd public_html`
  - [ ] Run: `npx prisma db push`
  - [ ] Run: `npx prisma generate`

#### ✅ Final Setup
- [ ] **Restart Application**
  - [ ] Click "Restart" in Node.js setup
  - [ ] Wait for application to start

- [ ] **Verify Deployment**
  - [ ] Visit: https://yourdomain.com
  - [ ] Test all features
  - [ ] Verify database connection

#### 🎯 Target Hasil:
```
✅ Website live at your domain
✅ All features working in production
✅ Database connected and functional
✅ Ready for public access
```

---

## 🔧 TROUBLESHOOTING GUIDE

### Common Issues & Solutions

| Issue | Symptoms | Solution |
|-------|----------|----------|
| **Port 3000 in use** | `Error: listen EADDRINUSE :::3000` | `npx kill-port 3000` |
| **Database connection failed** | `Can't connect to MySQL server` | Check XAMPP MySQL, verify .env credentials |
| **npm install error** | `npm ERR! code ERESOLVE` | `npm cache clean --force` → Delete node_modules → Reinstall |
| **Prisma error** | `Error: P3001` | Check DATABASE_URL in .env file |
| **Build failed** | Various error messages | Check terminal output, fix errors, retry |

### 🆘 Get Help
- **Documentation:** Check `docs/` folder
- **GitHub Issues:** Create new issue
- **Email:** support@arofahajj.com
- **WhatsApp:** +62 812-3456-7890

---

## 🎉 CELEBRATION TIME! 🎉

### ✅ FINAL VERIFICATION CHECKLIST

- [ ] **Local Development**
  - [ ] XAMPP running properly
  - [ ] Node.js installed
  - [ ] Project runs on localhost:3000
  - [ ] All features working locally

- [ ] **Production Deployment**
  - [ ] Website accessible online
  - [ ] Database connected
  - [ ] All features working in production
  - [ ] SSL certificate active (if applicable)

- [ ] **Post-Deployment**
  - [ ] Test user registration
  - [ ] Test login functionality
  - [ ] Test all major features
  - [ ] Check mobile responsiveness
  - [ ] Verify performance

---

## 📞 CONTACT & SUPPORT

| Contact Method | Details |
|----------------|---------|
| **Email** | support@arofahajj.com |
| **WhatsApp** | +62 812-3456-7890 |
| **Documentation** | https://docs.arofahajj.com |
| **YouTube** | https://youtube.com/@arofahajj |
| **Community** | Discord/Telegram Group |

---

## 📝 NOTES & REMINDERS

1. **🔒 Security:** Never share your .env file!
2. **💾 Backup:** Regular backup of database and files
3. **🔄 Updates:** Keep dependencies updated
4. **📊 Monitor:** Monitor performance and errors
5. **🧪 Test:** Test thoroughly before production

---

## 🏁 CONCLUSION

**Selamat! 🎉 Anda telah berhasil:**
- ✅ Menginstall development environment
- ✅ Setup database dan konfigurasi
- ✅ Menjalankan project secara lokal
- ✅ Testing semua fitur
- ✅ Deploy ke production hosting
- ✅ Meluncurkan website Arofahajj!

**Anda sekarang siap untuk:**
- 🎨 Customize design sesuai brand Anda
- 🚀 Tambah fitur baru
- 📈 Optimasi performa
- 📢 Promosikan website Anda
- 🔧 Maintenance rutin

---

**Created by:** Arofahajj Development Team  
**Last Updated:** 24 Juni 2024  
**Version:** 1.0.0

---

*Terima kasih telah menggunakan panduan ini! Semoga sukses dengan project Arofahajj Anda! 🚀*

---

## 📄 DOWNLOAD RESOURCES

- [📥 Download Checklist CSV](./CHECKLIST-INSTALASI.csv)
- [📥 Download Documentation Package](./docs/)
- [📥 Download Video Tutorial](https://youtube.com/@arofahajj)
- [📥 Download Project Files](https://github.com/arofahajj/platform)

---

**Happy Coding! 💻✨**