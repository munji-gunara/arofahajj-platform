# 🕌 Arofahajj - Ekosistem Digital Haji & Umrah Terpadu

[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![PHP Version](https://img.shields.io/badge/PHP-8.2+-777BB4.svg)](https://php.net)
[![Laravel](https://img.shields.io/badge/Laravel-11-FF2D20.svg)](https://laravel.com)
[![Next.js](https://img.shields.io/badge/Next.js-15-000000.svg)](https://nextjs.org)
[![Build Status](https://img.shields.io/badge/Build-Passing-brightgreen.svg)](https://github.com/arofahajj/portal)

> Platform digital terintegrasi untuk ekosistem Haji dan Umrah Indonesia yang menghubungkan Jamaah, Penyelenggara Perjalanan, dan Asosiasi dalam satu wadah digital yang aman dan terpercaya.

## 📋 Daftar Isi

- [Tentang Projek](#tentang-projek)
- [🏗️ Arsitektur Sistem](#️-arsitektur-sistem)
- [🚀 Fitur Utama](#-fitur-utama)
- [📦 Instalasi](#-instalasi)
- [🔧 Konfigurasi](#-konfigurasi)
- [📚 Dokumentasi](#-dokumentasi)
- [🤝 Kontribusi](#-kontribusi)
- [📄 Lisensi](#-lisensi)

## 🌟 Tentang Projek

**Arofahajj** adalah ekosistem digital Haji dan Umrah terpadu yang dirancang khusus untuk pasar Indonesia. Platform ini mengintegrasikan empat pilar utama:

### 🏛️ Empat Pilar Ekosistem

1. **🌐 Arofahajj.com** - Marketplace Travel
   - Portal utama untuk pemesanan paket Haji/Umrah
   - Menghubungkan Jamaah (B2C) dengan Penyelenggara (B2B)
   - Sistem escrow dan split payment yang aman

2. **📜 Sertifikasi.arofahajj.com** - Portal Sertifikasi & Perizinan
   - Layanan sertifikasi online untuk PPIU/PIHK
   - Proses audit dan verifikasi digital
   - Terintegrasi dengan Asosiasi MUHDIN

3. **👥 MUHDIN.id** - Portal Keanggotaan Asosiasi
   - Manajemen keanggotaan digital
   - SSO (Single Sign-On) untuk ekosistem
   - Resource center dan event management

4. **🛍️ Marketplace.arofahajj.id** - Layanan Tambahan
   - Marketplace oleh-oleh dan merchandise
   - Layanan tambahan (kurban, asuransi, dll)
   - Integrasi dengan booking utama

## 🏗️ Arsitektur Sistem

### 📊 Teknologi Stack

**Backend (Laravel 11)**
- PHP 8.2+
- MySQL 8.0
- Redis untuk cache dan queue
- Elasticsearch untuk pencarian

**Frontend (Next.js 15)**
- React 18 dengan TypeScript
- Tailwind CSS + Shadcn/ui
- Zustand untuk state management
- React Query untuk server state

**Infrastruktur**
- Docker & Docker Compose
- Nginx sebagai reverse proxy
- GitHub Actions untuk CI/CD
- Cloudflare untuk CDN

### 🗂️ Struktur Proyek

```
arofahajj-ecosystem/
├── backend/                 # Laravel API
│   ├── app/
│   │   ├── Http/Controllers/
│   │   ├── Models/
│   │   ├── Services/
│   │   └── Jobs/
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   └── tests/
├── frontend/               # Next.js Application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   └── utils/
│   └── public/
├── shared/                 # Shared components & utilities
├── docs/                   # Dokumentasi
├── docker/                 # Docker configurations
└── scripts/               # Deployment & utility scripts
```

## 🚀 Fitur Utama

### 👤 Untuk Jamaah
- 🔍 **Pencarian Paket** - Filter berdasarkan tanggal, harga, fasilitas
- 📱 **Tracking Real-time** - Monitor status pemesanan
- 💳 **Pembayaran Aman** - Multi payment gateway
- 📋 **E-Ticket & Visa** - Dokumentasi digital
- 👨‍👩‍👧‍👦 **Family View** - Pantau anggota keluarga

### 🏢 Untuk Travel Agent
- 📊 **Dashboard Management** - Kelola paket dan pesanan
- 📈 **Analytics & Reporting** - Laporan penjualan dan performa
- 🔄 **Integrasi EraHajj** - Sinkronisasi data otomatis
- 💰 **Split Payment** - Pencairan dana bertahap
- ⭐ **Rating System** - Build trust dan reputasi

### 🏛️ Untuk Asosiasi (MUHDIN)
- 📋 **Sertifikasi Digital** - Proses sertifikasi online
- 👥 **Manajemen Anggota** - Database anggota terintegrasi
- 📚 **Resource Center** - Materi dan regulasi terbaru
- 🗳️ **E-Voting** - Sistem pemungutan suara digital
- 📢 **Broadcast System** - Komunikasi massal

## 📦 Instalasi

### Prasyarat

- PHP 8.2+ dengan ekstensi yang dibutuhkan
- Node.js 18+ dan npm/yarn
- MySQL 8.0+ atau MariaDB 10.3+
- Redis 6.0+
- Composer dan Git

### 🚀 Quick Start

1. **Clone Repository**
   ```bash
   git clone https://github.com/arofahajj/portal.git
   cd arofahajj-ecosystem
   ```

2. **Setup Backend**
   ```bash
   cd backend
   composer install
   cp .env.example .env
   php artisan key:generate
   php artisan migrate
   php artisan db:seed
   php artisan storage:link
   ```

3. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   cp .env.example .env.local
   npm run build
   ```

4. **Jalankan Aplikasi**
   ```bash
   # Backend (Terminal 1)
   cd backend && php artisan serve
   
   # Frontend (Terminal 2)
   cd frontend && npm run dev
   ```

5. **Akses Aplikasi**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

### 🐳 Docker Setup

Alternatif menggunakan Docker:

```bash
# Build dan jalankan semua container
docker-compose up -d

# Install dependencies
docker-compose exec backend composer install
docker-compose exec frontend npm install

# Setup database
docker-compose exec backend php artisan migrate
docker-compose exec backend php artisan db:seed
```

## 🔧 Konfigurasi

### Environment Variables

**Backend (.env)**
```env
APP_NAME="Arofahajj"
APP_ENV=local
APP_KEY=base64:...
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=arofahajj
DB_USERNAME=root
DB_PASSWORD=

REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379

# Payment Gateways
MIDTRANS_MERCHANT_ID=...
MIDTRANS_CLIENT_KEY=...
MIDTRANS_SERVER_KEY=...

# File Storage
FILESYSTEM_DISK=local
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_DEFAULT_REGION=ap-southeast-1
AWS_BUCKET=arofahajj-storage

# Email
MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=...
MAIL_PASSWORD=...
MAIL_ENCRYPTION=tls
```

**Frontend (.env.local)**
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=...

# Analytics & Monitoring
NEXT_PUBLIC_GA_ID=...
NEXT_PUBLIC_SENTRY_DSN=...
```

## 📚 Dokumentasi

### 📖 Panduan Lengkap

- [📋 Dokumentasi Teknis](./docs/DOCUMENTATION.md)
- [🔌 API Reference](./docs/API-DOCUMENTATION.md)
- [👥 Panduan Pengguna](./docs/USER-GUIDE.md)
- [🚀 Panduan Deployment](./docs/README-DEPLOYMENT.md)
- [🤝 Panduan Kontribusi](./docs/CONTRIBUTING.md)
- [📝 Changelog](./docs/CHANGELOG.md)

### 🎯 Quick Links

| Dokumen | Deskripsi | Target Audience |
|---------|-----------|-----------------|
| [Architecture Overview](./docs/architecture.md) | Arsitektur sistem lengkap | Developer, DevOps |
| [Database Schema](./docs/database.md) | Struktur database dan relasi | Backend Developer |
| [Frontend Components](./docs/frontend.md) | Komponen dan state management | Frontend Developer |
| [Security Guidelines](./docs/security.md) | Panduan keamanan | All Developers |
| [Testing Guide](./docs/testing.md) | Panduan testing | QA Engineer |

## 🤝 Kontribusi

Kami sangat terbuka untuk kontribusi dari komunitas! Silakan baca [Panduan Kontribusi](./docs/CONTRIBUTING.md) untuk detail lengkap.

### 🔄 Proses Kontribusi

1. **Fork** repository ini
2. **Buat branch** fitur baru (`git checkout -b feature/amazing-feature`)
3. **Commit** perubahan (`git commit -m 'Add amazing feature'`)
4. **Push** ke branch (`git push origin feature/amazing-feature`)
5. **Buat Pull Request**

### 📝 Aturan Kontribusi

- Ikuti [PSR-12](https://www.php-fig.org/psr/psr-12/) untuk PHP code
- Gunakan [Prettier](https://prettier.io/) untuk JavaScript/TypeScript
- Tulis test untuk fitur baru
- Update dokumentasi yang relevan
- Pastikan semua test pass (`npm test`)

## 🏆 Tim Pengembang

### 👥 Core Team

- **[Lead Developer]** - Architect & Lead Backend Developer
- **[Frontend Lead]** - Frontend Architect & UI/UX
- **[DevOps Engineer]** - Infrastructure & Deployment
- **[QA Engineer]** - Quality Assurance & Testing
- **[Product Manager]** - Product Strategy & Planning

### 🤝 Kontributor

Terima kasih kepada semua kontributor yang telah berpartisipasi:

<a href="https://github.com/arofahajj/portal/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=arofahajj/portal" />
</a>

## 📞 Support & Kontak

### 🆘 Dapatkan Bantuan

- 📧 **Email**: support@arofahajj.com
- 💬 **Discord**: [Join our Discord](https://discord.gg/arofahajj)
- 📱 **WhatsApp**: +62 812-3456-7890
- 🐛 **Bug Report**: [GitHub Issues](https://github.com/arofahajj/portal/issues)

### 📢 Media Sosial

- 📘 **Facebook**: [Arofahajj Official](https://facebook.com/arofahajj)
- 🐦 **Twitter**: [@arofahajj](https://twitter.com/arofahajj)
- 📷 **Instagram**: [@arofahajj](https://instagram.com/arofahajj)
- 🎥 **YouTube**: [Arofahajj Channel](https://youtube.com/@arofahajj)

## 📄 Lisensi

Projek ini dilisensikan under [MIT License](LICENSE). 

### 📜 Ketentuan Lisensi

- ✅ Penggunaan komersial diperbolehkan
- ✅ Modifikasi dan distribusi diperbolehkan
- ❌ Tidak ada jaminan (use at your own risk)
- 📝 Harus menyertakan lisensi asli

## 🙏 Ucapan Terima Kasih

Terima kasih kepada:

- 🏛️ **Kementerian Agama RI** - Dukungan regulasi dan standar
- 🤝 **Asosiasi MUHDIN** - Kerjasama strategis dan partnership
- 💳 **Midtrans & Xendit** - Solusi pembayaran terpercaya
- ☁️ **Cloud Providers** - Infrastruktur cloud yang handal
- 👥 **Komunitas Open Source** - Inspirasi dan kontribusi

---

<div align="center">

**🕌 Arofahajj - Mewujudkan Ibadah Haji & Umrah Lebih Mudah dan Terpercaya**

Made with ❤️ for Indonesian Muslim Community

[![Back to top](https://img.shields.io/badge/Back%20to%20top-↑-blue.svg)](#-arofahajj---ekosistem-digital-haji--umrah-terpadu)

</div>