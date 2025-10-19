# 📚 Dokumentasi Teknis Arofahajj

> Panduan lengkap arsitektur sistem, teknologi, dan implementasi teknis platform Arofahajj

## 📋 Daftar Isi

- [🏗️ Arsitektur Sistem](#️-arsitektur-sistem)
- [🗄️ Database Design](#️-database-design)
- [🔌 API Architecture](#-api-architecture)
- [🎨 Frontend Architecture](#-frontend-architecture)
- [🔒 Security & Compliance](#-security--compliance)
- [⚡ Performance Optimization](#-performance-optimization)
- [🚀 Deployment Architecture](#-deployment-architecture)
- [📊 Monitoring & Logging](#-monitoring--logging)

---

## 🏗️ Arsitektur Sistem

### 🎯 Overview Arsitektur

Platform Arofahajj menggunakan arsitektur **Microservices dengan pola Backend-for-Frontend (BFF)** untuk memisahkan kepentingan bisnis yang berbeda namun tetap terintegrasi.

```
┌─────────────────────────────────────────────────────────────┐
│                    Client Layer                             │
├─────────────────────────────────────────────────────────────┤
│  🌐 Web App (Next.js)  │  📱 Mobile App  │  🖥️ Admin Panel  │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    API Gateway                              │
│              (Nginx + Rate Limiting)                        │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                Microservices Layer                          │
├─────────────┬─────────────┬─────────────┬───────────────────┤
│   Auth      │  Marketplace│ Certification│   MUHDIN          │
│  Service    │   Service   │   Service   │   Service         │
└─────────────┴─────────────┴─────────────┴───────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                  Data Layer                                 │
├─────────────┬─────────────┬─────────────┬───────────────────┤
│   MySQL     │    Redis    │Elasticsearch│   File Storage    │
│ (Primary)   │   (Cache)   │   (Search)  │   (S3/Local)      │
└─────────────┴─────────────┴─────────────┴───────────────────┘
```

### 🔧 Teknologi Stack

#### Backend Services (Laravel 11)

| Service | Deskripsi | Teknologi |
|---------|-----------|-----------|
| **Auth Service** | Autentikasi & otorisasi | Laravel Sanctum, JWT |
| **Marketplace Service** | Manajemen paket & booking | Laravel, MySQL |
| **Certification Service** | Sertifikasi & audit | Laravel, Queue |
| **MUHDIN Service** | Keanggotaan asosiasi | Laravel, RBAC |
| **Payment Service** | Integrasi payment gateway | Laravel, Midtrans |
| **Notification Service** | Email, WhatsApp, Push | Laravel, WebSocket |

#### Frontend Applications

| Application | Framework | Deskripsi |
|-------------|-----------|-----------|
| **Web App** | Next.js 15 | Portal utama untuk jamaah & agen |
| **Admin Panel** | Next.js 15 + Shadcn/ui | Dashboard admin & CS |
| **Certification Portal** | Next.js 15 | Portal sertifikasi |
| **MUHDIN Portal** | Next.js 15 | Portal keanggotaan |

#### Infrastructure & DevOps

| Komponen | Teknologi | Fungsi |
|----------|-----------|--------|
| **Web Server** | Nginx | Reverse proxy & load balancing |
| **Container** | Docker | Containerization |
| **CI/CD** | GitHub Actions | Automated deployment |
| **Monitoring** | Sentry, LogRocket | Error tracking & performance |
| **CDN** | Cloudflare | Static asset delivery |

---

## 🗄️ Database Design

### 📊 Schema Overview

Database menggunakan pola **Multi-tenant dengan shared database, shared schema** untuk efisiensi biaya dan kemudahan maintenance.

#### 🏛️ Struktur Database Utama

```sql
-- Core Tables
users                    -- Data pengguna semua tipe
profiles                 -- Profil detail pengguna
companies               -- Data perusahaan/agen
memberships             -- Keanggotaan MUHDIN

-- Marketplace Tables
packages                -- Paket perjalanan
bookings                -- Pemesanan/pesanan
payments                -- Data pembayaran
reviews                 -- Rating & review

-- Certification Tables
certifications          -- Data sertifikasi
certification_documents -- Dokumen sertifikasi
audits                  -- Data audit
audit_findings          -- Temuan audit

-- System Tables
notifications           -- Notifikasi pengguna
activity_logs           -- Log aktivitas
settings                -- Konfigurasi sistem
```

### 🔗 Entity Relationship Diagram

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│    Users    │◄──►│  Profiles   │    │ Companies   │
├─────────────┤    ├─────────────┤    ├─────────────┤
│ id          │    │ user_id     │    │ id          │
│ email       │    │ phone       │    │ name        │
│ password    │    │ address     │    │ license_no  │
│ role        │    │ passport_no │    │ type        │
│ status      │    │ ...         │    │ ...         │
└─────────────┘    └─────────────┘    └─────────────┘
       │                   │                   │
       └───────────────────┼───────────────────┘
                           │
                           ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│  Bookings   │◄──►│  Packages   │◄──►│ Companies   │
├─────────────┤    ├─────────────┤    ├─────────────┤
│ id          │    │ id          │    │ id          │
│ user_id     │    │ company_id  │    │ name        │
│ package_id  │    │ title       │    │ ...         │
│ status      │    │ price       │    └─────────────┘
│ total_price │    │ quota       │
│ ...         │    │ ...         │
└─────────────┘    └─────────────┘
       │
       ▼
┌─────────────┐    ┌─────────────┐
│  Payments   │    │ Notifications│
├─────────────┤    ├─────────────┤
│ id          │    │ id          │
│ booking_id  │    │ user_id     │
│ amount      │    │ type        │
│ method      │    │ message     │
│ status      │    │ status      │
│ ...         │    │ ...         │
└─────────────┘    └─────────────┘
```

### 📝 Detail Tabel Penting

#### Users Table
```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    uuid VARCHAR(36) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('jamaah', 'agent', 'admin', 'validator', 'auditor') NOT NULL,
    status ENUM('active', 'inactive', 'pending', 'suspended') DEFAULT 'pending',
    email_verified_at TIMESTAMP NULL,
    last_login_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_status (status)
);
```

#### Packages Table
```sql
CREATE TABLE packages (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    uuid VARCHAR(36) UNIQUE NOT NULL,
    company_id BIGINT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    duration_days INT NOT NULL,
    price DECIMAL(12,2) NOT NULL,
    quota_max INT NOT NULL,
    quota_booked INT DEFAULT 0,
    departure_date DATE NOT NULL,
    return_date DATE NOT NULL,
    status ENUM('draft', 'published', 'sold_out', 'expired') DEFAULT 'draft',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (company_id) REFERENCES companies(id),
    INDEX idx_company (company_id),
    INDEX idx_status (status),
    INDEX idx_departure (departure_date),
    FULLTEXT idx_search (title, description)
);
```

---

## 🔌 API Architecture

### 🎯 Design Principles

API mengikuti prinsip **RESTful API** dengan tambahan **GraphQL** untuk kompleks query:

1. **Stateless** - Setiap request mengandung semua informasi yang dibutuhkan
2. **Resource-based** - URL mewakili resources (users, packages, bookings)
3. **HTTP Methods** - GET, POST, PUT, DELETE sesuai semantik
4. **Status Codes** - HTTP status codes yang konsisten
5. **Versioning** - API versioning via URL prefix (`/api/v1/`)

### 📡 API Endpoints Structure

```
/api/v1/
├── auth/
│   ├── POST /login
│   ├── POST /register
│   ├── POST /logout
│   ├── POST /refresh
│   └── POST /forgot-password
├── users/
│   ├── GET /me
│   ├── PUT /me
│   ├── GET /{id}
│   └── POST /{id}/verify
├── packages/
│   ├── GET /
│   ├── GET /{id}
│   ├── POST / (agent only)
│   ├── PUT /{id} (owner only)
│   └── DELETE /{id} (owner only)
├── bookings/
│   ├── GET /
│   ├── POST /
│   ├── GET /{id}
│   ├── PUT /{id}/status
│   └── POST /{id}/payment
├── certifications/
│   ├── GET /
│   ├── POST /
│   ├── GET /{id}
│   ├── POST /{id}/documents
│   └── PUT /{id}/status
└── muhdin/
    ├── GET /members
    ├── POST /members
    ├── GET /events
    └── POST /vote
```

### 📝 API Response Format

#### Success Response
```json
{
    "success": true,
    "data": {
        "id": 1,
        "title": "Paket Umrah Premium",
        "price": 25000000
    },
    "meta": {
        "timestamp": "2024-01-15T10:30:00Z",
        "version": "v1"
    },
    "links": {
        "self": "/api/v1/packages/1",
        "bookings": "/api/v1/packages/1/bookings"
    }
}
```

#### Error Response
```json
{
    "success": false,
    "error": {
        "code": "VALIDATION_ERROR",
        "message": "Data yang dikirim tidak valid",
        "details": {
            "email": ["Email sudah terdaftar"],
            "phone": ["Format nomor telepon tidak valid"]
        }
    },
    "meta": {
        "timestamp": "2024-01-15T10:30:00Z",
        "request_id": "req_123456789"
    }
}
```

### 🔐 Authentication & Authorization

#### JWT Token Structure
```json
{
    "header": {
        "alg": "HS256",
        "typ": "JWT"
    },
    "payload": {
        "sub": "user_123",
        "role": "agent",
        "permissions": ["package:create", "booking:view"],
        "iat": 1642248600,
        "exp": 1642335000
    }
}
```

#### Role-Based Access Control (RBAC)
```php
// Role Definitions
$roles = [
    'jamaah' => [
        'package:view', 'booking:create', 'booking:view_own'
    ],
    'agent' => [
        'package:create', 'package:update_own', 'booking:view_all'
    ],
    'admin' => [
        'package:manage_all', 'user:manage', 'system:config'
    ]
];
```

---

## 🎨 Frontend Architecture

### 🏗️ Component Architecture

Frontend menggunakan **Atomic Design Pattern** dengan hierarki:

```
src/components/
├── atoms/           # Elemen terkecil (Button, Input, Icon)
├── molecules/       # Kombinasi atoms (SearchBox, Card)
├── organisms/       # Kompleks components (Header, DataTable)
├── templates/       # Layout templates (PageLayout, AuthLayout)
└── pages/           # Halaman lengkap (HomePage, DashboardPage)
```

### 🔄 State Management

#### Global State (Zustand)
```typescript
// stores/authStore.ts
interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    login: (credentials: LoginCredentials) => Promise<void>;
    logout: () => void;
    refreshToken: () => Promise<void>;
}

// stores/packageStore.ts
interface PackageState {
    packages: Package[];
    filters: PackageFilters;
    pagination: Pagination;
    fetchPackages: (filters?: PackageFilters) => Promise<void>;
    updateFilters: (filters: Partial<PackageFilters>) => void;
}
```

#### Server State (React Query)
```typescript
// hooks/usePackages.ts
export const usePackages = (filters: PackageFilters) => {
    return useQuery({
        queryKey: ['packages', filters],
        queryFn: () => packageService.getPackages(filters),
        staleTime: 5 * 60 * 1000, // 5 minutes
        cacheTime: 10 * 60 * 1000, // 10 minutes
    });
};

export const useCreateBooking = () => {
    const queryClient = useQueryClient();
    
    return useMutation({
        mutationFn: bookingService.createBooking,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['bookings'] });
            toast.success('Pemesanan berhasil!');
        },
        onError: (error) => {
            toast.error(error.message);
        }
    });
};
```

### 🎯 Performance Optimization

#### Code Splitting
```typescript
// Dynamic imports untuk route-based splitting
const HomePage = lazy(() => import('../pages/HomePage'));
const DashboardPage = lazy(() => import('../pages/DashboardPage'));
const BookingPage = lazy(() => import('../pages/BookingPage'));

// Component-level splitting
const AdminPanel = lazy(() => import('../components/AdminPanel'));
```

#### Image Optimization
```typescript
// Next.js Image component dengan optimasi
import Image from 'next/image';

const PackageCard = ({ package }: { package: Package }) => (
    <Image
        src={package.image}
        alt={package.title}
        width={300}
        height={200}
        placeholder="blur"
        blurDataURL="data:image/jpeg;base64,..."
        className="rounded-lg object-cover"
    />
);
```

---

## 🔒 Security & Compliance

### 🛡️ Security Measures

#### Authentication Security
- **Password Hashing** - Bcrypt dengan cost factor 12
- **JWT Tokens** - Short-lived access token (15 menit) + refresh token (7 hari)
- **Rate Limiting** - 100 requests per menit per IP
- **2FA Support** - TOTP via Google Authenticator

#### Data Protection
```php
// Encryption untuk data sensitif
class PersonalDataEncryption
{
    public function encrypt(string $data): string
    {
        return encrypt($data); // Laravel's built-in encryption
    }
    
    public function decrypt(string $encrypted): string
    {
        return decrypt($encrypted);
    }
}

// PII masking untuk log
class LogSanitizer
{
    public function sanitizeEmail(string $email): string
    {
        $parts = explode('@', $email);
        $name = substr($parts[0], 0, 2) . '***';
        return $name . '@' . $parts[1];
    }
}
```

#### API Security
```php
// CORS Configuration
'paths' => ['api/*'],
'allowed_methods' => ['*'],
'allowed_origins' => [
    'https://arofahajj.com',
    'https://sertifikasi.arofahajj.com',
    'https://muhdin.id',
],
'allowed_headers' => ['*'],
'exposed_headers' => [],
'max_age' => 0,

// API Rate Limiting
'api' => [
    'throttle:api',
    'expires' => 60,
    'limit' => 100,
],
```

### 📋 Compliance Requirements

#### GDPR Compliance
- **Data Minimization** - Hanya收集必要的数据
- **Right to be Forgotten** - Fungsi delete account permanen
- **Data Portability** - Export data dalam format JSON/CSV
- **Consent Management** - Explicit consent untuk data processing

#### Kemenag Compliance
- **PPIU Verification** - Integrasi dengan database Kemenag
- **Quota Management** - Real-time quota checking
- **Reporting** - Automatic reporting ke Kemenag
- **Audit Trail** - Complete audit log untuk semua transaksi

---

## ⚡ Performance Optimization

### 🚀 Caching Strategy

#### Multi-Level Caching
```
Browser Cache (CDN)
       ↓
Application Cache (Redis)
       ↓
Database Cache (MySQL Query Cache)
       ↓
Database (MySQL)
```

#### Redis Cache Implementation
```php
// Cache tags untuk invalidation yang efisien
Cache::tags(['packages', 'company:'.$companyId])->remember(
    "packages.{$companyId}.{$page}",
    3600, // 1 hour
    function () use ($companyId, $page) {
        return Package::where('company_id', $companyId)
            ->paginate($page);
    }
);

// Cache invalidation otomatis
Cache::tags(['packages', 'company:'.$companyId])->flush();
```

### 📊 Database Optimization

#### Query Optimization
```sql
-- Indexing strategy
CREATE INDEX idx_packages_search ON packages(status, departure_date, price);
CREATE INDEX idx_bookings_user ON bookings(user_id, status, created_at);

-- Query optimization dengan subquery
SELECT p.*, 
       (SELECT COUNT(*) FROM bookings b 
        WHERE b.package_id = p.id AND b.status = 'confirmed') as booked_count
FROM packages p 
WHERE p.status = 'published'
ORDER BY p.departure_date ASC;
```

#### Connection Pooling
```php
// Database configuration for high concurrency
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
        ],
    ],
],
```

---

## 🚀 Deployment Architecture

### 🐳 Container Strategy

#### Multi-Stage Docker Build
```dockerfile
# Backend Dockerfile
FROM node:18-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci --only=production
COPY frontend/ ./
RUN npm run build

FROM php:8.2-fpm-alpine AS backend
WORKDIR /app
COPY backend/ .
COPY --from=frontend-build /app/frontend/dist ./public/
RUN docker-php-ext-install pdo_mysql redis
RUN composer install --no-dev --optimize-autoloader
EXPOSE 9000
CMD ["php-fpm"]
```

#### Docker Compose Configuration
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "8000:80"
    environment:
      - APP_ENV=production
      - DB_HOST=mysql
      - REDIS_HOST=redis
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

  redis:
    image: redis:7-alpine
    volumes:
      - redis_data:/data

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/ssl/certs
    depends_on:
      - app

volumes:
  mysql_data:
  redis_data:
```

### 🔄 CI/CD Pipeline

#### GitHub Actions Workflow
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
          php-version: '8.2'
      - name: Install Dependencies
        run: composer install --no-progress --no-suggest
      - name: Run Tests
        run: vendor/bin/phpunit

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Server
        uses: appleboy/ssh-action@v0.1.5
        with:
          host: ${{ secrets.HOST }}
          username: ${{ secrets.USERNAME }}
          key: ${{ secrets.SSH_KEY }}
          script: |
            cd /var/www/arofahajj
            git pull origin main
            docker-compose down
            docker-compose up -d --build
```

---

## 📊 Monitoring & Logging

### 📈 Application Monitoring

#### Health Check Endpoints
```php
// Health check controller
class HealthController extends Controller
{
    public function index()
    {
        return response()->json([
            'status' => 'healthy',
            'timestamp' => now()->toISOString(),
            'services' => [
                'database' => $this->checkDatabase(),
                'redis' => $this->checkRedis(),
                'storage' => $this->checkStorage(),
            ],
            'version' => config('app.version'),
        ]);
    }
    
    private function checkDatabase(): bool
    {
        try {
            DB::connection()->getPdo();
            return true;
        } catch (Exception $e) {
            return false;
        }
    }
}
```

#### Performance Monitoring
```javascript
// Frontend performance monitoring
import * as Sentry from '@sentry/nextjs';

Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    environment: process.env.NODE_ENV,
    tracesSampleRate: 0.1,
    beforeSend(event) {
        // Filter sensitive data
        if (event.exception) {
            // Remove PII from stack trace
            event.exception.values[0].stacktrace = 
                this.sanitizeStackTrace(event.exception.values[0].stacktrace);
        }
        return event;
    }
});
```

### 📝 Logging Strategy

#### Structured Logging
```php
// Custom logger dengan context
class ArofahajjLogger
{
    public function logBookingCreated(Booking $booking): void
    {
        Log::info('Booking created', [
            'event' => 'booking.created',
            'booking_id' => $booking->id,
            'user_id' => $booking->user_id,
            'package_id' => $booking->package_id,
            'amount' => $booking->total_price,
            'timestamp' => now()->toISOString(),
            'ip_address' => request()->ip(),
            'user_agent' => request()->userAgent(),
        ]);
    }
}
```

#### Log Aggregation dengan ELK Stack
```yaml
# docker-compose.monitoring.yml
version: '3.8'
services:
  elasticsearch:
    image: docker.elastic.co/elasticsearch/elasticsearch:8.5.0
    environment:
      - discovery.type=single-node
      - "ES_JAVA_OPTS=-Xms512m -Xmx512m"
    ports:
      - "9200:9200"

  logstash:
    image: docker.elastic.co/logstash/logstash:8.5.0
    volumes:
      - ./logstash.conf:/usr/share/logstash/pipeline/logstash.conf
    depends_on:
      - elasticsearch

  kibana:
    image: docker.elastic.co/kibana/kibana:8.5.0
    ports:
      - "5601:5601"
    environment:
      - ELASTICSEARCH_HOSTS=http://elasticsearch:9200
    depends_on:
      - elasticsearch
```

---

## 🔧 Development Tools & Standards

### 📏 Code Standards

#### PHP Standards (PSR-12)
```php
<?php
declare(strict_types=1);

namespace App\Services;

use App\Models\Package;
use Illuminate\Support\Collection;

final class PackageService
{
    public function getActivePackages(): Collection
    {
        return Package::query()
            ->where('status', '=', 'published')
            ->where('departure_date', '>', now())
            ->orderBy('departure_date')
            ->get();
    }
    
    public function checkPackageAvailability(int $packageId): bool
    {
        $package = Package::findOrFail($packageId);
        
        return $package->quota_booked < $package->quota_max
            && $package->departure_date->gt(now()->addDays(7));
    }
}
```

#### TypeScript Standards
```typescript
// Interface definitions
interface Package {
    id: number;
    title: string;
    description: string;
    price: number;
    durationDays: number;
    quotaMax: number;
    quotaBooked: number;
    departureDate: string;
    returnDate: string;
    status: PackageStatus;
    company: Company;
}

enum PackageStatus {
    DRAFT = 'draft',
    PUBLISHED = 'published',
    SOLD_OUT = 'sold_out',
    EXPIRED = 'expired',
}

// Service class
class PackageService {
    async getPackage(id: number): Promise<Package> {
        const response = await api.get(`/packages/${id}`);
        return PackageSchema.parse(response.data);
    }
    
    async searchPackages(filters: PackageFilters): Promise<Package[]> {
        const response = await api.get('/packages', { params: filters });
        return z.array(PackageSchema).parse(response.data.data);
    }
}
```

### 🧪 Testing Strategy

#### Backend Testing (PHPUnit)
```php
class PackageServiceTest extends TestCase
{
    use RefreshDatabase;
    
    public function test_can_get_active_packages(): void
    {
        // Arrange
        Package::factory()->create(['status' => 'published']);
        Package::factory()->create(['status' => 'draft']);
        
        // Act
        $packages = $this->packageService->getActivePackages();
        
        // Assert
        $this->assertCount(1, $packages);
        $this->assertEquals('published', $packages->first()->status);
    }
    
    public function test_check_package_availability(): void
    {
        $package = Package::factory()->create([
            'quota_max' => 10,
            'quota_booked' => 5,
            'departure_date' => now()->addDays(10),
        ]);
        
        $isAvailable = $this->packageService->checkPackageAvailability($package->id);
        
        $this->assertTrue($isAvailable);
    }
}
```

#### Frontend Testing (Jest + React Testing Library)
```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PackageList } from '../PackageList';

const createTestQueryClient = () => new QueryClient({
    defaultOptions: {
        queries: { retry: false },
        mutations: { retry: false },
    },
});

describe('PackageList', () => {
    it('displays loading state initially', () => {
        const queryClient = createTestQueryClient();
        
        render(
            <QueryClientProvider client={queryClient}>
                <PackageList />
            </QueryClientProvider>
        );
        
        expect(screen.getByText('Loading...')).toBeInTheDocument();
    });
    
    it('displays packages after loading', async () => {
        const queryClient = createTestQueryClient();
        const mockPackages = [
            { id: 1, title: 'Paket Umrah A', price: 25000000 },
            { id: 2, title: 'Paket Umrah B', price: 30000000 },
        ];
        
        jest.spyOn(api, 'get').mockResolvedValue({ data: { data: mockPackages } });
        
        render(
            <QueryClientProvider client={queryClient}>
                <PackageList />
            </QueryClientProvider>
        );
        
        await waitFor(() => {
            expect(screen.getByText('Paket Umrah A')).toBeInTheDocument();
            expect(screen.getByText('Paket Umrah B')).toBeInTheDocument();
        });
    });
});
```

---

## 📚 Documentation Standards

### 📝 API Documentation (OpenAPI 3.0)

```yaml
openapi: 3.0.3
info:
  title: Arofahajj API
  description: API untuk platform Haji dan Umrah Arofahajj
  version: 1.0.0
  contact:
    name: API Support
    email: api@arofahajj.com

paths:
  /api/v1/packages:
    get:
      summary: Get list of packages
      parameters:
        - name: page
          in: query
          schema:
            type: integer
            default: 1
        - name: per_page
          in: query
          schema:
            type: integer
            default: 15
      responses:
        '200':
          description: Successful response
          content:
            application/json:
              schema:
                type: object
                properties:
                  success:
                    type: boolean
                  data:
                    type: array
                    items:
                      $ref: '#/components/schemas/Package'
```

### 📖 README Standards

Setiap modul/package memiliki README dengan struktur:

1. **Deskripsi** - Apa yang dilakukan modul ini
2. **Instalasi** - Cara install dan setup
3. **Penggunaan** - Contoh penggunaan dasar
4. **API Reference** - Link ke dokumentasi API
5. **Testing** - Cara menjalankan test
6. **Kontribusi** - Panduan kontribusi
7. **Lisensi** - Informasi lisensi

---

## 🎯 Best Practices

### 🚀 Performance Best Practices

1. **Database Optimization**
   - Gunakan indexing yang tepat
   - Avoid N+1 queries dengan eager loading
   - Implementasi query caching

2. **Frontend Optimization**
   - Code splitting dan lazy loading
   - Image optimization dengan Next.js Image
   - Implementasi virtual scrolling untuk long lists

3. **Caching Strategy**
   - Multi-level caching (browser, CDN, application, database)
   - Cache invalidation yang efisien
   - Redis untuk session dan distributed cache

### 🔒 Security Best Practices

1. **Input Validation**
   - Server-side validation untuk semua input
   - Sanitization data sebelum processing
   - Type checking dengan TypeScript

2. **Authentication & Authorization**
   - JWT dengan short expiration
   - Role-based access control (RBAC)
   - Rate limiting untuk API endpoints

3. **Data Protection**
   - Encryption untuk data sensitif
   - PII masking di logs
   - Regular security audits

### 📝 Code Quality Best Practices

1. **Code Standards**
   - PSR-12 untuk PHP
   - Prettier + ESLint untuk JavaScript/TypeScript
   - Consistent naming conventions

2. **Testing**
   - Unit tests untuk business logic
   - Integration tests untuk API endpoints
   - E2E tests untuk critical user journeys

3. **Documentation**
   - API documentation dengan OpenAPI
   - Code comments untuk complex logic
   - README untuk setiap module

---

*Dokumentasi ini akan terus diperbarui seiring dengan perkembangan projek. Untuk pertanyaan atau klarifikasi, silakan hubungi tim development.*