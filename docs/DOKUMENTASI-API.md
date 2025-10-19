# 📡 Dokumentasi API Arofahajj

> Dokumentasi lengkap RESTful API untuk platform Arofahajj

## 📋 Daftar Isi

- [🎯 Overview](#-overview)
- [🔐 Authentication](#-authentication)
- [📊 API Endpoints](#-api-endpoints)
- [📝 Response Format](#-response-format)
- [❌ Error Handling](#-error-handling)
- [🔍 Filtering & Pagination](#-filtering--pagination)
- [📚 SDK & Libraries](#-sdk--libraries)
- [🧪 Testing API](#-testing-api)

---

## 🎯 Overview

Arofahajj API adalah RESTful API yang menyediakan akses programatik ke semua fitur platform Arofahajj. API ini dirancang untuk digunakan oleh:

- **Frontend Applications** - Web dan mobile apps
- **Third-party Integrations** - Payment gateways, external services
- **Internal Services** - Microservices communication
- **Partner Applications** - Travel agents, certification bodies

### 🌐 Base URLs

| Environment | Base URL |
|-------------|----------|
| **Development** | `http://localhost:8000/api/v1` |
| **Staging** | `https://staging.arofahajj.com/api/v1` |
| **Production** | `https://arofahajj.com/api/v1` |

### 📋 API Versioning

API menggunakan URL versioning:

```
/api/v1/ - Version 1 (Current)
/api/v2/ - Version 2 (Future)
```

### 🔑 Rate Limiting

- **Default**: 100 requests per menit per IP
- **Authenticated**: 1000 requests per menit per user
- **Burst**: 20 requests additional
- **Headers**: `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`

---

## 🔐 Authentication

### 🎯 Authentication Methods

API mendukung beberapa metode authentication:

#### 1. JWT Token Authentication (Recommended)

```http
Authorization: Bearer <jwt_token>
```

#### 2. API Key Authentication

```http
X-API-Key: <api_key>
```

#### 3. OAuth 2.0 (Coming Soon)

```http
Authorization: Bearer <oauth_token>
```

### 🔑 Getting JWT Token

#### Login
```http
POST /api/v1/auth/login
Content-Type: application/json

{
    "email": "user@example.com",
    "password": "password123"
}
```

**Response:**
```json
{
    "success": true,
    "data": {
        "access_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
        "refresh_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
        "token_type": "Bearer",
        "expires_in": 3600,
        "user": {
            "id": 1,
            "email": "user@example.com",
            "role": "jamaah",
            "profile": {
                "name": "John Doe",
                "phone": "+628123456789"
            }
        }
    }
}
```

#### Refresh Token
```http
POST /api/v1/auth/refresh
Content-Type: application/json
Authorization: Bearer <refresh_token>

{
    "refresh_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."
}
```

### 🚪 Logout
```http
POST /api/v1/auth/logout
Authorization: Bearer <access_token>
```

---

## 📊 API Endpoints

### 👤 Authentication Endpoints

#### Login
```http
POST /api/v1/auth/login
```

**Request Body:**
```json
{
    "email": "string|required|email",
    "password": "string|required|min:6",
    "remember_me": "boolean|optional"
}
```

**Response:**
```json
{
    "success": true,
    "data": {
        "access_token": "string",
        "refresh_token": "string",
        "token_type": "Bearer",
        "expires_in": 3600,
        "user": {
            "id": 1,
            "email": "user@example.com",
            "role": "jamaah|agent|admin",
            "profile": {
                "name": "string",
                "phone": "string",
                "avatar": "string|null"
            }
        }
    }
}
```

#### Register
```http
POST /api/v1/auth/register
```

**Request Body:**
```json
{
    "name": "string|required",
    "email": "string|required|email|unique:users",
    "password": "string|required|min:8|confirmed",
    "password_confirmation": "string|required",
    "phone": "string|required",
    "role": "string|required|in:jamaah,agent",
    "company_name": "string|required_if:role,agent",
    "license_number": "string|required_if:role,agent"
}
```

#### Forgot Password
```http
POST /api/v1/auth/forgot-password
```

**Request Body:**
```json
{
    "email": "string|required|email"
}
```

#### Reset Password
```http
POST /api/v1/auth/reset-password
```

**Request Body:**
```json
{
    "token": "string|required",
    "email": "string|required|email",
    "password": "string|required|min:8|confirmed",
    "password_confirmation": "string|required"
}
```

---

### 📦 Package Endpoints

#### Get Packages
```http
GET /api/v1/packages
```

**Query Parameters:**
```
page: integer (default: 1)
per_page: integer (default: 15, max: 100)
search: string (optional)
status: string (published|draft|sold_out|expired)
min_price: decimal (optional)
max_price: decimal (optional)
duration_min: integer (optional)
duration_max: integer (optional)
departure_date_from: date (YYYY-MM-DD)
departure_date_to: date (YYYY-MM-DD)
sort: string (price_asc|price_desc|date_asc|date_desc|created_desc)
company_id: integer (optional)
featured: boolean (optional)
```

**Response:**
```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "uuid": "550e8400-e29b-41d4-a716-446655440000",
            "title": "Paket Umrah Premium 12 Hari",
            "description": "Paket umrah premium dengan fasilitas bintang 5",
            "duration_days": 12,
            "price": 25000000,
            "quota_max": 50,
            "quota_booked": 15,
            "quota_available": 35,
            "departure_date": "2024-03-15",
            "return_date": "2024-03-26",
            "status": "published",
            "featured": true,
            "images": [
                {
                    "url": "https://example.com/image1.jpg",
                    "alt": "Masjidil Haram"
                }
            ],
            "facilities": [
                "Hotel Bintang 5",
                "Visa Umrah",
                "Tiket Pesawat",
                "Tour Guide"
            ],
            "company": {
                "id": 1,
                "name": "PT Travel Haji Umrah",
                "logo": "https://example.com/logo.jpg",
                "verified": true,
                "rating": 4.8
            },
            "created_at": "2024-01-15T10:30:00Z",
            "updated_at": "2024-01-15T10:30:00Z"
        }
    ],
    "meta": {
        "current_page": 1,
        "per_page": 15,
        "total": 150,
        "last_page": 10,
        "from": 1,
        "to": 15
    },
    "links": {
        "first": "https://arofahajj.com/api/v1/packages?page=1",
        "last": "https://arofahajj.com/api/v1/packages?page=10",
        "prev": null,
        "next": "https://arofahajj.com/api/v1/packages?page=2"
    }
}
```

#### Get Package Detail
```http
GET /api/v1/packages/{id}
```

**Response:**
```json
{
    "success": true,
    "data": {
        "id": 1,
        "uuid": "550e8400-e29b-41d4-a716-446655440000",
        "title": "Paket Umrah Premium 12 Hari",
        "description": "Paket umrah premium dengan fasilitas bintang 5",
        "duration_days": 12,
        "price": 25000000,
        "quota_max": 50,
        "quota_booked": 15,
        "quota_available": 35,
        "departure_date": "2024-03-15",
        "return_date": "2024-03-26",
        "status": "published",
        "featured": true,
        "itinerary": [
            {
                "day": 1,
                "title": "Keberangkatan dari Jakarta",
                "description": "Berkumpul di bandara Soekarno-Hatta",
                "meals": ["breakfast", "dinner"]
            }
        ],
        "accommodation": [
            {
                "name": "Makkah Royal Hotel",
                "rating": 5,
                "location": "Makkah",
                "distance_to_haram": "200m",
                "room_type": "Quad"
            }
        ],
        "flights": [
            {
                "airline": "Garuda Indonesia",
                "flight_number": "GA960",
                "departure": {
                    "airport": "CGK",
                    "city": "Jakarta",
                    "time": "2024-03-15T20:00:00Z"
                },
                "arrival": {
                    "airport": "JED",
                    "city": "Jeddah",
                    "time": "2024-03-16T02:00:00Z"
                }
            }
        ],
        "images": [
            {
                "url": "https://example.com/image1.jpg",
                "alt": "Masjidil Haram",
                "type": "hero"
            }
        ],
        "facilities": [
            "Hotel Bintang 5",
            "Visa Umrah",
            "Tiket Pesawat PP",
            "Tour Guide Berpengalaman",
            "Transportasi AC",
            "Makanan Halal",
            "Ziarah Tempat Bersejarah",
            "Asuransi Perjalanan"
        ],
        "inclusions": [
            "Akomodasi Hotel",
            "Tiket Pesawat",
            "Visa Umrah",
            "Transportasi Darat",
            "Makan Sesuai Program",
            "Tour Guide",
            "Air Zamzam 5L"
        ],
        "exclusions": [
            "Keperluan Pribadi",
            "Laundry",
            "Telepon",
            "Tips Tour Guide"
        ],
        "company": {
            "id": 1,
            "name": "PT Travel Haji Umrah",
            "logo": "https://example.com/logo.jpg",
            "verified": true,
            "rating": 4.8,
            "total_reviews": 245,
            "license_number": "U.123/2023",
            "address": "Jakarta, Indonesia",
            "phone": "+6221-1234567",
            "email": "info@travelhaji.com"
        },
        "reviews": {
            "average_rating": 4.8,
            "total_reviews": 245,
            "rating_distribution": {
                "5": 180,
                "4": 45,
                "3": 15,
                "2": 3,
                "1": 2
            }
        },
        "created_at": "2024-01-15T10:30:00Z",
        "updated_at": "2024-01-15T10:30:00Z"
    }
}
```

#### Create Package (Agent Only)
```http
POST /api/v1/packages
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
    "title": "string|required|max:255",
    "description": "string|required",
    "duration_days": "integer|required|min:1",
    "price": "numeric|required|min:0",
    "quota_max": "integer|required|min:1",
    "departure_date": "date|required|after:today",
    "return_date": "date|required|after:departure_date",
    "itinerary": "array|required",
    "accommodation": "array|required",
    "flights": "array|required",
    "facilities": "array|required",
    "inclusions": "array|required",
    "exclusions": "array|required",
    "images": "array|required",
    "featured": "boolean|optional"
}
```

#### Update Package (Owner Only)
```http
PUT /api/v1/packages/{id}
Authorization: Bearer <token>
Content-Type: application/json
```

#### Delete Package (Owner Only)
```http
DELETE /api/v1/packages/{id}
Authorization: Bearer <token>
```

---

### 📋 Booking Endpoints

#### Create Booking
```http
POST /api/v1/bookings
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
    "package_id": "integer|required|exists:packages,id",
    "participants": "array|required|min:1",
    "participants.*.name": "string|required",
    "participants.*.email": "string|required|email",
    "participants.*.phone": "string|required",
    "participants.*.birth_date": "date|required",
    "participants.*.gender": "string|required|in:male,female",
    "participants.*.passport_number": "string|required",
    "participants.*.passport_expiry": "date|required",
    "participants.*.passport_issue_date": "date|required",
    "participants.*.family_relationship": "string|required",
    "participants.*.room_preference": "string|in:quad,triple,double,single",
    "notes": "string|optional",
    "add_ons": "array|optional",
    "add_ons.*.id": "integer|required",
    "add_ons.*.quantity": "integer|required|min:1"
}
```

**Response:**
```json
{
    "success": true,
    "data": {
        "id": 12345,
        "booking_code": "ARO-20240115-12345",
        "package": {
            "id": 1,
            "title": "Paket Umrah Premium 12 Hari",
            "departure_date": "2024-03-15",
            "return_date": "2024-03-26"
        },
        "participants": [
            {
                "id": 1,
                "name": "Ahmad Rizki",
                "email": "ahmad@example.com",
                "phone": "+628123456789",
                "birth_date": "1985-05-15",
                "gender": "male",
                "passport_number": "A12345678",
                "passport_expiry": "2025-05-14",
                "family_relationship": "self",
                "room_preference": "quad"
            }
        ],
        "pricing": {
            "package_price": 25000000,
            "add_ons_price": 2500000,
            "discount": 0,
            "total_price": 27500000,
            "currency": "IDR"
        },
        "status": "pending_payment",
        "payment_deadline": "2024-01-22T10:30:00Z",
        "created_at": "2024-01-15T10:30:00Z"
    }
}
```

#### Get Bookings
```http
GET /api/v1/bookings
Authorization: Bearer <token>
```

**Query Parameters:**
```
page: integer (default: 1)
per_page: integer (default: 15)
status: string (pending_payment,pending,confirmed,completed,cancelled)
package_id: integer (optional)
departure_date_from: date (optional)
departure_date_to: date (optional)
sort: string (created_desc|created_asc|departure_asc|departure_desc)
```

#### Get Booking Detail
```http
GET /api/v1/bookings/{id}
Authorization: Bearer <token>
```

**Response:**
```json
{
    "success": true,
    "data": {
        "id": 12345,
        "booking_code": "ARO-20240115-12345",
        "package": {
            "id": 1,
            "title": "Paket Umrah Premium 12 Hari",
            "departure_date": "2024-03-15",
            "return_date": "2024-03-26",
            "company": {
                "name": "PT Travel Haji Umrah",
                "phone": "+6221-1234567"
            }
        },
        "participants": [
            {
                "id": 1,
                "name": "Ahmad Rizki",
                "email": "ahmad@example.com",
                "phone": "+628123456789",
                "birth_date": "1985-05-15",
                "gender": "male",
                "passport_number": "A12345678",
                "passport_expiry": "2025-05-14",
                "family_relationship": "self",
                "room_preference": "quad"
            }
        ],
        "pricing": {
            "package_price": 25000000,
            "add_ons_price": 2500000,
            "discount": 0,
            "total_price": 27500000,
            "currency": "IDR"
        },
        "payments": [
            {
                "id": 1,
                "amount": 27500000,
                "method": "midtrans",
                "status": "paid",
                "paid_at": "2024-01-16T14:30:00Z",
                "payment_url": "https://api.midtrans.com/v2/pay/..."
            }
        ],
        "documents": [
            {
                "type": "e_ticket",
                "url": "https://arofahajj.com/documents/e-ticket-12345.pdf",
                "generated_at": "2024-01-20T10:00:00Z"
            },
            {
                "type": "visa",
                "url": "https://arofahajj.com/documents/visa-12345.pdf",
                "generated_at": "2024-02-01T15:30:00Z"
            }
        ],
        "status": "confirmed",
        "status_history": [
            {
                "status": "pending_payment",
                "timestamp": "2024-01-15T10:30:00Z",
                "note": "Booking created, awaiting payment"
            },
            {
                "status": "confirmed",
                "timestamp": "2024-01-16T14:30:00Z",
                "note": "Payment confirmed"
            }
        ],
        "created_at": "2024-01-15T10:30:00Z",
        "updated_at": "2024-01-16T14:30:00Z"
    }
}
```

#### Update Booking Status (Agent/Admin Only)
```http
PUT /api/v1/bookings/{id}/status
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
    "status": "string|required|in:pending,confirmed,visa_issued,ticket_booked,completed,cancelled",
    "note": "string|optional",
    "documents": "array|optional"
}
```

---

### 💳 Payment Endpoints

#### Create Payment
```http
POST /api/v1/payments
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
    "booking_id": "integer|required|exists:bookings,id",
    "amount": "numeric|required",
    "method": "string|required|in:midtrans,xendit,bank_transfer,credit_card",
    "payment_details": "object|optional"
}
```

**Response:**
```json
{
    "success": true,
    "data": {
        "payment_id": "pay_123456789",
        "payment_url": "https://api.midtrans.com/v2/pay/...",
        "qr_code": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...",
        "amount": 27500000,
        "currency": "IDR",
        "expiry_time": "2024-01-22T10:30:00Z",
        "instructions": {
            "virtual_account": {
                "bank": "BCA",
                "account_number": "8806088196",
                "account_name": "AROFAHAJJ"
            },
            "ewallet": {
                "type": "gopay",
                "deep_link": "gopay://"
            }
        }
    }
}
```

#### Get Payment Status
```http
GET /api/v1/payments/{payment_id}
Authorization: Bearer <token>
```

#### Payment Webhook
```http
POST /api/v1/payments/webhook/midtrans
Content-Type: application/json
```

**Request Body (Midtrans):**
```json
{
    "transaction_time": "2024-01-16 14:30:00",
    "transaction_status": "settlement",
    "transaction_id": "order-12345",
    "status_message": "Success",
    "status_code": "200",
    "signature_key": "d8a5c8e5...",
    "payment_type": "bank_transfer",
    "order_id": "ARO-20240115-12345",
    "merchant_id": "12345",
    "gross_amount": "27500000.00"
}
```

---

### 📜 Certification Endpoints

#### Get Certifications
```http
GET /api/v1/certifications
Authorization: Bearer <token>
```

**Query Parameters:**
```
page: integer (default: 1)
per_page: integer (default: 15)
type: string (ppiu,pihk,kbihu,guide)
status: string (submitted,screening,audit_scheduled,audit_completed,awaiting_payment,certified,rejected)
company_id: integer (optional)
```

#### Create Certification Application
```http
POST /api/v1/certifications
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
    "type": "string|required|in:ppiu,pihk,kbihu,guide",
    "company_name": "string|required",
    "company_address": "string|required",
    "contact_person": "string|required",
    "contact_email": "string|required|email",
    "contact_phone": "string|required",
    "documents": "array|required",
    "documents.*.type": "string|required",
    "documents.*.url": "string|required|url",
    "documents.*.filename": "string|required"
}
```

#### Upload Certification Document
```http
POST /api/v1/certifications/{id}/documents
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Request Body:**
```
document: file|required
type: string|required
description: string|optional
```

#### Update Certification Status (Validator/Admin Only)
```http
PUT /api/v1/certifications/{id}/status
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
    "status": "string|required|in:screening,audit_scheduled,audit_completed,awaiting_payment,certified,rejected",
    "note": "string|optional",
    "audit_date": "date|optional",
    "auditor_id": "integer|optional"
}
```

---

### 👥 MUHDIN Endpoints

#### Get Members
```http
GET /api/v1/muhdin/members
Authorization: Bearer <token>
```

#### Create Member Registration
```http
POST /api/v1/muhdin/members
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
    "company_name": "string|required",
    "company_type": "string|required|in:ppiu,pihk,kbihu,vendor",
    "address": "string|required",
    "phone": "string|required",
    "email": "string|required|email",
    "contact_person": "string|required",
    "license_number": "string|required",
    "membership_type": "string|required|in:regular,premium",
    "documents": "array|required"
}
```

#### Get Events
```http
GET /api/v1/muhdin/events
```

#### Register for Event
```http
POST /api/v1/muhdin/events/{id}/register
Authorization: Bearer <token>
```

---

### 📊 Analytics Endpoints

#### Get Dashboard Stats (Admin Only)
```http
GET /api/v1/analytics/dashboard
Authorization: Bearer <token>
```

**Response:**
```json
{
    "success": true,
    "data": {
        "overview": {
            "total_users": 15420,
            "total_packages": 342,
            "total_bookings": 2856,
            "total_revenue": 78500000000
        },
        "monthly_stats": [
            {
                "month": "2024-01",
                "bookings": 245,
                "revenue": 6850000000,
                "new_users": 89
            }
        ],
        "top_packages": [
            {
                "id": 1,
                "title": "Paket Umrah Premium 12 Hari",
                "bookings": 45,
                "revenue": 1125000000
            }
        ],
        "user_growth": {
            "current_month": 89,
            "previous_month": 76,
            "growth_rate": 17.1
        }
    }
}
```

---

## 📝 Response Format

### ✅ Success Response

All successful responses follow this format:

```json
{
    "success": true,
    "data": {
        // Response data here
    },
    "meta": {
        "timestamp": "2024-01-15T10:30:00Z",
        "version": "v1",
        "request_id": "req_123456789"
    },
    "links": {
        "self": "https://arofahajj.com/api/v1/packages/1",
        "related": {
            "bookings": "https://arofahajj.com/api/v1/packages/1/bookings",
            "reviews": "https://arofahajj.com/api/v1/packages/1/reviews"
        }
    }
}
```

### 📄 Paginated Response

For list endpoints, the response includes pagination metadata:

```json
{
    "success": true,
    "data": [
        // Array of items
    ],
    "meta": {
        "current_page": 1,
        "per_page": 15,
        "total": 150,
        "last_page": 10,
        "from": 1,
        "to": 15,
        "has_more": true,
        "has_previous": false
    },
    "links": {
        "first": "https://arofahajj.com/api/v1/packages?page=1",
        "last": "https://arofahajj.com/api/v1/packages?page=10",
        "prev": null,
        "next": "https://arofahajj.com/api/v1/packages?page=2",
        "self": "https://arofahajj.com/api/v1/packages?page=1"
    }
}
```

---

## ❌ Error Handling

### 🚨 Error Response Format

All error responses follow this format:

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

### 📋 HTTP Status Codes

| Status Code | Description | Example |
|-------------|-------------|---------|
| **200** | OK | Successful GET, PUT, DELETE |
| **201** | Created | Resource successfully created |
| **204** | No Content | Successful DELETE with no response |
| **400** | Bad Request | Invalid request data |
| **401** | Unauthorized | Authentication required |
| **403** | Forbidden | Insufficient permissions |
| **404** | Not Found | Resource not found |
| **409** | Conflict | Resource conflict |
| **422** | Unprocessable Entity | Validation errors |
| **429** | Too Many Requests | Rate limit exceeded |
| **500** | Internal Server Error | Server error |
| **503** | Service Unavailable | Maintenance mode |

### 🔧 Error Codes

| Error Code | HTTP Status | Description |
|------------|-------------|-------------|
| `VALIDATION_ERROR` | 422 | Request validation failed |
| `UNAUTHORIZED` | 401 | Authentication required |
| `FORBIDDEN` | 403 | Insufficient permissions |
| `NOT_FOUND` | 404 | Resource not found |
| `CONFLICT` | 409 | Resource already exists |
| `RATE_LIMIT_EXCEEDED` | 429 | Rate limit exceeded |
| `INTERNAL_ERROR` | 500 | Internal server error |
| `SERVICE_UNAVAILABLE` | 503 | Service temporarily unavailable |
| `PAYMENT_FAILED` | 400 | Payment processing failed |
| `QUOTA_EXCEEDED` | 409 | Package quota exceeded |
| `BOOKING_NOT_FOUND` | 404 | Booking not found |
| `INVALID_STATUS_TRANSITION` | 400 | Invalid status transition |

---

## 🔍 Filtering & Pagination

### 🔍 Filtering

Most list endpoints support filtering via query parameters:

```http
GET /api/v1/packages?status=published&min_price=10000000&max_price=50000000&departure_date_from=2024-03-01
```

### 📄 Pagination

Pagination uses Laravel's standard pagination:

```http
GET /api/v1/packages?page=2&per_page=20
```

**Response Headers:**
```
X-Total-Count: 150
X-Page-Count: 10
X-Current-Page: 2
X-Per-Page: 20
```

### 🔄 Sorting

Sort results using the `sort` parameter:

```http
GET /api/v1/packages?sort=price_asc
GET /api/v1/packages?sort=departure_desc
GET /api/v1/packages?sort=created_desc
```

**Available Sort Options:**
- `price_asc` - Price low to high
- `price_desc` - Price high to low
- `date_asc` - Departure date ascending
- `date_desc` - Departure date descending
- `created_asc` - Created date ascending
- `created_desc` - Created date descending
- `rating_desc` - Rating high to low
- `reviews_desc` - Most reviews

### 🔍 Search

Full-text search using the `search` parameter:

```http
GET /api/v1/packages?search=umrah premium
```

Search covers these fields:
- Title
- Description
- Company name
- Facilities

---

## 📚 SDK & Libraries

### 🐍 PHP SDK

```php
// Installation
composer require arofahajj/php-sdk

// Usage
use Arofahajj\Client;

$client = new Client([
    'base_url' => 'https://arofahajj.com/api/v1',
    'api_key' => 'your_api_key_here'
]);

// Get packages
$packages = $client->packages()->all([
    'status' => 'published',
    'per_page' => 20
]);

// Create booking
$booking = $client->bookings()->create([
    'package_id' => 1,
    'participants' => [
        [
            'name' => 'John Doe',
            'email' => 'john@example.com',
            'phone' => '+628123456789',
            // ... other participant data
        ]
    ]
]);
```

### 📱 JavaScript/TypeScript SDK

```javascript
// Installation
npm install @arofahajj/js-sdk

// Usage
import { ArofahajjClient } from '@arofahajj/js-sdk';

const client = new ArofahajjClient({
    baseURL: 'https://arofahajj.com/api/v1',
    apiKey: 'your_api_key_here'
});

// Get packages
const packages = await client.packages.all({
    status: 'published',
    perPage: 20
});

// Create booking
const booking = await client.bookings.create({
    packageId: 1,
    participants: [
        {
            name: 'John Doe',
            email: 'john@example.com',
            phone: '+628123456789'
            // ... other participant data
        }
    ]
});
```

### 🐍 Python SDK

```python
# Installation
pip install arofahajj-python-sdk

# Usage
from arofahajj import ArofahajjClient

client = ArofahajjClient(
    base_url='https://arofahajj.com/api/v1',
    api_key='your_api_key_here'
)

# Get packages
packages = client.packages.all(
    status='published',
    per_page=20
)

# Create booking
booking = client.bookings.create(
    package_id=1,
    participants=[
        {
            'name': 'John Doe',
            'email': 'john@example.com',
            'phone': '+628123456789'
            # ... other participant data
        }
    ]
)
```

---

## 🧪 Testing API

### 🛠️ Using Postman

Import our Postman collection:

```json
{
    "info": {
        "name": "Arofahajj API",
        "description": "Arofahajj API Collection"
    },
    "variable": [
        {
            "key": "base_url",
            "value": "https://arofahajj.com/api/v1"
        },
        {
            "key": "api_key",
            "value": "your_api_key_here"
        }
    ]
}
```

### 🧪 Using cURL

#### Authentication
```bash
# Login
curl -X POST https://arofahajj.com/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'

# Get packages
curl -X GET https://arofahajj.com/api/v1/packages \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### Create Booking
```bash
curl -X POST https://arofahajj.com/api/v1/bookings \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "package_id": 1,
    "participants": [
      {
        "name": "John Doe",
        "email": "john@example.com",
        "phone": "+628123456789",
        "birth_date": "1985-05-15",
        "gender": "male",
        "passport_number": "A12345678",
        "passport_expiry": "2025-05-14",
        "family_relationship": "self",
        "room_preference": "quad"
      }
    ]
  }'
```

### 🧪 Automated Testing

#### Using Jest (JavaScript)
```javascript
import { ArofahajjClient } from '@arofahajj/js-sdk';

describe('Arofahajj API', () => {
    let client;
    
    beforeEach(() => {
        client = new ArofahajjClient({
            baseURL: process.env.API_BASE_URL,
            apiKey: process.env.API_KEY
        });
    });
    
    test('should get packages', async () => {
        const response = await client.packages.all();
        expect(response.success).toBe(true);
        expect(Array.isArray(response.data)).toBe(true);
    });
    
    test('should create booking', async () => {
        const booking = await client.bookings.create({
            package_id: 1,
            participants: [
                {
                    name: 'Test User',
                    email: 'test@example.com',
                    phone: '+628123456789',
                    birth_date: '1985-05-15',
                    gender: 'male',
                    passport_number: 'A12345678',
                    passport_expiry: '2025-05-14',
                    family_relationship: 'self',
                    room_preference: 'quad'
                }
            ]
        });
        
        expect(booking.success).toBe(true);
        expect(booking.data.booking_code).toBeDefined();
    });
});
```

#### Using PHPUnit (PHP)
```php
<?php

use Arofahajj\Client;
use PHPUnit\Framework\TestCase;

class ArofahajjApiTest extends TestCase
{
    private $client;
    
    protected function setUp(): void
    {
        $this->client = new Client([
            'base_url' => $_ENV['API_BASE_URL'],
            'api_key' => $_ENV['API_KEY']
        ]);
    }
    
    public function testGetPackages()
    {
        $response = $this->client->packages()->all();
        
        $this->assertTrue($response['success']);
        $this->assertIsArray($response['data']);
    }
    
    public function testCreateBooking()
    {
        $response = $this->client->bookings()->create([
            'package_id' => 1,
            'participants' => [
                [
                    'name' => 'Test User',
                    'email' => 'test@example.com',
                    'phone' => '+628123456789',
                    'birth_date' => '1985-05-15',
                    'gender' => 'male',
                    'passport_number' => 'A12345678',
                    'passport_expiry' => '2025-05-14',
                    'family_relationship' => 'self',
                    'room_preference' => 'quad'
                ]
            ]
        ]);
        
        $this->assertTrue($response['success']);
        $this->assertArrayHasKey('booking_code', $response['data']);
    }
}
```

---

## 🔄 Webhooks

### 📡 Configure Webhooks

Webhooks allow you to receive real-time notifications about events:

```http
POST /api/v1/webhooks
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
    "url": "https://your-app.com/webhooks/arofahajj",
    "events": [
        "booking.created",
        "booking.confirmed",
        "payment.completed",
        "certification.approved"
    ],
    "secret": "your_webhook_secret"
}
```

### 📦 Webhook Events

| Event | Description | Payload |
|-------|-------------|---------|
| `booking.created` | New booking created | Booking object |
| `booking.confirmed` | Booking confirmed | Booking object |
| `booking.cancelled` | Booking cancelled | Booking object |
| `payment.completed` | Payment completed | Payment object |
| `payment.failed` | Payment failed | Payment object |
| `certification.approved` | Certification approved | Certification object |
| `certification.rejected` | Certification rejected | Certification object |

### 🔐 Webhook Security

Webhooks are signed using HMAC-SHA256:

```php
// Verify webhook signature
$signature = $_SERVER['HTTP_X_AROFAHAJJ_SIGNATURE'];
$payload = file_get_contents('php://input');
$expectedSignature = hash_hmac('sha256', $payload, $webhookSecret);

if (hash_equals($expectedSignature, $signature)) {
    // Webhook is authentic
    $data = json_decode($payload, true);
    // Process webhook
}
```

---

## 📞 Support

### 🆘 Getting Help

If you encounter issues with the API:

1. **Check Documentation** - Review this documentation first
2. **Check Status** - Visit our status page: https://status.arofahajj.com
3. **Search Issues** - Check GitHub Issues for known problems
4. **Contact Support** - Email api-support@arofahajj.com

### 📊 API Status

- **Status Page**: https://status.arofahajj.com
- **Uptime History**: 99.9% uptime over last 30 days
- **Response Times**: Average 200ms for API endpoints

### 🔄 Changelog

API changes are documented in our changelog:

- **v1.2.0** - Added certification endpoints
- **v1.1.0** - Added webhook support
- **v1.0.0** - Initial API release

---

*Dokumentasi API ini akan terus diperbarui. Untuk pertanyaan atau saran, silakan hubungi tim API kami.*