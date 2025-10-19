# Arofahajj Digital Hajj & Umrah Ecosystem
## Complete Documentation & Technical Guide

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Technology Stack](#technology-stack)
4. [Project Structure](#project-structure)
5. [Core Modules](#core-modules)
6. [API Documentation](#api-documentation)
7. [Database Schema](#database-schema)
8. [Deployment Guide](#deployment-guide)
9. [Security & Compliance](#security--compliance)
10. [Development Workflow](#development-workflow)
11. [Testing Strategy](#testing-strategy)
12. [Monitoring & Logging](#monitoring--logging)
13. [Performance Optimization](#performance-optimization)
14. [Troubleshooting](#troubleshooting)
15. [Future Roadmap](#future-roadmap)

---

## 🎯 Project Overview

### Vision & Mission

**Arofahajj** adalah platform digital terpadu yang dirancang sebagai "pendamping compliance" bagi jamaah dan penyelenggara Haji & Umrah di Indonesia. Platform ini mengintegrasikan berbagai layanan—mulai sertifikasi PPIU/PIHK, marketplace travel, pelatihan (LMS), hingga komunitas asosiasi (MUHDIN)—dalam satu ekosistem multi-tenant global.

### Core Values

- **Compliance**: Semua fitur dirancang compliant-by-design terhadap regulasi Kemenag RI dan kebijakan digital Saudi
- **Transparency**: Meningkatkan kepercayaan publik melalui sistem yang terbuka dan dapat diverifikasi
- **Security**: Data sensitif dienkripsi ujung-ke-ujung dengan audit trail lengkap
- **User Experience**: Antarmuka yang disesuaikan kebutuhan pengguna Indonesia dengan multi-bahasa support

### Business Model

1. **Marketplace Commission** - Fee dari transaksi paket perjalanan
2. **Certification Fees** - Biaya sertifikasi untuk agen dan pembimbing
3. **Membership Dues** - Iuran keanggotaan MUHDIN
4. **Add-on Services** - Margin dari marketplace tambahan (souvenir, kurban, dll)

---

## 🏗️ Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Arofahajj Ecosystem                      │
├─────────────────────────────────────────────────────────────┤
│  Frontend Layer                                             │
│  ├── Arofahajj.com (Marketplace)                           │
│  ├── Sertifikasi.arofahajj.com (Certification)             │
│  ├── MUHDIN.id (Membership)                                │
│  └── Marketplace.arofahajj.id (Add-ons)                    │
├─────────────────────────────────────────────────────────────┤
│  API Gateway & Load Balancer                               │
├─────────────────────────────────────────────────────────────┤
│  Application Layer (Laravel Backend)                       │
│  ├── Auth & Authorization                                  │
│  ├── Business Logic                                        │
│  ├── Integration Services                                  │
│  └── Notification Services                                 │
├─────────────────────────────────────────────────────────────┤
│  Data Layer                                                │
│  ├── MySQL (Primary Database)                              │
│  ├── Redis (Cache & Session)                               │
│  └── S3 (File Storage)                                     │
├─────────────────────────────────────────────────────────────┤
│  External Integrations                                     │
│  ├── EraHajj (Kemenag RI)                                  │
│  ├── Nusuk/Masar (Saudi Arabia)                            │
│  ├── Payment Gateways (Midtrans/Xendit)                    │
│  └── Communication (WhatsApp/Email)                        │
└─────────────────────────────────────────────────────────────┘
```

### Microservices Architecture

```
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│   User Service  │  │  Booking Service│  │ Payment Service │
│                 │  │                 │  │                 │
│ - Registration  │  │ - Package Mgmt  │  │ - Transaction   │
│ - Authentication│  │ - Order Tracking│  │ - Escrow        │
│ - Profile Mgmt  │  │ - Fulfillment   │  │ - Split Payment │
└─────────────────┘  └─────────────────┘  └─────────────────┘
         │                     │                     │
         └─────────────────────┼─────────────────────┘
                               │
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│ Certification   │  │  Membership     │  │ Notification    │
│ Service         │  │ Service         │  │ Service         │
│                 │  │                 │  │                 │
│ - Application   │  │ - Member Mgmt   │  │ - Email         │
│ - Audit         │  │ - Dues          │  │ - WhatsApp      │
│ - Verification  │  │ - Benefits      │  │ - Push Notif    │
└─────────────────┘  └─────────────────┘  └─────────────────┘
```

---

## 💻 Technology Stack

### Frontend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 15.x | React Framework with App Router |
| **TypeScript** | 5.x | Type Safety & Better DX |
| **Tailwind CSS** | 4.x | Utility-First CSS Framework |
| **shadcn/ui** | Latest | Component Library |
| **Lucide React** | Latest | Icon Library |
| **React Hook Form** | Latest | Form Management |
| **Zustand** | Latest | State Management |
| **TanStack Query** | Latest | Server State Management |

### Backend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| **Laravel** | 11.x | PHP Framework |
| **PHP** | 8.3+ | Backend Language |
| **MySQL** | 8.0+ | Primary Database |
| **Redis** | 7.x+ | Cache & Session |
| **Composer** | Latest | PHP Package Manager |
| **Laravel Sanctum** | Latest | API Authentication |
| **Laravel Spatie** | Latest | Permission Management |

### DevOps & Infrastructure

| Technology | Purpose |
|------------|---------|
| **Docker** | Containerization |
| **GitHub Actions** | CI/CD Pipeline |
| **Nginx** | Web Server |
| **Supervisor** | Process Manager |
| **Sentry** | Error Tracking |
| **AWS S3** | File Storage |
| **Cloudflare** | CDN & Security |

### Third-Party Integrations

| Service | Purpose |
|---------|---------|
| **Midtrans/Xendit** | Payment Gateway (IDR) |
| **Tap/HyperPay** | Payment Gateway (SAR) |
| **EraHajj** | Kemenag Integration |
| **Nusuk/Masar** | Saudi Integration |
| **WhatsApp API** | Communication |
| **SendGrid** | Email Service |

---

## 📁 Project Structure

```
arofahajj/
├── README.md                          # Project Documentation
├── DOCUMENTATION.md                   # Complete Technical Guide
├── README-DEPLOYMENT.md               # Deployment Guide
├── Makefile                           # Development Commands
├── deploy.ps1                         # PowerShell Deployment Script
├── deploy.sh                          # Bash Deployment Script
├── health-check.php                   # Health Check Endpoint
├── .env.example                       # Environment Template
├── .env.staging                       # Staging Environment
├── .env.production                    # Production Environment
├── composer.json                      # PHP Dependencies
├── package.json                       # Node.js Dependencies
├── tailwind.config.js                 # Tailwind Configuration
├── next.config.js                     # Next.js Configuration
├── tsconfig.json                      # TypeScript Configuration
├── docker-compose.yml                 # Docker Configuration
├── .github/                           # GitHub Workflows
│   └── workflows/
│       ├── ci.yml                     # Continuous Integration
│       ├── deploy-staging.yml         # Staging Deployment
│       └── deploy-production.yml      # Production Deployment
├── apps/                              # Laravel Applications
│   ├── certify/                       # Certification Module
│   │   ├── app/
│   │   │   ├── Http/
│   │   │   │   ├── Controllers/
│   │   │   │   │   ├── API/
│   │   │   │   │   │   ├── ApplicationController.php
│   │   │   │   │   │   └── VerifyController.php
│   │   │   │   │   └── Admin/
│   │   │   │   └── Middleware/
│   │   │   ├── Models/
│   │   │   │   ├── Application.php
│   │   │   │   ├── Certificate.php
│   │   │   │   └── User.php
│   │   │   └── Providers/
│   │   ├── database/
│   │   │   ├── migrations/
│   │   │   └── seeders/
│   │   ├── resources/
│   │   │   └── views/
│   │   │       ├── admin/
│   │   │       └── api/
│   │   ├── routes/
│   │   │   ├── api.php
│   │   │   └── web.php
│   │   └── tests/
│   ├── marketplace/                   # Marketplace Module
│   ├── membership/                    # Membership Module
│   └── shared/                        # Shared Components
├── src/                               # Next.js Frontend
│   ├── app/                           # App Router
│   │   ├── (auth)/                    # Auth Routes Group
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── dashboard/                 # Dashboard Pages
│   │   ├── marketplace/               # Marketplace Pages
│   │   ├── certification/             # Certification Pages
│   │   ├── membership/                # Membership Pages
│   │   ├── api/                       # API Routes
│   │   │   ├── auth/
│   │   │   ├── bookings/
│   │   │   ├── certificates/
│   │   │   └── socketio/              # WebSocket Handler
│   │   ├── globals.css                # Global Styles
│   │   ├── layout.tsx                 # Root Layout
│   │   └── page.tsx                   # Home Page
│   ├── components/                    # React Components
│   │   ├── ui/                        # shadcn/ui Components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── form.tsx
│   │   │   └── ...
│   │   ├── forms/                     # Form Components
│   │   ├── layouts/                   # Layout Components
│   │   └── common/                    # Common Components
│   ├── hooks/                         # Custom Hooks
│   │   ├── use-auth.ts
│   │   ├── use-toast.ts
│   │   └── use-socket.ts
│   ├── lib/                           # Utility Libraries
│   │   ├── db.ts                      # Database Client
│   │   ├── utils.ts                   # Utility Functions
│   │   └── validations.ts             # Form Validations
│   ├── store/                         # State Management
│   │   ├── auth-store.ts
│   │   └── booking-store.ts
│   └── types/                         # TypeScript Types
│       ├── auth.ts
│       ├── booking.ts
│       └── api.ts
├── database/                          # Database Configuration
│   ├── migrations/                    # Migration Files
│   └── seeders/                       # Seeder Files
├── storage/                           # File Storage
│   ├── app/                           # Application Files
│   ├── framework/                     # Framework Files
│   └── logs/                          # Log Files
├── tests/                             # Test Files
│   ├── Feature/                       # Feature Tests
│   ├── Unit/                          # Unit Tests
│   └── Integration/                   # Integration Tests
├── docs/                              # Documentation
│   ├── api/                           # API Documentation
│   ├── deployment/                    # Deployment Guides
│   └── user-guides/                   # User Guides
└── scripts/                           # Utility Scripts
    ├── migrate.ps1                    # Migration Script
    ├── backup.sh                      # Backup Script
    └── deploy.sh                      # Deployment Script
```

---

## 🧩 Core Modules

### 1. Marketplace Module (arofahajj.com)

#### Features
- **Multi-tenant Architecture**: Support untuk B2C dan B2B
- **Package Management**: CRUD paket Umrah/Haji
- **Booking System**: Reservasi dan pembayaran
- **Escrow System**: Keamanan transaksi
- **Real-time Tracking**: Status perjalanan
- **Multi-currency**: IDR dan SAR support

#### Key Components
```typescript
// Package Management Interface
interface Package {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: 'IDR' | 'SAR';
  duration: number;
  departure_dates: Date[];
  quota: number;
  facilities: string[];
  itinerary: Itinerary[];
  images: string[];
  vendor: Vendor;
  category: 'umrah' | 'haji' | 'haji-plus';
}

// Booking Process Flow
const bookingFlow = {
  steps: [
    'search',
    'select_package',
    'customize',
    'passenger_data',
    'payment',
    'confirmation'
  ],
  validation: {
    passport_required: true,
    visa_check: true,
    health_insurance: true
  }
}
```

### 2. Certification Module (sertifikasi.arofahajj.com)

#### Features
- **Online Application**: Pengajuan sertifikasi digital
- **Document Management**: Upload dan verifikasi dokumen
- **Audit Scheduling**: Penjadwalan audit online
- **Payment Integration**: Pembayaran biaya sertifikasi
- **E-Certificate**: Sertifikat digital dengan QR Code
- **Public Verification**: Verifikasi publik sertifikat

#### Certification Types
```php
// Certification Categories
class CertificationType {
    const PPIU = 'ppi u';           // Penyelenggara Perjalanan Ibadah Umrah
    const PIHK = 'pihk';            // Penyelenggara Ibadah Haji Khusus
    const KBIHU = 'kbihu';          // Kelompok Bimbingan Ibadah Haji Umrah
    const GUIDE = 'guide';          // Pembimbing Manasik
    const VENDOR = 'vendor';        // Vendor Terkait (Hotel/Transport)
}

// Application Workflow
$applicationWorkflow = [
    'submitted' => 'Pengajuan dikirim',
    'screening' => 'Verifikasi dokumen',
    'audit_scheduled' => 'Audit dijadwalkan',
    'audit_in_progress' => 'Audit berlangsung',
    'review' => 'Review hasil audit',
    'payment_pending' => 'Menunggu pembayaran',
    'certified' => 'Sertifikasi diterbitkan',
    'expired' => 'Sertifikasi kadaluarsa'
];
```

### 3. Membership Module (muhdin.id)

#### Features
- **Member Registration**: Pendaftaran anggota online
- **Profile Management**: Manajemen profil organisasi
- **Dues Management**: Pembayaran iuran otomatis
- **Benefits System**: Manajemen benefit anggota
- **Event Management**: Event dan e-voting
- **Resource Center**: Knowledge sharing

#### Membership Tiers
```typescript
interface MembershipTier {
  name: string;
  annualFee: number;
  benefits: string[];
  marketplaceDiscount: number;
  certificationDiscount: number;
  supportLevel: 'basic' | 'priority' | 'vip';
}

const membershipTiers: MembershipTier[] = [
  {
    name: 'Basic',
    annualFee: 1000000,
    benefits: ['Basic listing', 'Standard support'],
    marketplaceDiscount: 5,
    certificationDiscount: 10,
    supportLevel: 'basic'
  },
  {
    name: 'Premium',
    annualFee: 2500000,
    benefits: ['Featured listing', 'Priority support', 'Analytics'],
    marketplaceDiscount: 10,
    certificationDiscount: 15,
    supportLevel: 'priority'
  },
  {
    name: 'VIP',
    annualFee: 5000000,
    benefits: ['Premium placement', 'Dedicated support', 'Advanced analytics'],
    marketplaceDiscount: 15,
    certificationDiscount: 20,
    supportLevel: 'vip'
  }
];
```

### 4. Add-ons Module (arofahajj.id)

#### Features
- **Product Catalog**: Katalog produk dan jasa
- **Order Management**: Manajemen pesanan
- **Vendor Portal**: Portal untuk vendor
- **Fulfillment System**: Pengiriman dan pickup
- **Bundling System**: Bundling dengan paket utama
- **Loyalty Program**: Program loyalitas terintegrasi

#### Product Categories
```typescript
interface ProductCategory {
  id: string;
  name: string;
  description: string;
  products: Product[];
}

const productCategories: ProductCategory[] = [
  {
    id: 'religious_items',
    name: 'Barang Keagamaan',
    description: 'Perlengkapan ibadah dan barang religius',
    products: []
  },
  {
    id: 'food_beverages',
    name: 'Makanan & Minuman',
    description: 'Oleh-oleh khas Tanah Suci',
    products: []
  },
  {
    id: 'services',
    name: 'Layanan Tambahan',
    description: 'Layanan tambahan selama ibadah',
    products: []
  },
  {
    id: 'merchandise',
    name: 'Merchandise',
    description: 'Produk merchandise Arofahajj',
    products: []
  }
];
```

---

## 🔌 API Documentation

### Authentication API

#### POST /api/auth/login
```typescript
// Request
interface LoginRequest {
  email: string;
  password: string;
  remember?: boolean;
}

// Response
interface LoginResponse {
  success: boolean;
  data: {
    user: User;
    token: string;
    expires_at: string;
  };
  message: string;
}
```

#### POST /api/auth/register
```typescript
// Request
interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  phone: string;
  user_type: 'jamaah' | 'agen' | 'vendor';
  company_name?: string;
  company_license?: string;
}

// Response
interface RegisterResponse {
  success: boolean;
  data: {
    user: User;
    token: string;
    verification_required: boolean;
  };
  message: string;
}
```

### Marketplace API

#### GET /api/marketplace/packages
```typescript
// Query Parameters
interface PackageQuery {
  search?: string;
  category?: 'umrah' | 'haji' | 'haji-plus';
  departure_date?: string;
  duration_min?: number;
  duration_max?: number;
  price_min?: number;
  price_max?: number;
  sort?: 'price_asc' | 'price_desc' | 'departure_asc' | 'rating_desc';
  page?: number;
  per_page?: number;
}

// Response
interface PackageResponse {
  success: boolean;
  data: {
    packages: Package[];
    pagination: {
      current_page: number;
      last_page: number;
      per_page: number;
      total: number;
    };
    filters: {
      categories: string[];
      durations: number[];
      price_ranges: { min: number; max: number }[];
    };
  };
}
```

#### POST /api/marketplace/bookings
```typescript
// Request
interface BookingRequest {
  package_id: string;
  departure_date: string;
  passengers: Passenger[];
  add_ons: AddOn[];
  insurance: boolean;
  special_requests?: string;
}

// Response
interface BookingResponse {
  success: boolean;
  data: {
    booking: Booking;
    payment_url: string;
    expires_at: string;
  };
  message: string;
}
```

### Certification API

#### POST /api/certification/applications
```typescript
// Request
interface ApplicationRequest {
  certification_type: string;
  company_name: string;
  company_address: string;
  contact_person: string;
  email: string;
  phone: string;
  documents: {
    license: File;
    tax_id: File;
    financial_statement: File;
    company_profile: File;
  };
}

// Response
interface ApplicationResponse {
  success: boolean;
  data: {
    application: Application;
    application_number: string;
    next_steps: string[];
  };
  message: string;
}
```

#### GET /api/certification/verify/{certificate_number}
```typescript
// Response
interface VerificationResponse {
  success: boolean;
  data: {
    certificate: Certificate;
    company: Company;
    status: 'valid' | 'expired' | 'revoked';
    issue_date: string;
    expiry_date: string;
  };
  message: string;
}
```

### Payment API

#### POST /api/payments/create
```typescript
// Request
interface PaymentRequest {
  booking_id: string;
  payment_method: 'midtrans' | 'xendit' | 'transfer';
  amount: number;
  currency: 'IDR' | 'SAR';
  installment?: boolean;
  installment_months?: number;
}

// Response
interface PaymentResponse {
  success: boolean;
  data: {
    payment: Payment;
    payment_url?: string;
    va_number?: string;
    qr_code?: string;
    expires_at: string;
  };
  message: string;
}
```

---

## 🗄️ Database Schema

### Core Tables

#### users
```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    uuid VARCHAR(36) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    email_verified_at TIMESTAMP NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    user_type ENUM('jamaah', 'agen', 'vendor', 'admin') NOT NULL,
    status ENUM('active', 'inactive', 'suspended', 'pending') DEFAULT 'pending',
    last_login_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_users_email (email),
    INDEX idx_users_type (user_type),
    INDEX idx_users_status (status)
);
```

#### packages
```sql
CREATE TABLE packages (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    uuid VARCHAR(36) UNIQUE NOT NULL,
    vendor_id BIGINT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category ENUM('umrah', 'haji', 'haji-plus') NOT NULL,
    duration_days INT NOT NULL,
    price DECIMAL(12,2) NOT NULL,
    currency ENUM('IDR', 'SAR') DEFAULT 'IDR',
    quota INT NOT NULL,
    quota_booked INT DEFAULT 0,
    facilities JSON,
    itinerary JSON,
    images JSON,
    departure_dates JSON,
    status ENUM('active', 'inactive', 'sold_out') DEFAULT 'active',
    featured BOOLEAN DEFAULT FALSE,
    rating DECIMAL(3,2) DEFAULT 0.00,
    reviews_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (vendor_id) REFERENCES users(id),
    INDEX idx_packages_vendor (vendor_id),
    INDEX idx_packages_category (category),
    INDEX idx_packages_status (status),
    INDEX idx_packages_featured (featured),
    INDEX idx_packages_price (price),
    FULLTEXT idx_packages_search (title, description)
);
```

#### bookings
```sql
CREATE TABLE bookings (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    uuid VARCHAR(36) UNIQUE NOT NULL,
    booking_number VARCHAR(20) UNIQUE NOT NULL,
    user_id BIGINT NOT NULL,
    package_id BIGINT NOT NULL,
    departure_date DATE NOT NULL,
    passengers JSON NOT NULL,
    add_ons JSON,
    insurance BOOLEAN DEFAULT FALSE,
    special_requests TEXT,
    total_amount DECIMAL(12,2) NOT NULL,
    currency ENUM('IDR', 'SAR') DEFAULT 'IDR',
    status ENUM('pending', 'confirmed', 'processing', 'completed', 'cancelled') DEFAULT 'pending',
    payment_status ENUM('pending', 'paid', 'refunded', 'failed') DEFAULT 'pending',
    escrow_status ENUM('held', 'released', 'refunded') DEFAULT 'held',
    visa_status ENUM('pending', 'processing', 'issued', 'rejected') DEFAULT 'pending',
    flight_status ENUM('pending', 'booked', 'confirmed', 'cancelled') DEFAULT 'pending',
    hotel_status ENUM('pending', 'booked', 'confirmed', 'cancelled') DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (package_id) REFERENCES packages(id),
    INDEX idx_bookings_user (user_id),
    INDEX idx_bookings_package (package_id),
    INDEX idx_bookings_status (status),
    INDEX idx_bookings_payment (payment_status),
    INDEX idx_bookings_departure (departure_date)
);
```

#### applications (Certification)
```sql
CREATE TABLE applications (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    uuid VARCHAR(36) UNIQUE NOT NULL,
    application_number VARCHAR(20) UNIQUE NOT NULL,
    user_id BIGINT NOT NULL,
    certification_type ENUM('ppi u', 'pihk', 'kbihu', 'guide', 'vendor') NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    company_address TEXT NOT NULL,
    contact_person VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    documents JSON,
    status ENUM('submitted', 'screening', 'audit_scheduled', 'audit_in_progress', 'review', 'payment_pending', 'certified', 'rejected', 'expired') DEFAULT 'submitted',
    screening_notes TEXT,
    audit_date DATE NULL,
    auditor_id BIGINT NULL,
    audit_results JSON,
    review_notes TEXT,
    invoice_id BIGINT NULL,
    certificate_id BIGINT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (auditor_id) REFERENCES users(id),
    INDEX idx_applications_user (user_id),
    INDEX idx_applications_type (certification_type),
    INDEX idx_applications_status (status),
    INDEX idx_applications_audit_date (audit_date)
);
```

#### certificates
```sql
CREATE TABLE certificates (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    uuid VARCHAR(36) UNIQUE NOT NULL,
    certificate_number VARCHAR(50) UNIQUE NOT NULL,
    application_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    certification_type ENUM('ppi u', 'pihk', 'kbihu', 'guide', 'vendor') NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    issue_date DATE NOT NULL,
    expiry_date DATE NOT NULL,
    status ENUM('active', 'expired', 'revoked', 'suspended') DEFAULT 'active',
    qr_code VARCHAR(255) NOT NULL,
    digital_signature TEXT,
    pdf_path VARCHAR(255),
    verification_url VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (application_id) REFERENCES applications(id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    INDEX idx_certificates_number (certificate_number),
    INDEX idx_certificates_type (certification_type),
    INDEX idx_certificates_status (status),
    INDEX idx_certificates_expiry (expiry_date)
);
```

#### members (MUHDIN)
```sql
CREATE TABLE members (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    uuid VARCHAR(36) UNIQUE NOT NULL,
    membership_number VARCHAR(20) UNIQUE NOT NULL,
    user_id BIGINT NOT NULL,
    organization_name VARCHAR(255) NOT NULL,
    organization_type ENUM('ppi u', 'pihk', 'kbihu', 'vendor', 'individual') NOT NULL,
    membership_tier ENUM('basic', 'premium', 'vip') DEFAULT 'basic',
    join_date DATE NOT NULL,
    expiry_date DATE NOT NULL,
    status ENUM('active', 'inactive', 'expired', 'suspended') DEFAULT 'active',
    benefits JSON,
    documents JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id),
    INDEX idx_members_user (user_id),
    INDEX idx_members_tier (membership_tier),
    INDEX idx_members_status (status),
    INDEX idx_members_expiry (expiry_date)
);
```

### Relationships & Constraints

```sql
-- Payment Transactions
CREATE TABLE payments (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    uuid VARCHAR(36) UNIQUE NOT NULL,
    booking_id BIGINT,
    application_id BIGINT,
    member_id BIGINT,
    payment_type ENUM('booking', 'certification', 'membership', 'add_on') NOT NULL,
    amount DECIMAL(12,2) NOT NULL,
    currency ENUM('IDR', 'SAR') DEFAULT 'IDR',
    payment_method ENUM('midtrans', 'xendit', 'transfer', 'cash') NOT NULL,
    payment_gateway VARCHAR(50),
    gateway_transaction_id VARCHAR(100),
    status ENUM('pending', 'paid', 'failed', 'refunded', 'expired') DEFAULT 'pending',
    paid_at TIMESTAMP NULL,
    refund_amount DECIMAL(12,2) DEFAULT 0,
    refund_reason TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (booking_id) REFERENCES bookings(id),
    FOREIGN KEY (application_id) REFERENCES applications(id),
    FOREIGN KEY (member_id) REFERENCES members(id),
    INDEX idx_payments_booking (booking_id),
    INDEX idx_payments_application (application_id),
    INDEX idx_payments_member (member_id),
    INDEX idx_payments_status (status)
);

-- Reviews & Ratings
CREATE TABLE reviews (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    uuid VARCHAR(36) UNIQUE NOT NULL,
    user_id BIGINT NOT NULL,
    reviewable_type ENUM('package', 'vendor', 'product') NOT NULL,
    reviewable_id BIGINT NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id),
    INDEX idx_reviews_user (user_id),
    INDEX idx_reviews_reviewable (reviewable_type, reviewable_id),
    INDEX idx_reviews_rating (rating),
    INDEX idx_reviews_status (status)
);
```

---

## 🚀 Deployment Guide

### Environment Setup

#### Prerequisites
```bash
# System Requirements
- PHP 8.3+
- Node.js 18+
- MySQL 8.0+
- Redis 7.0+
- Nginx 1.18+
- Composer 2.0+
- Docker 20.0+ (optional)

# Required PHP Extensions
php-fpm, php-mysql, php-redis, php-json, php-mbstring, 
php-xml, php-curl, php-zip, php-bcmath, php-gd
```

#### Quick Setup
```bash
# Clone Repository
git clone https://github.com/arofahajj/arofahajj.git
cd arofahajj

# Install Dependencies
composer install --optimize-autoloader --no-dev
npm ci --production

# Environment Configuration
cp .env.example .env
php artisan key:generate

# Database Setup
php artisan migrate --force
php artisan db:seed --force

# Optimize Application
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Set Permissions
sudo chown -R www-data:www-data storage bootstrap/cache
sudo chmod -R 755 storage bootstrap/cache
```

### Deployment Scripts

#### Automated Deployment
```bash
# Staging Deployment
./deploy.sh -e staging -b main

# Production Deployment
./deploy.sh -e production -b main

# Force Deployment (skip failures)
./deploy.sh -e production -b main --force

# Skip Tests
./deploy.sh -e staging -b main --skip-tests
```

#### PowerShell Deployment (Windows)
```powershell
# Deploy to Staging
.\deploy.ps1 -Environment staging -Branch main

# Deploy to Production
.\deploy.ps1 -Environment production -Branch main -ForceDeploy
```

### Docker Deployment

#### Docker Compose
```yaml
version: '3.8'

services:
  app:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "8000:8000"
    environment:
      - APP_ENV=production
      - DB_HOST=mysql
      - REDIS_HOST=redis
    volumes:
      - ./storage:/app/storage
    depends_on:
      - mysql
      - redis

  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: ${DB_PASSWORD}
      MYSQL_DATABASE: ${DB_DATABASE}
    volumes:
      - mysql_data:/var/lib/mysql
    ports:
      - "3306:3306"

  redis:
    image: redis:7.0-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - app

volumes:
  mysql_data:
  redis_data:
```

### CI/CD Pipeline

#### GitHub Actions
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup PHP
        uses: shivammathur/setup-php@v2
        with:
          php-version: '8.3'
      - name: Install Dependencies
        run: composer install --no-progress --no-suggest --prefer-dist
      - name: Run Tests
        run: php artisan test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Server
        uses: appleboy/ssh-action@v0.1.5
        with:
          host: ${{ secrets.HOST }}
          username: ${{ secrets.USERNAME }}
          key: ${{ secrets.SSH_KEY }}
          script: |
            cd /var/www/arofahajj
            git pull origin main
            ./deploy.sh -e production -b main
```

---

## 🔒 Security & Compliance

### Security Measures

#### Authentication & Authorization
```php
// Laravel Sanctum Configuration
'sanctum' => [
    'expiration' => 525600, // 1 year
    'token_prefix' => 'ARO',
    'personal_access_tokens' => [
        'expire_at' => now()->addYear(),
    ],
],

// Rate Limiting
'api' => [
    'throttle:api' => [
        'throttle:60,1', // 60 requests per minute
        'throttle:1000,1' => 'auth', // Auth endpoints
    ],
],
```

#### Data Encryption
```php
// Encryption Configuration
'key' => env('APP_KEY'),
'cipher' => 'AES-256-CBC',

// Sensitive Data Encryption
class EncryptsSensitiveData
{
    protected function encryptPassportNumber($value)
    {
        return encrypt($value);
    }
    
    protected function decryptPassportNumber($value)
    {
        return decrypt($value);
    }
}
```

#### Input Validation
```typescript
// Form Validation Rules
const validationRules = {
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  password: {
    required: true,
    minLength: 8,
    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
  },
  phone: {
    required: true,
    pattern: /^\+62\d{9,12}$/,
  },
  passportNumber: {
    required: true,
    pattern: /^[A-Z0-9]{6,9}$/,
  }
};
```

### Compliance Features

#### Kemenag RI Compliance
```php
// Compliance Check Service
class KemenagComplianceService
{
    public function validateTravelAgency($agency)
    {
        $checks = [
            'has_valid_license' => $this->checkLicense($agency),
            'quota_available' => $this->checkQuota($agency),
            'documents_complete' => $this->checkDocuments($agency),
            'blacklist_status' => $this->checkBlacklist($agency),
        ];
        
        return $checks;
    }
}
```

#### Saudi Arabia Integration
```php
// Nusuk API Integration
class NusukService
{
    public function checkVisaEligibility($pilgrim)
    {
        $response = Http::withToken($this->apiKey)
            ->post($this->baseUrl . '/visa/check', [
                'passport_number' => $pilgrim->passport_number,
                'nationality' => $pilgrim->nationality,
                'gender' => $pilgrim->gender,
                'age' => $pilgrim->age,
            ]);
            
        return $response->json();
    }
}
```

#### Audit Trail
```php
// Audit Trail Implementation
class AuditTrailService
{
    public function log($action, $model, $data = [])
    {
        AuditLog::create([
            'user_id' => auth()->id(),
            'action' => $action,
            'model_type' => get_class($model),
            'model_id' => $model->id,
            'old_values' => $model->getOriginal(),
            'new_values' => $data,
            'ip_address' => request()->ip(),
            'user_agent' => request()->userAgent(),
        ]);
    }
}
```

---

## 🔄 Development Workflow

### Git Workflow

#### Branch Strategy
```
main                 # Production branch
├── develop          # Development branch
├── feature/*        # Feature branches
├── hotfix/*         # Hotfix branches
└── release/*        # Release branches
```

#### Commit Convention
```bash
# Commit Message Format
<type>(<scope>): <description>

[optional body]

[optional footer]

# Types
feat:     New feature
fix:      Bug fix
docs:     Documentation
style:    Code style
refactor: Refactoring
test:     Tests
chore:    Maintenance

# Examples
feat(marketplace): Add package booking system
fix(auth): Resolve login validation issue
docs(api): Update authentication endpoints
```

### Code Quality

#### ESLint Configuration
```json
{
  "extends": [
    "next/core-web-vitals",
    "@typescript-eslint/recommended"
  ],
  "rules": {
    "@typescript-eslint/no-unused-vars": "error",
    "@typescript-eslint/no-explicit-any": "warn",
    "prefer-const": "error",
    "no-var": "error"
  }
}
```

#### PHPStan Configuration
```neon
parameters:
    level: 8
    paths:
        - apps
        - src
    checkMissingIterableValueType: false
    checkGenericClassInNonGenericObjectType: false
```

### Testing Strategy

#### Unit Tests
```php
// Example Unit Test
class PackageTest extends TestCase
{
    public function test_can_create_package()
    {
        $package = Package::factory()->create();
        
        $this->assertInstanceOf(Package::class, $package);
        $this->assertDatabaseHas('packages', [
            'uuid' => $package->uuid,
            'title' => $package->title,
        ]);
    }
    
    public function test_package_price_calculation()
    {
        $package = Package::factory()->create([
            'price' => 1000000,
            'tax' => 100000,
        ]);
        
        $this->assertEquals(1100000, $package->total_price);
    }
}
```

#### Feature Tests
```php
// Example Feature Test
class BookingTest extends TestCase
{
    public function test_user_can_book_package()
    {
        $user = User::factory()->create();
        $package = Package::factory()->create();
        
        $response = $this->actingAs($user)
            ->post('/api/bookings', [
                'package_id' => $package->uuid,
                'departure_date' => '2024-12-01',
                'passengers' => [
                    [
                        'name' => 'John Doe',
                        'passport_number' => 'A12345678',
                        'date_of_birth' => '1990-01-01',
                    ]
                ],
            ]);
            
        $response->assertStatus(201);
        $this->assertDatabaseHas('bookings', [
            'user_id' => $user->id,
            'package_id' => $package->id,
        ]);
    }
}
```

#### Frontend Tests
```typescript
// Example Component Test
import { render, screen, fireEvent } from '@testing-library/react';
import { BookingForm } from '@/components/forms/booking-form';

describe('BookingForm', () => {
  it('renders booking form correctly', () => {
    render(<BookingForm />);
    
    expect(screen.getByLabelText('Nama Lengkap')).toBeInTheDocument();
    expect(screen.getByLabelText('Nomor Paspor')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Lanjutkan' })).toBeInTheDocument();
  });
  
  it('validates required fields', async () => {
    render(<BookingForm />);
    
    const submitButton = screen.getByRole('button', { name: 'Lanjutkan' });
    fireEvent.click(submitButton);
    
    expect(await screen.findByText('Nama wajib diisi')).toBeInTheDocument();
    expect(await screen.findByText('Nomor paspor wajib diisi')).toBeInTheDocument();
  });
});
```

---

## 📊 Monitoring & Logging

### Application Monitoring

#### Health Check Endpoint
```php
// Health Check Controller
class HealthCheckController extends Controller
{
    public function __invoke()
    {
        $health = [
            'status' => 'ok',
            'timestamp' => now()->toISOString(),
            'version' => config('app.version'),
            'checks' => [
                'database' => $this->checkDatabase(),
                'cache' => $this->checkCache(),
                'storage' => $this->checkStorage(),
                'external_services' => $this->checkExternalServices(),
            ],
        ];
        
        $status = collect($health['checks'])
            ->contains('status', 'error') ? 503 : 200;
            
        return response()->json($health, $status);
    }
}
```

#### Performance Monitoring
```typescript
// Performance Monitoring Hook
const usePerformanceMonitoring = () => {
  useEffect(() => {
    // Monitor page load time
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.entryType === 'navigation') {
          const loadTime = entry.loadEventEnd - entry.loadEventStart;
          
          // Send to analytics
          gtag('event', 'page_load_time', {
            value: loadTime,
            page_path: window.location.pathname,
          });
        }
      }
    });
    
    observer.observe({ entryTypes: ['navigation'] });
    
    return () => observer.disconnect();
  }, []);
};
```

### Logging Strategy

#### Structured Logging
```php
// Structured Logging
class LogService
{
    public function logBookingCreated($booking)
    {
        Log::info('Booking created', [
            'event' => 'booking.created',
            'booking_id' => $booking->uuid,
            'user_id' => $booking->user_id,
            'package_id' => $booking->package_id,
            'amount' => $booking->total_amount,
            'currency' => $booking->currency,
            'timestamp' => now()->toISOString(),
        ]);
    }
    
    public function logPaymentProcessed($payment)
    {
        Log::info('Payment processed', [
            'event' => 'payment.processed',
            'payment_id' => $payment->uuid,
            'booking_id' => $payment->booking_id,
            'amount' => $payment->amount,
            'method' => $payment->payment_method,
            'gateway' => $payment->payment_gateway,
            'timestamp' => now()->toISOString(),
        ]);
    }
}
```

#### Error Tracking
```typescript
// Error Boundary Component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  
  componentDidCatch(error, errorInfo) {
    // Send error to monitoring service
    Sentry.captureException(error, {
      contexts: {
        react: {
          componentStack: errorInfo.componentStack,
        },
      },
    });
  }
  
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Terjadi Kesalahan
            </h1>
            <p className="text-gray-600 mb-4">
              Mohon maaf, terjadi kesalahan yang tidak terduga.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bg-emerald-600 text-white px-4 py-2 rounded"
            >
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }
    
    return this.props.children;
  }
}
```

---

## ⚡ Performance Optimization

### Database Optimization

#### Query Optimization
```php
// Eager Loading
$packages = Package::with(['vendor', 'reviews'])
    ->where('status', 'active')
    ->where('quota_booked', '<', DB::raw('quota'))
    ->orderBy('featured', 'desc')
    ->orderBy('rating', 'desc')
    ->paginate(20);

// Database Indexing
Schema::table('packages', function (Blueprint $table) {
    $table->index(['status', 'featured', 'rating']);
    $table->index(['category', 'price']);
    $table->index(['vendor_id', 'status']);
});

// Query Caching
$popularPackages = Cache::remember('popular_packages', 3600, function () {
    return Package::withCount('bookings')
        ->orderBy('bookings_count', 'desc')
        ->limit(10)
        ->get();
});
```

#### Connection Pooling
```php
// Database Configuration
'connections' => [
    'mysql' => [
        'driver' => 'mysql',
        'host' => env('DB_HOST', '127.0.0.1'),
        'port' => env('DB_PORT', '3306'),
        'database' => env('DB_DATABASE', 'forge'),
        'username' => env('DB_USERNAME', 'forge'),
        'password' => env('DB_PASSWORD', ''),
        'options' => [
            PDO::ATTR_PERSISTENT => true,
            PDO::ATTR_TIMEOUT => 30,
            PDO::MYSQL_ATTR_INIT_COMMAND => 'SET sql_mode="STRICT_TRANS_TABLES"',
        ],
    ],
],
```

### Frontend Optimization

#### Code Splitting
```typescript
// Dynamic Imports
const MarketplacePage = lazy(() => import('@/pages/marketplace'));
const CertificationPage = lazy(() => import('@/pages/certification'));
const MembershipPage = lazy(() => import('@/pages/membership'));

// Route-based Code Splitting
const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: <HomePage />,
      },
      {
        path: '/marketplace',
        element: (
          <Suspense fallback={<Loading />}>
            <MarketplacePage />
          </Suspense>
        ),
      },
      {
        path: '/certification',
        element: (
          <Suspense fallback={<Loading />}>
            <CertificationPage />
          </Suspense>
        ),
      },
    ],
  },
]);
```

#### Image Optimization
```typescript
// Next.js Image Component
import Image from 'next/image';

const PackageCard = ({ package }) => {
  return (
    <Card>
      <div className="relative h-48">
        <Image
          src={package.images[0]}
          alt={package.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={package.featured}
        />
      </div>
      <CardContent>
        <h3 className="font-semibold">{package.title}</h3>
        <p className="text-sm text-gray-600">{package.description}</p>
      </CardContent>
    </Card>
  );
};
```

#### Caching Strategy
```typescript
// React Query Configuration
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      retry: 3,
      refetchOnWindowFocus: false,
    },
  },
});

// API Response Caching
export const usePackages = (params: PackageQuery) => {
  return useQuery({
    queryKey: ['packages', params],
    queryFn: () => fetchPackages(params),
    staleTime: 2 * 60 * 1000, // 2 minutes
    enabled: !!params.search || !!params.category,
  });
};
```

---

## 🔧 Troubleshooting

### Common Issues

#### Database Connection Issues
```bash
# Check MySQL Status
sudo systemctl status mysql

# Check MySQL Logs
sudo tail -f /var/log/mysql/error.log

# Test Connection
mysql -u username -p -h localhost

# Check Laravel Database Configuration
php artisan tinker
>>> DB::connection()->getPdo();
```

#### Cache Issues
```bash
# Clear All Caches
php artisan cache:clear
php artisan config:clear
php artisan route:clear
php artisan view:clear

# Redis Connection Test
redis-cli ping

# Check Redis Logs
sudo tail -f /var/log/redis/redis-server.log
```

#### Queue Issues
```bash
# Check Queue Status
php artisan queue:failed

# Restart Queue Workers
php artisan queue:restart

# Run Queue Worker
php artisan queue:work --timeout=60

# Monitor Queue
php artisan queue:monitor
```

#### Performance Issues
```bash
# Check PHP-FPM Status
sudo systemctl status php-fpm

# Check Nginx Status
sudo systemctl status nginx

# Monitor System Resources
htop
iostat -x 1
free -h

# Check Laravel Performance
php artisan route:list
php artisan event:list
```

### Debug Mode

#### Enable Debug Mode
```php
// .env
APP_DEBUG=true
LOG_LEVEL=debug

// config/app.php
'debug' => env('APP_DEBUG', false),
```

#### Debug Toolbar
```bash
# Install Laravel Debugbar
composer require barryvdh/laravel-debugbar --dev

# Enable Debugbar
'providers' => [
    // ...
    Barryvdh\Debugbar\ServiceProvider::class,
],
```

#### Logging Debug Information
```php
// Custom Logging
Log::debug('Debug information', [
    'request' => request()->all(),
    'user' => auth()->user(),
    'session' => session()->all(),
]);

// Performance Logging
$start = microtime(true);
// ... code execution
$end = microtime(true);
Log::debug('Execution time', ['time' => $end - $start]);
```

---

## 🗺️ Future Roadmap

### Phase 1: Foundation (Q1 2024)
- [x] Core platform development
- [x] Authentication system
- [x] Basic marketplace functionality
- [x] Certification module MVP
- [x] Deployment infrastructure

### Phase 2: Enhancement (Q2 2024)
- [ ] Advanced booking system
- [ ] Payment gateway integration
- [ ] Mobile app development
- [ ] Analytics dashboard
- [ ] API documentation

### Phase 3: Integration (Q3 2024)
- [ ] EraHajj integration
- [ ] Nusuk/Masar API integration
- [ ] WhatsApp API integration
- [ ] Advanced notification system
- [ ] Multi-language support

### Phase 4: Scaling (Q4 2024)
- [ ] Machine learning recommendations
- [ ] Advanced analytics
- [ ] IoT integration (GPS tracking)
- [ ] Blockchain for certificates
- [ ] Global expansion

### Phase 5: Innovation (2025)
- [ ] AI-powered travel assistant
- [ ] Virtual reality tours
- [ ] Advanced compliance automation
- [ ] Sustainable travel options
- [ ] Community features

### Technical Debt & Improvements
- [ ] Microservices architecture migration
- [ ] Advanced caching strategies
- [ ] Performance optimization
- [ ] Security enhancements
- [ ] Code quality improvements

---

## 📞 Support & Contact

### Development Team
- **Tech Lead**: [Name] - tech.lead@arofahajj.com
- **Backend Lead**: [Name] - backend.lead@arofahajj.com
- **Frontend Lead**: [Name] - frontend.lead@arofahajj.com
- **DevOps Lead**: [Name] - devops.lead@arofahajj.com

### Support Channels
- **Technical Support**: support@arofahajj.com
- **Documentation**: docs@arofahajj.com
- **Bug Reports**: github.com/arofahajj/arofahajj/issues
- **Feature Requests**: github.com/arofahajj/arofahajj/discussions

### Emergency Contacts
- **Production Issues**: +62-21-1234-5678 (24/7)
- **Security Issues**: security@arofahajj.com
- **Data Protection**: dpo@arofahajj.com

---

## 📄 License & Legal

### License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

### Compliance
- **Kemenag RI**: Fully compliant with Indonesian Ministry of Religious Affairs regulations
- **Saudi Arabia**: Compliant with Saudi Arabian digital pilgrimage regulations
- **GDPR**: Compliant with General Data Protection Regulation
- **PDPA**: Compliant with Indonesian Personal Data Protection Act

### Trademarks
- **Arofahajj®**: Registered trademark
- **MUHDIN®**: Registered trademark
- All other trademarks are the property of their respective owners.

---

## 🎉 Conclusion

Arofahajj represents a comprehensive digital transformation of the Hajj and Umrah ecosystem in Indonesia. By integrating cutting-edge technology with deep understanding of religious travel requirements, we're creating a platform that serves millions of pilgrims while maintaining the highest standards of compliance and security.

This documentation serves as a living document that will evolve with the platform. We welcome contributions, feedback, and suggestions from the community to make Arofahajj the best digital pilgrimage platform in the world.

**Together, we're making the sacred journey of Hajj and Umrah more accessible, transparent, and spiritually fulfilling for everyone.** 🕋✨

---

*Last Updated: October 2024*
*Version: 1.0.0*
*Documentation Team: Arofahajj Development Team*