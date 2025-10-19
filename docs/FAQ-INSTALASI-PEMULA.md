# ❓ FAQ - PERTANYAAN YANG SERING DITANYAKAN
## Instalasi Arofahajj Platform untuk Pemula

---

## 📋 DAFTAR ISI

### [🖥️ SETUP & INSTALASI](#-setup--instalasi)
### [🗄️ DATABASE](#️-database)
### [⚙️ KONFIGURASI](#️-konfigurasi)
### [🚀 RUNNING & TESTING](#-running--testing)
### [🌐 DEPLOY & HOSTING](#-deploy--hosting)
### [🔧 TROUBLESHOOTING](#-troubleshooting)
### [💡 TIPS & TRICKS](#-tips--tricks)
### [📞 SUPPORT](#-support)

---

## 🖥️ SETUP & INSTALASI

### Q: Apakah saya bisa install di laptop dengan RAM 4GB?
**A:** Bisa, tapi akan sangat lambat. Direkomendasikan minimal 8GB untuk pengalaman yang lebih baik. Dengan RAM 4GB, proses build bisa memakan waktu 10-15 menit.

### Q: Apakah harus menggunakan XAMPP? Bisa pakai WAMP/MAMP?
**A:** Bisa! XAMPP yang direkomendasikan karena cross-platform. Yang penting:
- Apache web server
- MySQL database
- phpMyAdmin untuk management database

### Q: Saya pakai macOS, apakah tutorialnya sama?
**A:** Ya, sama saja! Perbedaan hanya:
- Path folder: `/Applications/XAMPP/htdocs/`
- Command terminal: `cp` bukan `copy`
- Installer file: .dmg bukan .exe

### Q: Node.js versi berapa yang harus diinstall?
**A:** Gunakan versi LTS (Long Term Support). Saat ini versi 20.x.x. Jangan gunakan versi experimental/preview.

### Q: Apakah harus restart komputer setelah install Node.js?
**A:** Direkomendasikan untuk memastikan PATH environment terupdate dengan benar.

---

## 🗄️ DATABASE

### Q: Kenapa harus buat database user terpisah?
**A:** Untuk security dan best practice:
- User terpisah memiliki hak akses terbatas
- Lebih aman daripada menggunakan root user
- Memudahkan management di production

### Q: Password database harus sama dengan contoh?
**A:** Tidak harus, tapi:
- Gunakan password yang kuat
- Catat password tersebut
- Input yang sama di file .env

### Q: Apa bedanya `npx prisma db push` dengan `npx prisma migrate dev`?
**A:** 
- `db push`: Langsung push schema ke database (untuk development)
- `migrate dev`: Buat migration file (untuk production)

### Q: Data saya hilang saat run `npx prisma db push`?
**A:** Tidak, `db push` tidak akan menghapus data yang sudah ada. Tapi selalu backup data penting!

---

## ⚙️ KONFIGURASI

### Q: Apa itu file .env dan kenapa penting?
**A:** File .env berisi:
- Database credentials
- API keys
- Secret keys
- Environment-specific settings

**JANGAN PERNAH UPLOAD FILE .ENV KE GITHUB!**

### Q: Bagaimana cara generate NEXTAUTH_SECRET yang aman?
**A:** Buka terminal dan ketik:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
Copy hasilnya ke file .env.

### Q: Apakah harus mengisi semua API keys di .env?
**A:** Untuk development, bisa dikosongkan dulu:
```
MIDTRANS_CLIENT_KEY=""
MIDTRANS_SERVER_KEY=""
RESEND_API_KEY=""
ZAI_API_KEY=""
```

### Q: Saya lupa password database, bagaimana?
**A:** Reset password melalui phpMyAdmin:
1. Buka phpMyAdmin
2. Klik tab "User accounts"
3. Klik "Edit privileges" pada user
4. Klik "Change password"
5. Update password di file .env

---

## 🚀 RUNNING & TESTING

### Q: Kenapa port 3000 tidak bisa diakses?
**A:** Kemungkinan port sudah digunakan. Solusi:
```bash
npx kill-port 3000
```
Atau restart komputer.

### Q: Berapa lama `npm install` biasanya?
**A:** Tergantung internet:
- Internet cepat: 2-5 menit
- Internet normal: 5-10 menit
- Internet lambat: 10-20 menit

### Q: Apa artinya error "Module not found"?
**A:** Dependencies tidak terinstall dengan benar. Solusi:
```bash
npm cache clean --force
rmdir /s node_modules
del package-lock.json
npm install
```

### Q: Kenapa website blank/hitam?
**A:** Cek:
1. Apakah development server running?
2. Buka browser developer tools (F12)
3. Lihat console untuk error messages
4. Biasanya masalah di environment variables

---

## 🌐 DEPLOY & HOSTING

### Q: Apakah harus menggunakan cPanel hosting?
**A:** Tidak, tapi paling mudah untuk pemula. Alternatif:
- Plesk panel
- DirectAdmin
- VPS dengan manual setup
- Cloud hosting (Vercel, Netlify)

### Q: Berapa biaya shared hosting?
**A:** Bervariasi:
- Basic: Rp50.000 - Rp100.000/bulan
- Standard: Rp100.000 - Rp200.000/bulan
- Premium: Rp200.000 - Rp500.000/bulan

### Q: Apakah hosting harus support Node.js?
**A:** Ya! Pastikan hosting:
- Support Node.js 18+ 
- Ada SSH/Terminal access
- Support npm/yarn
- Ada database MySQL

### Q: Kenapa website tidak bisa diakses setelah deploy?
**A:** Cek:
1. Apakah Node.js app sudah running?
2. Apakah environment variables sudah benar?
3. Apakah database migration sudah dijalankan?
4. Apakah domain sudah pointing ke hosting?

---

## 🔧 TROUBLESHOOTING

### Q: Error "EADDRINUSE: address already in use :::3000"
**A:** Port 3000 sudah digunakan. Solusi:
```bash
# Windows
npx kill-port 3000

# macOS/Linux
lsof -ti:3000 | xargs kill -9
```

### Q: Error "Access denied for user 'root'@'localhost'"
**A:** Database credentials salah. Solusi:
1. Cek username/password di .env
2. Pastikan MySQL sudah running di XAMPP
3. Reset password MySQL jika perlu

### Q: Error "Cannot find module 'prisma'"
**A:** Prisma tidak terinstall. Solusi:
```bash
npm install prisma
npx prisma generate
```

### Q: Error "Failed to compile"
**A:** Ada syntax error di code. Solusi:
1. Lihat error message di terminal
2. Fix error yang disebutkan
3. Restart development server

### Q: Website loading sangat lambat
**A:** Kemungkinan penyebab:
- RAM tidak cukup
- Hard disk penuh
- Internet lambat
- Terlalu banyak tabs di browser

---

## 💡 TIPS & TRICKS

### 💻 Performance Tips
- Gunakan SSD untuk development
- Close aplikasi yang tidak perlu
- Use VS Code dengan extensions yang minim
- Restart development server setiap beberapa jam

### 🔒 Security Tips
- Jangan share file .env
- Gunakan password yang kuat
- Update dependencies secara rutin
- Backup data secara berkala

### 📱 Testing Tips
- Test di multiple browsers
- Test responsive design
- Test dengan multiple user accounts
- Test semua fitur sebelum deploy

### 🚀 Deployment Tips
- Use staging environment untuk testing
- Backup production sebelum update
- Monitor error logs
- Setup uptime monitoring

---

## 📞 SUPPORT

### 🆘 Dapatkan Bantuan

#### 📧 Email Support
- **Email:** support@arofahajj.com
- **Response Time:** 24-48 jam
- **Format:** 
  ```
  Subject: [INSTALASI] Nama - Masalah
  Body: 
  - OS: Windows/macOS/Linux
  - Node.js Version: 
  - Error Message:
  - Steps yang sudah dicoba:
  ```

#### 💬 WhatsApp Support
- **Number:** +62 812-3456-7890
- **Available:** Senin-Jumat, 09:00-17:00 WIB
- **Response:** Fast response untuk urgent issues

#### 🌐 Online Resources
- **Documentation:** https://docs.arofahajj.com
- **Video Tutorial:** https://youtube.com/@arofahajj
- **Community Forum:** https://forum.arofahajj.com
- **GitHub Issues:** https://github.com/arofahajj/platform/issues

#### 📚 Self-Help Resources
- [Installation Guide](./PANDUAN-INSTALASI-PEMULA.md)
- [Checklist CSV](./CHECKLIST-INSTALASI.csv)
- [Video Script](./VIDEO-TUTORIAL-SCRIPT.md)
- [Technical Documentation](./DOKUMENTASI-TEKNIS.md)

---

## 🎯 COMMON SCENARIOS

### 🏢 Corporate Environment
**Q: Saya di kantor dengan proxy/firewall, apakah bisa install?**
**A:** Bisa, tapi mungkin perlu:
- Koordinasi dengan IT department
- Configure proxy settings
- Whitelist domains yang dibutuhkan

### 📚 Student Environment
**Q: Saya mahasiswa dengan laptop spek rendah, apa solusinya?**
**A:** Opsi:
- Gunakan cloud IDE (Gitpod, CodeSandbox)
- Upgrade RAM ke minimal 8GB
- Gunakan external SSD untuk storage

### 🏠 Home Environment
**Q: Internet di rumah lambat, bagaimana cara install?**
**A:** Tips:
- Download semua installer terlebih dahulu
- Install dalam offline mode
- Gunakan mobile hotspot jika perlu

---

## 📈 LEARNING PATH

### 🎓 Untuk Absolute Beginner
1. Ikuti video tutorial dari awal
2. Baca FAQ ini secara keseluruhan
3. Join community forum
4. Praktek dengan project kecil

### 🚀 Untuk Intermediate
1. Baca technical documentation
2. Explore advanced features
3. Contribute to GitHub
4. Share knowledge di forum

### 💼 Untuk Professional
1. Setup production environment
2. Implement CI/CD pipeline
3. Optimize performance
4. Scale application

---

## 🔮 FUTURE UPDATES

### 📋 Coming Soon
- Docker installation guide
- Cloud deployment tutorial
- Advanced configuration
- Performance optimization guide

### 📢 Stay Updated
- Subscribe newsletter
- Follow social media
- Join Discord community
- Check GitHub releases

---

## 🏁 CONCLUSION

### 🎉 Key Takeaways
1. **Follow step-by-step** - Jangan skip tahap
2. **Read error messages** - Jangan panik
3. **Ask for help** - Jangan sungkan
4. **Practice makes perfect** - Keep trying

### 🎯 Success Criteria
- ✅ Local development running
- ✅ All features working
- ✅ Production deployment successful
- ✅ Website accessible online

### 🚀 Next Steps
- Customize design
- Add new features
- Optimize performance
- Scale application

---

**Last Updated:** 24 Juni 2024  
**Version:** 1.0.0  
**Maintained by:** Arofahajj Development Team

---

*Jika FAQ ini membantu, jangan lupa share ke teman-teman yang membutuhkan! Terima kasih! 🙏*