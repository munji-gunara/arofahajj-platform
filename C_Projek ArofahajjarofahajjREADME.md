# Arofahajj Certify - Portal Sertifikasi Digital Haji & Umrah

Platform sertifikasi online terpadu untuk PPIU/PIHK, KBIHU, dan pembimbing manasik yang diselenggarakan oleh MUHDIN (Masyarakat Umrah Haji Digital Indonesia).

## 🏗️ Struktur Monorepo

```
arofahajj/
├── apps/
│   ├── certify/                      # Laravel + Filament (modul Sertifikasi)
│   │   ├── app/
│   │   ├── resources/views/
│   │   └── modules/
│   │       ├── application/            # Wizard pengajuan
│   │       ├── audit/                  # Jadwal + hasil audit
│   │       ├── payment/                # Midtrans webhook
│   │       ├── certificate/            # PDF + QR generator
│   │       └── verify/                 # API verifikasi publik
│   └── frontend/                     # Next (landing + halaman publik)
│       ├── components/
│       ├── pages/
│       ├── layouts/
│       ├── plugins/
│       └── static/
├── packages/
│   ├── shared/                       # UI kit (Tailwind, Vue lib)
│   ├── sdk/                          # SDK internal (TypeScript API client)
│   └── proto/                        # (future) .proto
├── infra/
│   ├── docker/                       # docker-compose (mysql, redis, nginx, horizon)
│   ├── nginx/
│   ├── caddy/
│   └── ci/                           # workflow CI/CD scripts
├── scripts/
│   ├── migrate.ps1
│   ├── seed.ps1
│   └── deploy.ps1
├── docs/
│   ├── Runbook-Arofahajj-Ops.md
│   ├── API-Contracts.md
│   ├── DevPlaybook.md
│   └── Security-Policy.md
├── tests/
│   ├── unit/
│   └── integration/
├── .github/workflows/
│   ├── build.yml
│   ├── deploy.yml
│   └── test.yml
├── .env.example
├── docker-compose.yml
├── package.json
├── composer.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 18+
- PHP 8.2+
- Composer

### Development Setup

1. **Clone Repository**
```bash
git clone <repository-url>
cd arofahajj
```

2. **Environment Setup**
```bash
cp .env.example .env
# Edit .env dengan konfigurasi Anda
```

3. **Start Services**
```bash
docker-compose up -d
```

4. **Install Dependencies**
```bash
# Backend
cd apps/certify
composer install
php artisan key:generate
php artisan migrate
php artisan db:seed

# Frontend
cd ../../apps/frontend
npm install
npm run dev
```

5. **Access Applications**
- Frontend (Landing): http://localhost:3000
- Backend API: http://localhost:8000
- Admin Panel: http://localhost:8000/admin

## 📱 Akun Default

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@arofahajj.com | AdminPass123! |
| Validator | validator@arofahajj.com | ValidatorPass123! |
| Auditor | auditor@arofahajj.com | AuditorPass123! |
| Applicant | applicant@arofahajj.com | ApplicantPass123! |

## 🔧 Fitur Utama

### 📋 Modul Sertifikasi
- Wizard pengajuan multi-step
- Upload dokumen dengan validasi
- Sistem screening dan audit
- Integrasi pembayaran Midtrans
- Generate e-sertifikat PDF + QR
- Verifikasi publik

### 🎨 Frontend
- Landing page animasi dengan Framer Motion
- SEO optimized dengan JSON-LD
- Responsive design (mobile-first)
- Halaman verifikasi publik

### 🛠️ Admin Panel
- Dashboard analytics
- Manajemen aplikasi
- Penjadwalan audit
- Generate invoice
- Manajemen sertifikat

## 🔐 Keamanan

- RBAC dengan Spatie/Permission
- Rate limiting pada API publik
- Validasi signature Midtrans
- Audit trail lengkap
- Enkripsi data sensitif

## 📚 Dokumentasi

- [API Contracts](docs/API-Contracts.md)
- [Runbook Operasional](docs/Runbook-Arofahajj-Ops.md)
- [Developer Playbook](docs/DevPlaybook.md)
- [Security Policy](docs/Security-Policy.md)

## 🧪 Testing

```bash
# Backend Tests
cd apps/certify
php artisan test

# Frontend Tests
cd apps/frontend
npm run test
```

## 🚀 Deployment

```powershell
# PowerShell Scripts
./scripts/deploy.ps1
./scripts/migrate.ps1
./scripts/seed.ps1
```

## 📄 Lisensi

MIT License - see LICENSE file for details.

## 🤝 Kontribusi

1. Fork repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

---

**Arofahajj Certify** - Membangun ekosistem digital Haji & Umrah yang terpercaya dan compliant.