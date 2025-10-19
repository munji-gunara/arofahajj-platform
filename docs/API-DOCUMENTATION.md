# Arofahajj API Documentation
## Complete REST API Reference

---

## 📋 Table of Contents

1. [Authentication](#authentication)
2. [Marketplace API](#marketplace-api)
3. [Booking API](#booking-api)
4. [Certification API](#certification-api)
5. [Membership API](#membership-api)
6. [Payment API](#payment-api)
7. [User Management API](#user-management-api)
8. [Notification API](#notification-api)
9. [Analytics API](#analytics-api)
10. [Webhook API](#webhook-api)

---

## 🔐 Authentication

### Base URL
```
Production: https://api.arofahajj.com/v1
Staging: https://api-staging.arofahajj.com/v1
```

### Authentication Methods

#### Bearer Token Authentication
```http
Authorization: Bearer {token}
```

#### API Key Authentication
```http
X-API-Key: {api_key}
```

### Endpoints

#### POST /auth/login
Login user and return authentication token.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "remember": true
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "name": "John Doe",
      "email": "user@example.com",
      "phone": "+62812345678",
      "user_type": "jamaah",
      "status": "active",
      "email_verified_at": "2024-01-01T00:00:00Z",
      "created_at": "2024-01-01T00:00:00Z"
    },
    "token": "1|abcdef123456789",
    "expires_at": "2025-01-01T00:00:00Z",
    "abilities": ["read:profile", "write:bookings"]
  },
  "message": "Login successful"
}
```

#### POST /auth/register
Register new user account.

**Request:**
```json
{
  "name": "John Doe",
  "email": "user@example.com",
  "password": "password123",
  "password_confirmation": "password123",
  "phone": "+62812345678",
  "user_type": "jamaah",
  "company_name": "PT Travel Umrah",
  "company_license": "license_number",
  "referral_code": "REF123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "name": "John Doe",
      "email": "user@example.com",
      "phone": "+62812345678",
      "user_type": "jamaah",
      "status": "pending_verification",
      "verification_required": true
    },
    "token": "1|abcdef123456789",
    "verification_sent": true
  },
  "message": "Registration successful. Please check your email for verification."
}
```

#### POST /auth/logout
Logout user and invalidate token.

**Headers:**
```http
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

#### POST /auth/refresh
Refresh authentication token.

**Headers:**
```http
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "1|newtoken123456789",
    "expires_at": "2025-01-01T00:00:00Z"
  },
  "message": "Token refreshed successfully"
}
```

---

## 🛒 Marketplace API

### GET /marketplace/packages
Get list of available packages with filtering and pagination.

**Query Parameters:**
```
search: string (optional)
category: string (umrah|haji|haji-plus)
departure_date: string (YYYY-MM-DD)
duration_min: integer (optional)
duration_max: integer (optional)
price_min: integer (optional)
price_max: integer (optional)
currency: string (IDR|SAR)
sort: string (price_asc|price_desc|departure_asc|rating_desc|featured)
featured: boolean (optional)
vendor_id: string (optional)
page: integer (default: 1)
per_page: integer (default: 20, max: 100)
```

**Response:**
```json
{
  "success": true,
  "data": {
    "packages": [
      {
        "id": "uuid",
        "title": "Umrah Plus Turki 12 Hari",
        "description": "Paket umrah eksklusif dengan tour Turki",
        "category": "umrah",
        "duration_days": 12,
        "price": 25000000,
        "currency": "IDR",
        "quota": 50,
        "quota_booked": 15,
        "facilities": [
          "Hotel bintang 4",
          "Makanan 3x sehari",
          "Tour guide berpengalaman",
          "Asuransi perjalanan"
        ],
        "itinerary": [
          {
            "day": 1,
            "title": "Keberangkatan dari Jakarta",
            "description": "Berkumpul di bandara Soekarno-Hatta"
          }
        ],
        "images": [
          "https://cdn.arofahajj.com/packages/1/image1.jpg",
          "https://cdn.arofahajj.com/packages/1/image2.jpg"
        ],
        "vendor": {
          "id": "uuid",
          "name": "PT Travel Umrah Berkah",
          "logo": "https://cdn.arofahajj.com/vendors/1/logo.jpg",
          "rating": 4.8,
          "reviews_count": 125,
          "verified": true
        },
        "departure_dates": [
          "2024-12-01",
          "2024-12-15",
          "2025-01-01"
        ],
        "featured": true,
        "rating": 4.7,
        "reviews_count": 89,
        "created_at": "2024-01-01T00:00:00Z"
      }
    ],
    "pagination": {
      "current_page": 1,
      "last_page": 5,
      "per_page": 20,
      "total": 100,
      "from": 1,
      "to": 20
    },
    "filters": {
      "categories": ["umrah", "haji", "haji-plus"],
      "durations": [9, 12, 15, 21],
      "price_ranges": [
        {"min": 15000000, "max": 25000000},
        {"min": 25000000, "max": 40000000}
      ]
    }
  }
}
```

### GET /marketplace/packages/{id}
Get detailed information about a specific package.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "Umrah Plus Turki 12 Hari",
    "description": "Paket umrah eksklusif dengan tour Turki",
    "category": "umrah",
    "duration_days": 12,
    "price": 25000000,
    "currency": "IDR",
    "quota": 50,
    "quota_booked": 15,
    "facilities": [
      "Hotel bintang 4",
      "Makanan 3x sehari",
      "Tour guide berpengalaman",
      "Asuransi perjalanan"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Keberangkatan dari Jakarta",
        "description": "Berkumpul di bandara Soekarno-Hatta",
        "meals": ["breakfast", "dinner"],
        "accommodation": "Hotel Jakarta Airport"
      }
    ],
    "images": [
      "https://cdn.arofahajj.com/packages/1/image1.jpg",
      "https://cdn.arofahajj.com/packages/1/image2.jpg"
    ],
    "vendor": {
      "id": "uuid",
      "name": "PT Travel Umrah Berkah",
      "logo": "https://cdn.arofahajj.com/vendors/1/logo.jpg",
      "description": "Penyelenggara travel umrah terpercaya sejak 2010",
      "address": "Jakarta, Indonesia",
      "phone": "+62812345678",
      "email": "info@travelumrah.com",
      "website": "https://travelumrah.com",
      "rating": 4.8,
      "reviews_count": 125,
      "verified": true,
      "licenses": ["PPIU-123", "IATA-456"]
    },
    "departure_dates": [
      {
        "date": "2024-12-01",
        "available_quota": 35,
        "price": 25000000,
        "early_bird_discount": 10
      }
    ],
    "inclusions": [
      "Tiket pesawat PP",
      "Akomodasi hotel",
      "Transportasi darat",
      "Visa umrah",
      "Asuransi"
    ],
    "exclusions": [
      "Keperluan pribadi",
      "Tour tambahan",
      "Tips untuk guide"
    ],
    "requirements": [
      "Paspor valid 8 bulan",
      "Foto 4x6 (4 lembar)",
      "Kartu vaksin",
      "Buku nikah (suami-istri)"
    ],
    "cancellation_policy": {
      "before_30_days": 50,
      "before_15_days": 75,
      "before_7_days": 90,
      "less_than_7_days": 100
    },
    "featured": true,
    "rating": 4.7,
    "reviews_count": 89,
    "reviews": [
      {
        "id": "uuid",
        "user": {
          "name": "Ahmad Rizki",
          "avatar": "https://cdn.arofahajj.com/users/1/avatar.jpg"
        },
        "rating": 5,
        "comment": "Pelayanan sangat memuaskan, guide profesional",
        "created_at": "2024-01-01T00:00:00Z"
      }
    ],
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
}
```

### GET /marketplace/vendors
Get list of verified vendors.

**Query Parameters:**
```
search: string (optional)
category: string (optional)
verified: boolean (optional)
rating_min: number (optional)
page: integer (default: 1)
per_page: integer (default: 20)
```

**Response:**
```json
{
  "success": true,
  "data": {
    "vendors": [
      {
        "id": "uuid",
        "name": "PT Travel Umrah Berkah",
        "logo": "https://cdn.arofahajj.com/vendors/1/logo.jpg",
        "description": "Penyelenggara travel umrah terpercaya sejak 2010",
        "address": "Jakarta, Indonesia",
        "phone": "+62812345678",
        "email": "info@travelumrah.com",
        "website": "https://travelumrah.com",
        "rating": 4.8,
        "reviews_count": 125,
        "verified": true,
        "licenses": ["PPIU-123", "IATA-456"],
        "packages_count": 15,
        "established_year": 2010,
        "specializations": ["umrah", "haji-plus"],
        "created_at": "2024-01-01T00:00:00Z"
      }
    ],
    "pagination": {
      "current_page": 1,
      "last_page": 3,
      "per_page": 20,
      "total": 50
    }
  }
}
```

---

## 📅 Booking API

### POST /bookings
Create a new booking.

**Headers:**
```http
Authorization: Bearer {token}
```

**Request:**
```json
{
  "package_id": "uuid",
  "departure_date": "2024-12-01",
  "passengers": [
    {
      "name": "Ahmad Rizki",
      "email": "ahmad@example.com",
      "phone": "+62812345678",
      "date_of_birth": "1990-01-01",
      "gender": "male",
      "passport_number": "A12345678",
      "passport_expiry": "2025-01-01",
      "nationality": "ID",
      "id_card_number": "3171050101900001",
      "relationship": "self",
      "room_preference": "double",
      "dietary_requirements": ["halal", "vegetarian"],
      "medical_conditions": "None"
    }
  ],
  "add_ons": [
    {
      "id": "uuid",
      "name": "Travel Insurance",
      "price": 500000,
      "quantity": 1
    }
  ],
  "insurance": true,
  "special_requests": "Prefer room near elevator",
  "contact_person": {
    "name": "Ahmad Rizki",
    "phone": "+62812345678",
    "email": "ahmad@example.com",
    "relationship": "self"
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "booking": {
      "id": "uuid",
      "booking_number": "BK-2024-001234",
      "user_id": "uuid",
      "package": {
        "id": "uuid",
        "title": "Umrah Plus Turki 12 Hari",
        "vendor": {
          "name": "PT Travel Umrah Berkah",
          "phone": "+62812345678"
        }
      },
      "departure_date": "2024-12-01",
      "passengers": [
        {
          "name": "Ahmad Rizki",
          "passport_number": "A12345678"
        }
      ],
      "add_ons": [
        {
          "name": "Travel Insurance",
          "price": 500000,
          "quantity": 1
        }
      ],
      "total_amount": 25500000,
      "currency": "IDR",
      "status": "pending",
      "payment_status": "pending",
      "payment_url": "https://midtrans.com/payment/BK-2024-001234",
      "expires_at": "2024-01-02T00:00:00Z",
      "created_at": "2024-01-01T00:00:00Z"
    }
  },
  "message": "Booking created successfully. Please complete payment within 24 hours."
}
```

### GET /bookings
Get user's booking list.

**Headers:**
```http
Authorization: Bearer {token}
```

**Query Parameters:**
```
status: string (pending|confirmed|processing|completed|cancelled)
payment_status: string (pending|paid|refunded|failed)
year: integer (optional)
page: integer (default: 1)
per_page: integer (default: 20)
```

**Response:**
```json
{
  "success": true,
  "data": {
    "bookings": [
      {
        "id": "uuid",
        "booking_number": "BK-2024-001234",
        "package": {
          "id": "uuid",
          "title": "Umrah Plus Turki 12 Hari",
          "image": "https://cdn.arofahajj.com/packages/1/image1.jpg",
          "vendor": {
            "name": "PT Travel Umrah Berkah"
          }
        },
        "departure_date": "2024-12-01",
        "passengers_count": 1,
        "total_amount": 25500000,
        "currency": "IDR",
        "status": "confirmed",
        "payment_status": "paid",
        "visa_status": "issued",
        "flight_status": "booked",
        "hotel_status": "booked",
        "created_at": "2024-01-01T00:00:00Z"
      }
    ],
    "pagination": {
      "current_page": 1,
      "last_page": 2,
      "per_page": 20,
      "total": 25
    }
  }
}
```

### GET /bookings/{id}
Get detailed booking information.

**Headers:**
```http
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "booking": {
      "id": "uuid",
      "booking_number": "BK-2024-001234",
      "user": {
        "name": "Ahmad Rizki",
        "email": "ahmad@example.com",
        "phone": "+62812345678"
      },
      "package": {
        "id": "uuid",
        "title": "Umrah Plus Turki 12 Hari",
        "vendor": {
          "name": "PT Travel Umrah Berkah",
          "phone": "+62812345678",
          "email": "info@travelumrah.com"
        },
        "itinerary": [
          {
            "day": 1,
            "title": "Keberangkatan dari Jakarta",
            "description": "Berkumpul di bandara Soekarno-Hatta"
          }
        ]
      },
      "departure_date": "2024-12-01",
      "passengers": [
        {
          "name": "Ahmad Rizki",
          "email": "ahmad@example.com",
          "phone": "+62812345678",
          "date_of_birth": "1990-01-01",
          "gender": "male",
          "passport_number": "A12345678",
          "passport_expiry": "2025-01-01",
          "nationality": "ID",
          "room_preference": "double",
          "dietary_requirements": ["halal", "vegetarian"]
        }
      ],
      "add_ons": [
        {
          "name": "Travel Insurance",
          "price": 500000,
          "quantity": 1
        }
      ],
      "total_amount": 25500000,
      "currency": "IDR",
      "status": "confirmed",
      "payment_status": "paid",
      "visa_status": "issued",
      "visa_details": {
        "visa_number": "SA-12345678",
        "issue_date": "2024-11-15",
        "expiry_date": "2025-11-15",
        "pdf_url": "https://cdn.arofahajj.com/visas/BK-2024-001234.pdf"
      },
      "flight_details": {
        "airline": "Garuda Indonesia",
        "flight_number": "GA-960",
        "departure": {
          "airport": "CGK",
          "date": "2024-12-01",
          "time": "20:00"
        },
        "arrival": {
          "airport": "JED",
          "date": "2024-12-02",
          "time": "03:00"
        },
        "ticket_url": "https://cdn.arofahajj.com/tickets/BK-2024-001234.pdf"
      },
      "hotel_details": {
        "name": "Makkah Royal Tower",
        "address": "Abdul Aziz Rd, Makkah",
        "check_in": "2024-12-02",
        "check_out": "2024-12-10",
        "room_type": "Double",
        "confirmation_url": "https://cdn.arofahajj.com/hotels/BK-2024-001234.pdf"
      },
      "timeline": [
        {
          "status": "pending",
          "title": "Booking Created",
          "description": "Your booking has been created",
          "timestamp": "2024-01-01T00:00:00Z"
        },
        {
          "status": "confirmed",
          "title": "Payment Confirmed",
          "description": "Payment has been received and confirmed",
          "timestamp": "2024-01-01T01:00:00Z"
        }
      ],
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T01:00:00Z"
    }
  }
}
```

### POST /bookings/{id}/cancel
Cancel a booking.

**Headers:**
```http
Authorization: Bearer {token}
```

**Request:**
```json
{
  "reason": "Change of travel plans",
  "refund_method": "bank_transfer",
  "bank_details": {
    "bank_name": "BCA",
    "account_number": "1234567890",
    "account_name": "Ahmad Rizki"
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "booking": {
      "id": "uuid",
      "status": "cancelled",
      "cancellation_reason": "Change of travel plans",
      "refund_amount": 12750000,
      "refund_status": "processing",
      "estimated_refund_date": "2024-01-15"
    }
  },
  "message": "Booking cancelled successfully. Refund will be processed within 7-14 business days."
}
```

---

## 🏆 Certification API

### POST /certification/applications
Submit new certification application.

**Headers:**
```http
Authorization: Bearer {token}
```

**Request:**
```json
{
  "certification_type": "ppi u",
  "company_name": "PT Travel Umrah Berkah",
  "company_address": "Jl. Sudirman No. 123, Jakarta",
  "contact_person": "Ahmad Rizki",
  "email": "ahmad@travelumrah.com",
  "phone": "+62812345678",
  "website": "https://travelumrah.com",
  "established_year": 2010,
  "documents": {
    "company_license": "base64_encoded_file",
    "tax_id": "base64_encoded_file",
    "financial_statement": "base64_encoded_file",
    "company_profile": "base64_encoded_file",
    "insurance_certificate": "base64_encoded_file"
  },
  "additional_info": {
    "employee_count": 50,
    "annual_revenue": 5000000000,
    "previous_experience": "10 years in travel industry"
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "application": {
      "id": "uuid",
      "application_number": "APP-2024-001234",
      "certification_type": "ppi u",
      "company_name": "PT Travel Umrah Berkah",
      "status": "submitted",
      "submitted_at": "2024-01-01T00:00:00Z",
      "next_steps": [
        "Document verification (2-3 business days)",
        "Initial screening (5-7 business days)",
        "Audit scheduling (if required)"
      ]
    }
  },
  "message": "Application submitted successfully. You will receive updates via email."
}
```

### GET /certification/applications
Get user's certification applications.

**Headers:**
```http
Authorization: Bearer {token}
```

**Query Parameters:**
```
status: string (submitted|screening|audit_scheduled|audit_in_progress|review|payment_pending|certified|rejected|expired)
certification_type: string (ppi u|pihk|kbihu|guide|vendor)
page: integer (default: 1)
per_page: integer (default: 20)
```

**Response:**
```json
{
  "success": true,
  "data": {
    "applications": [
      {
        "id": "uuid",
        "application_number": "APP-2024-001234",
        "certification_type": "ppi u",
        "company_name": "PT Travel Umrah Berkah",
        "status": "certified",
        "submitted_at": "2024-01-01T00:00:00Z",
        "certified_at": "2024-02-15T00:00:00Z",
        "certificate": {
          "id": "uuid",
          "certificate_number": "ARF-CER-202402-0001",
          "issue_date": "2024-02-15",
          "expiry_date": "2027-02-14",
          "status": "active"
        }
      }
    ],
    "pagination": {
      "current_page": 1,
      "last_page": 1,
      "per_page": 20,
      "total": 1
    }
  }
}
```

### GET /certification/applications/{id}
Get detailed application information.

**Headers:**
```http
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "application": {
      "id": "uuid",
      "application_number": "APP-2024-001234",
      "certification_type": "ppi u",
      "company_name": "PT Travel Umrah Berkah",
      "company_address": "Jl. Sudirman No. 123, Jakarta",
      "contact_person": "Ahmad Rizki",
      "email": "ahmad@travelumrah.com",
      "phone": "+62812345678",
      "website": "https://travelumrah.com",
      "established_year": 2010,
      "status": "certified",
      "submitted_at": "2024-01-01T00:00:00Z",
      "screening_completed_at": "2024-01-05T00:00:00Z",
      "audit_date": "2024-01-20T00:00:00Z",
      "audit_completed_at": "2024-01-20T00:00:00Z",
      "review_completed_at": "2024-02-10T00:00:00Z",
      "payment_completed_at": "2024-02-12T00:00:00Z",
      "certified_at": "2024-02-15T00:00:00Z",
      "documents": {
        "company_license": {
          "filename": "company_license.pdf",
          "uploaded_at": "2024-01-01T00:00:00Z",
          "status": "verified"
        },
        "tax_id": {
          "filename": "tax_id.pdf",
          "uploaded_at": "2024-01-01T00:00:00Z",
          "status": "verified"
        }
      },
      "audit_results": {
        "overall_score": 85,
        "findings": [
          {
            "category": "compliance",
            "severity": "low",
            "description": "Minor documentation gaps",
            "recommendation": "Update SOP documentation"
          }
        ],
        "recommendations": [
          "Implement digital record keeping",
          "Enhance customer service training"
        ]
      },
      "certificate": {
        "id": "uuid",
        "certificate_number": "ARF-CER-202402-0001",
        "issue_date": "2024-02-15",
        "expiry_date": "2027-02-14",
        "status": "active",
        "qr_code": "https://arofahajj.com/verify/ARF-CER-202402-0001",
        "pdf_url": "https://cdn.arofahajj.com/certificates/ARF-CER-202402-0001.pdf"
      },
      "timeline": [
        {
          "status": "submitted",
          "title": "Application Submitted",
          "description": "Your application has been received",
          "timestamp": "2024-01-01T00:00:00Z"
        },
        {
          "status": "screening",
          "title": "Document Screening",
          "description": "Documents are being reviewed",
          "timestamp": "2024-01-02T00:00:00Z"
        }
      ]
    }
  }
}
```

### GET /certification/verify/{certificate_number}
Public certificate verification.

**Response:**
```json
{
  "success": true,
  "data": {
    "certificate": {
      "certificate_number": "ARF-CER-202402-0001",
      "company_name": "PT Travel Umrah Berkah",
      "certification_type": "ppi u",
      "issue_date": "2024-02-15",
      "expiry_date": "2027-02-14",
      "status": "active",
      "verification_url": "https://arofahajj.com/verify/ARF-CER-202402-0001"
    },
    "company": {
      "name": "PT Travel Umrah Berkah",
      "address": "Jl. Sudirman No. 123, Jakarta",
      "phone": "+62812345678",
      "email": "info@travelumrah.com",
      "website": "https://travelumrah.com"
    }
  },
  "message": "Certificate is valid and active"
}
```

---

## 👥 Membership API

### POST /membership/register
Register new MUHDIN member.

**Headers:**
```http
Authorization: Bearer {token}
```

**Request:**
```json
{
  "organization_name": "PT Travel Umrah Berkah",
  "organization_type": "ppi u",
  "membership_tier": "premium",
  "address": "Jl. Sudirman No. 123, Jakarta",
  "phone": "+62812345678",
  "email": "info@travelumrah.com",
  "website": "https://travelumrah.com",
  "contact_person": {
    "name": "Ahmad Rizki",
    "position": "Director",
    "phone": "+62812345678",
    "email": "ahmad@travelumrah.com"
  },
  "documents": {
    "company_registration": "base64_encoded_file",
    "tax_certificate": "base64_encoded_file",
    "business_license": "base64_encoded_file"
  },
  "additional_info": {
    "employee_count": 50,
    "established_year": 2010,
    "services_offered": ["umrah", "haji_plus", "tour_packages"]
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "member": {
      "id": "uuid",
      "membership_number": "MUH-2024-001234",
      "organization_name": "PT Travel Umrah Berkah",
      "organization_type": "ppi u",
      "membership_tier": "premium",
      "status": "pending_verification",
      "join_date": "2024-01-01",
      "expiry_date": "2025-01-01",
      "annual_fee": 2500000,
      "benefits": [
        "Featured listing in marketplace",
        "Priority customer support",
        "Advanced analytics dashboard",
        "10% discount on certification fees"
      ]
    }
  },
  "message": "Membership application submitted. Please complete payment to activate membership."
}
```

### GET /membership/profile
Get membership profile.

**Headers:**
```http
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "member": {
      "id": "uuid",
      "membership_number": "MUH-2024-001234",
      "organization_name": "PT Travel Umrah Berkah",
      "organization_type": "ppi u",
      "membership_tier": "premium",
      "status": "active",
      "join_date": "2024-01-01",
      "expiry_date": "2025-01-01",
      "address": "Jl. Sudirman No. 123, Jakarta",
      "phone": "+62812345678",
      "email": "info@travelumrah.com",
      "website": "https://travelumrah.com",
      "contact_person": {
        "name": "Ahmad Rizki",
        "position": "Director",
        "phone": "+62812345678",
        "email": "ahmad@travelumrah.com"
      },
      "benefits": [
        "Featured listing in marketplace",
        "Priority customer support",
        "Advanced analytics dashboard",
        "10% discount on certification fees"
      ],
      "statistics": {
        "total_bookings": 150,
        "total_revenue": 3750000000,
        "customer_satisfaction": 4.8,
        "active_packages": 15
      },
      "subscription": {
        "annual_fee": 2500000,
        "next_payment_date": "2025-01-01",
        "payment_method": "bank_transfer",
        "auto_renew": true
      }
    }
  }
}
```

### GET /membership/benefits
Get available benefits based on membership tier.

**Headers:**
```http
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "benefits": [
      {
        "category": "marketplace",
        "benefits": [
          {
            "name": "Featured Listing",
            "description": "Your packages appear at the top of search results",
            "value": "Increased visibility and bookings"
          },
          {
            "name": "Verified Badge",
            "description": "Special badge indicating MUHDIN membership",
            "value": "Enhanced trust and credibility"
          }
        ]
      },
      {
        "category": "certification",
        "benefits": [
          {
            "name": "Discounted Certification Fees",
            "description": "15% discount on all certification services",
            "value": "Cost savings on compliance"
          }
        ]
      },
      {
        "category": "support",
        "benefits": [
          {
            "name": "Priority Support",
            "description": "24/7 dedicated support team",
            "value": "Faster issue resolution"
          }
        ]
      }
    ]
  }
}
```

---

## 💳 Payment API

### POST /payments/create
Create payment for booking or service.

**Headers:**
```http
Authorization: Bearer {token}
```

**Request:**
```json
{
  "payment_type": "booking",
  "reference_id": "uuid",
  "amount": 25000000,
  "currency": "IDR",
  "payment_method": "midtrans",
  "installment": false,
  "customer_details": {
    "name": "Ahmad Rizki",
    "email": "ahmad@example.com",
    "phone": "+62812345678"
  },
  "items": [
    {
      "name": "Umrah Plus Turki 12 Hari",
      "price": 25000000,
      "quantity": 1
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "payment": {
      "id": "uuid",
      "payment_number": "PAY-2024-001234",
      "payment_type": "booking",
      "reference_id": "uuid",
      "amount": 25000000,
      "currency": "IDR",
      "payment_method": "midtrans",
      "status": "pending",
      "payment_url": "https://midtrans.com/payment/PAY-2024-001234",
      "va_number": "8806081234567890",
      "bill_key": "12345678",
      "biller_code": "88060",
      "expires_at": "2024-01-02T00:00:00Z",
      "instructions": {
        "va": {
          "bank": "BCA",
          "va_number": "8806081234567890",
          "instructions": [
            "Open your BCA mobile app or ATM",
            "Select Transfer > Transfer to BCA Virtual Account",
            "Enter VA number: 8806081234567890",
            "Enter amount: 25,000,000",
            "Confirm payment"
          ]
        }
      }
    }
  },
  "message": "Payment created successfully. Please complete payment before expiry."
}
```

### GET /payments/{id}
Get payment details.

**Headers:**
```http
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "payment": {
      "id": "uuid",
      "payment_number": "PAY-2024-001234",
      "payment_type": "booking",
      "reference_id": "uuid",
      "amount": 25000000,
      "currency": "IDR",
      "payment_method": "midtrans",
      "status": "paid",
      "paid_at": "2024-01-01T01:00:00Z",
      "gateway_transaction_id": "MID-123456789",
      "fee": 625000,
      "net_amount": 24375000,
      "customer_details": {
        "name": "Ahmad Rizki",
        "email": "ahmad@example.com",
        "phone": "+62812345678"
      },
      "items": [
        {
          "name": "Umrah Plus Turki 12 Hari",
          "price": 25000000,
          "quantity": 1
        }
      ],
      "receipt_url": "https://cdn.arofahajj.com/receipts/PAY-2024-001234.pdf"
    }
  }
}
```

### POST /payments/{id}/refund
Request payment refund.

**Headers:**
```http
Authorization: Bearer {token}
```

**Request:**
```json
{
  "reason": "Service cancellation",
  "amount": 25000000,
  "refund_method": "bank_transfer",
  "bank_details": {
    "bank_name": "BCA",
    "account_number": "1234567890",
    "account_name": "Ahmad Rizki"
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "refund": {
      "id": "uuid",
      "payment_id": "uuid",
      "amount": 25000000,
      "reason": "Service cancellation",
      "status": "processing",
      "refund_method": "bank_transfer",
      "estimated_processing_time": "7-14 business days",
      "created_at": "2024-01-01T00:00:00Z"
    }
  },
  "message": "Refund request submitted. Processing will take 7-14 business days."
}
```

---

## Error Handling

### Standard Error Response Format
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The given data was invalid.",
    "details": {
      "email": ["The email field is required."],
      "password": ["The password must be at least 8 characters."]
    }
  },
  "timestamp": "2024-01-01T00:00:00Z"
}
```

### Common Error Codes

| Error Code | HTTP Status | Description |
|------------|-------------|-------------|
| VALIDATION_ERROR | 422 | Request validation failed |
| UNAUTHORIZED | 401 | Authentication required |
| FORBIDDEN | 403 | Access denied |
| NOT_FOUND | 404 | Resource not found |
| CONFLICT | 409 | Resource conflict |
| RATE_LIMIT_EXCEEDED | 429 | Too many requests |
| INTERNAL_ERROR | 500 | Internal server error |
| SERVICE_UNAVAILABLE | 503 | Service temporarily unavailable |

### Rate Limiting
- **Standard endpoints**: 60 requests per minute
- **Authentication endpoints**: 10 requests per minute
- **Payment endpoints**: 5 requests per minute

---

## 📝 SDK Examples

### JavaScript/TypeScript SDK
```typescript
import { ArofahajjAPI } from '@arofahajj/sdk';

const api = new ArofahajjAPI({
  baseURL: 'https://api.arofahajj.com/v1',
  apiKey: 'your-api-key',
});

// Login
const loginResponse = await api.auth.login({
  email: 'user@example.com',
  password: 'password123',
});

// Get packages
const packages = await api.marketplace.getPackages({
  category: 'umrah',
  sort: 'price_asc',
});

// Create booking
const booking = await api.bookings.create({
  package_id: 'uuid',
  departure_date: '2024-12-01',
  passengers: [/* ... */],
});
```

### PHP SDK
```php
use Arofahajj\API\Client;

$client = new Client([
    'base_url' => 'https://api.arofahajj.com/v1',
    'api_key' => 'your-api-key',
]);

// Login
$response = $client->auth()->login([
    'email' => 'user@example.com',
    'password' => 'password123',
]);

// Get packages
$packages = $client->marketplace()->getPackages([
    'category' => 'umrah',
    'sort' => 'price_asc',
]);

// Create booking
$booking = $client->bookings()->create([
    'package_id' => 'uuid',
    'departure_date' => '2024-12-01',
    'passengers' => [/* ... */],
]);
```

---

## 🧪 Testing

### Test Environment
- **Base URL**: https://api-staging.arofahajj.com/v1
- **Test Credentials**: Available upon request
- **Test Payment Gateway**: Sandbox mode

### Sample Test Cases
```bash
# Test authentication
curl -X POST https://api-staging.arofahajj.com/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Test package listing
curl -X GET "https://api-staging.arofahajj.com/v1/marketplace/packages?category=umrah" \
  -H "Authorization: Bearer {token}"

# Test booking creation
curl -X POST https://api-staging.arofahajj.com/v1/bookings \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"package_id":"uuid","departure_date":"2024-12-01","passengers":[{...}]}'
```

---

## 📞 Support

### API Support
- **Email**: api-support@arofahajj.com
- **Documentation**: https://docs.arofahajj.com
- **Status Page**: https://status.arofahajj.com
- **GitHub Issues**: https://github.com/arofahajj/api/issues

### Rate Limiting & Quotas
- **Standard Plan**: 1,000 requests/hour
- **Premium Plan**: 10,000 requests/hour
- **Enterprise Plan**: Unlimited requests

### Changelog
- **v1.0.0**: Initial release
- **v1.1.0**: Added certification API
- **v1.2.0**: Added membership API
- **v1.3.0**: Enhanced payment options

---

*Last Updated: October 2024*
*API Version: 1.0*
*Documentation Team: Arofahajj API Team*