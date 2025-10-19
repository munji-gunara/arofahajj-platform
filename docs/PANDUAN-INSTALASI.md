# 📦 Panduan Instalasi & Deployment Arofahajj

> Panduan lengkap untuk instalasi development, staging, dan production environment

## 📋 Daftar Isi

- [🎯 Overview](#-overview)
- [📋 Prasyarat Sistem](#-prasyarat-sistem)
- [🚀 Instalasi Development](#-instalasi-development)
- [⚙️ Konfigurasi Environment](#️-konfigurasi-environment)
- [🐳 Docker Setup](#-docker-setup)
- [🚀 Deployment Production](#-deployment-production)
- [🔧 Troubleshooting](#-troubleshooting)
- [📚 Referensi](#-referensi)

---

## 🎯 Overview

Panduan ini akan membantu Anda menginstal dan menjalankan platform Arofahajj di berbagai environment:

- **Development** - Untuk pengembangan lokal
- **Staging** - Untuk testing sebelum production
- **Production** - Untuk live environment

### 🏗️ Arsitektur Deployment

```
┌─────────────────────────────────────────────────────────────┐
│                    Load Balancer                            │
│                    (Nginx/HAProxy)                          │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                Application Servers                         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │   Server 1  │  │   Server 2  │  │   Server N  │        │
│  │ (Laravel+   │  │ (Laravel+   │  │ (Laravel+   │        │
│  │  Next.js)   │  │  Next.js)   │  │  Next.js)   │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Database Layer                           │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │   MySQL     │  │    Redis    │  │Elasticsearch│        │
│  │ (Primary)   │  │   (Cache)   │  │   (Search)  │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
└─────────────────────────────────────────────────────────────┘
```

---

## 📋 Prasyarat Sistem

### 💻 Minimum Requirements

#### Development Environment
- **OS**: Linux (Ubuntu 20.04+), macOS (10.15+), Windows 10+
- **CPU**: 2 cores, 4GB RAM
- **Storage**: 20GB free space
- **Network**: Internet connection untuk dependencies

#### Production Environment
- **OS**: Linux (Ubuntu 20.04 LTS recommended)
- **CPU**: 4 cores minimum, 8+ recommended
- **RAM**: 8GB minimum, 16GB+ recommended
- **Storage**: 100GB SSD minimum
- **Network**: High-speed internet connection

### 🔧 Software Requirements

#### Backend Requirements
```bash
# PHP
PHP 8.2+ dengan ekstensi:
- php-fpm
- php-mysql
- php-redis
- php-zip
- php-gd
- php-curl
- php-xml
- php-mbstring
- php-bcmath

# Database
MySQL 8.0+ atau MariaDB 10.3+
Redis 6.0+

# Package Manager
Composer 2.0+
Node.js 18+
npm 8+ atau yarn 1.22+
```

#### Frontend Requirements
```bash
# Node.js
Node.js 18+ LTS
npm 8+ atau yarn 1.22+

# Build Tools
Git 2.30+
Docker 20.10+ (optional)
Docker Compose 2.0+ (optional)
```

---

## 🚀 Instalasi Development

### 📥 Step 1: Clone Repository

```bash
# Clone repository
git clone https://github.com/arofahajj/portal.git
cd arofahajj-ecosystem

# Atau menggunakan SSH
git clone git@github.com:arofahajj/portal.git
cd arofahajj-ecosystem
```

### 🗂️ Step 2: Struktur Folder

```bash
# Buat struktur folder jika belum ada
mkdir -p backend frontend shared docs scripts docker
```

### 🔧 Step 3: Setup Backend

```bash
# Masuk ke folder backend
cd backend

# Install dependencies
composer install --optimize-autoloader

# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Setup database
php artisan db:create  # Create database
php artisan migrate    # Run migrations
php artisan db:seed    # Seed initial data

# Link storage
php artisan storage:link

# Clear cache
php artisan config:clear
php artisan cache:clear
php artisan view:clear
```

### ⚛️ Step 4: Setup Frontend

```bash
# Masuk ke folder frontend
cd ../frontend

# Install dependencies
npm install
# atau
yarn install

# Copy environment file
cp .env.example .env.local

# Build untuk development
npm run dev
# atau
yarn dev
```

### 🗄️ Step 5: Setup Database

```bash
# Buat database MySQL
mysql -u root -p
CREATE DATABASE arofahajj CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'arofahajj'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON arofahajj.* TO 'arofahajj'@'localhost';
FLUSH PRIVILEGES;
EXIT;

# Setup Redis
sudo systemctl start redis-server
sudo systemctl enable redis-server
```

### 🚀 Step 6: Jalankan Aplikasi

```bash
# Terminal 1 - Backend
cd backend
php artisan serve --host=0.0.0.0 --port=8000

# Terminal 2 - Frontend
cd frontend
npm run dev

# Terminal 3 - Queue Worker (optional)
cd backend
php artisan queue:work
```

### 🌐 Step 7: Akses Aplikasi

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **Admin Panel**: http://localhost:3000/admin

---

## ⚙️ Konfigurasi Environment

### 📝 Backend Environment (.env)

```env
# Application
APP_NAME="Arofahajj"
APP_ENV=local
APP_KEY=base64:your_app_key_here
APP_DEBUG=true
APP_URL=http://localhost:8000

# Database
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=arofahajj
DB_USERNAME=arofahajj
DB_PASSWORD=your_password

# Cache
CACHE_DRIVER=redis
CACHE_PREFIX=arofahajj_cache

# Queue
QUEUE_CONNECTION=redis

# Session
SESSION_DRIVER=redis
SESSION_LIFETIME=120

# Redis
REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379

# Mail
MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your_email@gmail.com
MAIL_PASSWORD=your_app_password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=noreply@arofahajj.com
MAIL_FROM_NAME="${APP_NAME}"

# Payment Gateways
MIDTRANS_ENVIRONMENT=sandbox
MIDTRANS_MERCHANT_ID=your_merchant_id
MIDTRANS_CLIENT_KEY=your_client_key
MIDTRANS_SERVER_KEY=your_server_key

# File Storage
FILESYSTEM_DISK=local
AWS_ACCESS_KEY_ID=your_aws_key
AWS_SECRET_ACCESS_KEY=your_aws_secret
AWS_DEFAULT_REGION=ap-southeast-1
AWS_BUCKET=arofahajj-storage

# Analytics & Monitoring
GOOGLE_ANALYTICS_ID=GA_MEASUREMENT_ID
SENTRY_LARAVEL_DSN=your_sentry_dsn

# Security
JWT_SECRET=your_jwt_secret
JWT_TTL=60
JWT_REFRESH_TTL=20160

# Logging
LOG_CHANNEL=stack
LOG_DEPRECATIONS_CHANNEL=null
LOG_LEVEL=debug
```

### 📝 Frontend Environment (.env.local)

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Authentication
NEXT_PUBLIC_JWT_SECRET=your_jwt_secret

# Payment
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=your_client_key

# Analytics
NEXT_PUBLIC_GA_ID=GA_MEASUREMENT_ID
NEXT_PUBLIC_SENTRY_DSN=your_sentry_dsn

# Feature Flags
NEXT_PUBLIC_ENABLE_ANALYTICS=true
NEXT_PUBLIC_ENABLE_CHAT_SUPPORT=false

# Development
NEXT_PUBLIC_DEV_MODE=true
```

---

## 🐳 Docker Setup

### 📋 Docker Compose Development

```yaml
# docker-compose.dev.yml
version: '3.8'

services:
  # Backend Service
  app:
    build:
      context: ./backend
      dockerfile: Dockerfile.dev
    ports:
      - "8000:8000"
    volumes:
      - ./backend:/var/www/html
      - /var/www/html/vendor
      - /var/www/html/node_modules
    environment:
      - APP_ENV=local
      - DB_HOST=mysql
      - REDIS_HOST=redis
    depends_on:
      - mysql
      - redis
    networks:
      - arofahajj-network

  # Frontend Service
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile.dev
    ports:
      - "3000:3000"
    volumes:
      - ./frontend:/app
      - /app/node_modules
      - /app/.next
    environment:
      - NEXT_PUBLIC_API_URL=http://localhost:8000/api
    depends_on:
      - app
    networks:
      - arofahajj-network

  # MySQL Database
  mysql:
    image: mysql:8.0
    ports:
      - "3306:3306"
    environment:
      MYSQL_ROOT_PASSWORD: root_password
      MYSQL_DATABASE: arofahajj
      MYSQL_USER: arofahajj
      MYSQL_PASSWORD: password
    volumes:
      - mysql_data:/var/lib/mysql
      - ./docker/mysql/init.sql:/docker-entrypoint-initdb.d/init.sql
    networks:
      - arofahajj-network

  # Redis Cache
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    networks:
      - arofahajj-network

  # Elasticsearch (optional)
  elasticsearch:
    image: docker.elastic.co/elasticsearch/elasticsearch:8.5.0
    ports:
      - "9200:9200"
    environment:
      - discovery.type=single-node
      - "ES_JAVA_OPTS=-Xms512m -Xmx512m"
      - xpack.security.enabled=false
    volumes:
      - elasticsearch_data:/usr/share/elasticsearch/data
    networks:
      - arofahajj-network

  # Nginx Reverse Proxy
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./docker/nginx/nginx.dev.conf:/etc/nginx/nginx.conf
    depends_on:
      - app
      - frontend
    networks:
      - arofahajj-network

volumes:
  mysql_data:
  redis_data:
  elasticsearch_data:

networks:
  arofahajj-network:
    driver: bridge
```

### 🔧 Dockerfile Development

#### Backend Dockerfile
```dockerfile
# backend/Dockerfile.dev
FROM php:8.2-fpm-alpine

# Install system dependencies
RUN apk add --no-cache \
    git \
    curl \
    libpng-dev \
    oniguruma-dev \
    libxml2-dev \
    zip \
    unzip \
    mysql-client \
    redis

# Install PHP extensions
RUN docker-php-ext-install pdo_mysql mbstring exif pcntl bcmath gd

# Install Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Set working directory
WORKDIR /var/www/html

# Copy application files
COPY . .

# Install dependencies
RUN composer install --no-interaction --no-plugins --no-scripts --prefer-dist

# Set permissions
RUN chown -R www-data:www-data /var/www/html
RUN chmod -R 755 /var/www/html/storage

# Expose port
EXPOSE 9000

# Start PHP-FPM
CMD ["php-fpm"]
```

#### Frontend Dockerfile
```dockerfile
# frontend/Dockerfile.dev
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Expose port
EXPOSE 3000

# Start development server
CMD ["npm", "run", "dev"]
```

### 🚀 Menjalankan Docker Development

```bash
# Build dan jalankan semua container
docker-compose -f docker-compose.dev.yml up -d

# Install dependencies (first time only)
docker-compose -f docker-compose.dev.yml exec app composer install
docker-compose -f docker-compose.dev.yml exec frontend npm install

# Setup database
docker-compose -f docker-compose.dev.yml exec app php artisan migrate
docker-compose -f docker-compose.dev.yml exec app php artisan db:seed

# Link storage
docker-compose -f docker-compose.dev.yml exec app php artisan storage:link

# View logs
docker-compose -f docker-compose.dev.yml logs -f

# Stop containers
docker-compose -f docker-compose.dev.yml down
```

---

## 🚀 Deployment Production

### 🎯 Production Architecture

```
Internet
    │
    ▼
┌─────────────────────────────────────────────────────────────┐
│                    CDN (Cloudflare)                        │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                Load Balancer (Nginx)                       │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                Application Servers                         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │   App 1     │  │   App 2     │  │   App N     │        │
│  │ (Docker)    │  │ (Docker)    │  │ (Docker)    │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Database Cluster                         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │MySQL Primary│  │MySQL Replica│  │   Redis     │        │
│  │   (Master)  │  │   (Slave)   │  │   Cluster   │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
└─────────────────────────────────────────────────────────────┘
```

### 📦 Production Docker Compose

```yaml
# docker-compose.prod.yml
version: '3.8'

services:
  # Application Service
  app:
    image: arofahajj/app:latest
    restart: unless-stopped
    expose:
      - "9000"
    environment:
      - APP_ENV=production
      - APP_DEBUG=false
      - DB_HOST=mysql
      - REDIS_HOST=redis
    volumes:
      - ./storage:/var/www/html/storage
      - ./logs:/var/www/html/storage/logs
    depends_on:
      - mysql
      - redis
    networks:
      - arofahajj-network
    deploy:
      replicas: 2
      resources:
        limits:
          cpus: '1.0'
          memory: 1G
        reservations:
          cpus: '0.5'
          memory: 512M

  # Nginx Web Server
  nginx:
    image: nginx:alpine
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./docker/nginx/nginx.prod.conf:/etc/nginx/nginx.conf:ro
      - ./ssl:/etc/ssl/certs:ro
      - ./storage/app/public:/var/www/html/public:ro
    depends_on:
      - app
    networks:
      - arofahajj-network

  # MySQL Database
  mysql:
    image: mysql:8.0
    restart: unless-stopped
    environment:
      MYSQL_ROOT_PASSWORD: ${DB_ROOT_PASSWORD}
      MYSQL_DATABASE: ${DB_DATABASE}
      MYSQL_USER: ${DB_USERNAME}
      MYSQL_PASSWORD: ${DB_PASSWORD}
    volumes:
      - mysql_data:/var/lib/mysql
      - ./docker/mysql/my.cnf:/etc/mysql/conf.d/my.cnf:ro
    networks:
      - arofahajj-network
    deploy:
      resources:
        limits:
          cpus: '2.0'
          memory: 2G

  # Redis Cache
  redis:
    image: redis:7-alpine
    restart: unless-stopped
    command: redis-server --appendonly yes --requirepass ${REDIS_PASSWORD}
    volumes:
      - redis_data:/data
    networks:
      - arofahajj-network

  # Queue Worker
  worker:
    image: arofahajj/app:latest
    restart: unless-stopped
    command: php artisan queue:work --sleep=3 --tries=3 --max-time=3600
    environment:
      - APP_ENV=production
      - DB_HOST=mysql
      - REDIS_HOST=redis
    volumes:
      - ./storage:/var/www/html/storage
      - ./logs:/var/www/html/storage/logs
    depends_on:
      - mysql
      - redis
    networks:
      - arofahajj-network
    deploy:
      replicas: 2

  # Scheduler
  scheduler:
    image: arofahajj/app:latest
    restart: unless-stopped
    command: php artisan schedule:work
    environment:
      - APP_ENV=production
      - DB_HOST=mysql
      - REDIS_HOST=redis
    volumes:
      - ./storage:/var/www/html/storage
      - ./logs:/var/www/html/storage/logs
    depends_on:
      - mysql
      - redis
    networks:
      - arofahajj-network

volumes:
  mysql_data:
    driver: local
  redis_data:
    driver: local

networks:
  arofahajj-network:
    driver: bridge
```

### 🔧 Production Nginx Configuration

```nginx
# docker/nginx/nginx.prod.conf
events {
    worker_connections 1024;
}

http {
    include       /etc/nginx/mime.types;
    default_type  application/octet-stream;

    # Logging
    log_format main '$remote_addr - $remote_user [$time_local] "$request" '
                    '$status $body_bytes_sent "$http_referer" '
                    '"$http_user_agent" "$http_x_forwarded_for"';

    access_log /var/log/nginx/access.log main;
    error_log /var/log/nginx/error.log warn;

    # Performance
    sendfile on;
    tcp_nopush on;
    tcp_nodelay on;
    keepalive_timeout 65;
    types_hash_max_size 2048;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript 
               application/javascript application/xml+rss 
               application/json application/xml;

    # Rate limiting
    limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
    limit_req_zone $binary_remote_addr zone=login:10m rate=1r/s;

    # Upstream backend
    upstream app {
        least_conn;
        server app:9000 max_fails=3 fail_timeout=30s;
        keepalive 32;
    }

    # HTTP to HTTPS redirect
    server {
        listen 80;
        server_name arofahajj.com www.arofahajj.com 
                   sertifikasi.arofahajj.com muhdin.id;
        return 301 https://$server_name$request_uri;
    }

    # HTTPS main server
    server {
        listen 443 ssl http2;
        server_name arofahajj.com www.arofahajj.com;

        # SSL configuration
        ssl_certificate /etc/ssl/certs/arofahajj.com.crt;
        ssl_certificate_key /etc/ssl/certs/arofahajj.com.key;
        ssl_protocols TLSv1.2 TLSv1.3;
        ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512;
        ssl_prefer_server_ciphers off;
        ssl_session_cache shared:SSL:10m;
        ssl_session_timeout 10m;

        # Security headers
        add_header X-Frame-Options DENY;
        add_header X-Content-Type-Options nosniff;
        add_header X-XSS-Protection "1; mode=block";
        add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

        # Frontend static files
        location / {
            root /var/www/html/public;
            try_files $uri $uri/ /index.html;
            
            # Cache static files
            location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
                expires 1y;
                add_header Cache-Control "public, immutable";
            }
        }

        # API routes
        location /api/ {
            limit_req zone=api burst=20 nodelay;
            
            try_files $uri $uri/ /index.php?$query_string;
            fastcgi_pass app;
            fastcgi_index index.php;
            fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
            include fastcgi_params;
            
            # FastCGI cache
            fastcgi_cache_path /var/cache/nginx levels=1:2 keys_zone=api_cache:10m inactive=60m;
            fastcgi_cache api_cache;
            fastcgi_cache_valid 200 5m;
            fastcgi_cache_bypass $cookie_arofahajj_session;
            fastcgi_no_cache $cookie_arofahajj_session;
        }

        # Login rate limiting
        location /api/auth/login {
            limit_req zone=login burst=5 nodelay;
            
            try_files $uri $uri/ /index.php?$query_string;
            fastcgi_pass app;
            fastcgi_index index.php;
            fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
            include fastcgi_params;
        }

        # PHP files
        location ~ \.php$ {
            try_files $uri =404;
            fastcgi_pass app;
            fastcgi_index index.php;
            fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
            include fastcgi_params;
        }

        # Deny access to sensitive files
        location ~ /\. {
            deny all;
        }

        location ~ \.(env|log|conf)$ {
            deny all;
        }
    }

    # Subdomain for certification
    server {
        listen 443 ssl http2;
        server_name sertifikasi.arofahajj.com;

        # SSL configuration (same as above)
        ssl_certificate /etc/ssl/certs/arofahajj.com.crt;
        ssl_certificate_key /etc/ssl/certs/arofahajj.com.key;
        ssl_protocols TLSv1.2 TLSv1.3;

        # Redirect to certification app
        location / {
            proxy_pass http://frontend:3000;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }
    }

    # Subdomain for MUHDIN
    server {
        listen 443 ssl http2;
        server_name muhdin.id;

        # SSL configuration (same as above)
        ssl_certificate /etc/ssl/certs/arofahajj.com.crt;
        ssl_certificate_key /etc/ssl/certs/arofahajj.com.key;
        ssl_protocols TLSv1.2 TLSv1.3;

        # Redirect to MUHDIN app
        location / {
            proxy_pass http://frontend:3000;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }
    }
}
```

### 🚀 Deployment Script

```bash
#!/bin/bash
# scripts/deploy.sh

set -e

# Configuration
REPO_URL="https://github.com/arofahajj/portal.git"
DEPLOY_DIR="/var/www/arofahajj"
BACKUP_DIR="/var/backups/arofahajj"
DOCKER_REGISTRY="your-registry.com"
IMAGE_TAG="latest"

echo "🚀 Starting deployment process..."

# Create backup
echo "📦 Creating backup..."
sudo mkdir -p $BACKUP_DIR
sudo tar -czf "$BACKUP_DIR/backup-$(date +%Y%m%d-%H%M%S).tar.gz" -C $DEPLOY_DIR .

# Pull latest code
echo "📥 Pulling latest code..."
cd $DEPLOY_DIR
git pull origin main

# Build and push Docker image
echo "🔨 Building Docker image..."
docker build -t $DOCKER_REGISTRY/arofahajj/app:$IMAGE_TAG .
docker push $DOCKER_REGISTRY/arofahajj/app:$IMAGE_TAG

# Deploy to production
echo "🚢 Deploying to production..."
docker-compose -f docker-compose.prod.yml pull
docker-compose -f docker-compose.prod.yml up -d

# Run database migrations
echo "🗄️ Running database migrations..."
docker-compose -f docker-compose.prod.yml exec -T app php artisan migrate --force

# Clear cache
echo "🧹 Clearing cache..."
docker-compose -f docker-compose.prod.yml exec -T app php artisan cache:clear
docker-compose -f docker-compose.prod.yml exec -T app php artisan config:clear
docker-compose -f docker-compose.prod.yml exec -T app php artisan view:clear

# Health check
echo "🏥 Running health check..."
sleep 30
if curl -f http://localhost/api/health; then
    echo "✅ Deployment successful!"
else
    echo "❌ Deployment failed! Rolling back..."
    # Implement rollback logic here
    exit 1
fi

echo "🎉 Deployment completed successfully!"
```

### 🔄 CI/CD Pipeline (GitHub Actions)

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

env:
  REGISTRY: ghcr.io
  IMAGE_NAME: ${{ github.repository }}

jobs:
  test:
    runs-on: ubuntu-latest
    
    services:
      mysql:
        image: mysql:8.0
        env:
          MYSQL_ROOT_PASSWORD: password
          MYSQL_DATABASE: arofahajj_test
        ports:
          - 3306:3306
        options: --health-cmd="mysqladmin ping" --health-interval=10s --health-timeout=5s --health-retries=3
      
      redis:
        image: redis:7
        ports:
          - 6379:6379
        options: --health-cmd="redis-cli ping" --health-interval=10s --health-timeout=5s --health-retries=3

    steps:
      - name: Checkout code
        uses: actions/checkout@v3

      - name: Setup PHP
        uses: shivammathur/setup-php@v2
        with:
          php-version: '8.2'
          extensions: mbstring, xml, mysql, bcmath, gd, redis
          coverage: xdebug

      - name: Copy environment file
        run: cp .env.example .env

      - name: Install dependencies
        run: composer install --no-progress --no-suggest --prefer-dist

      - name: Generate application key
        run: php artisan key:generate

      - name: Run database migrations
        run: php artisan migrate --force

      - name: Run tests
        run: vendor/bin/phpunit --coverage-clover=coverage.xml

      - name: Upload coverage to Codecov
        uses: codecov/codecov-action@v3
        with:
          file: ./coverage.xml

  build-and-deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'

    steps:
      - name: Checkout code
        uses: actions/checkout@v3

      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v2

      - name: Log in to Container Registry
        uses: docker/login-action@v2
        with:
          registry: ${{ env.REGISTRY }}
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}

      - name: Extract metadata
        id: meta
        uses: docker/metadata-action@v4
        with:
          images: ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}

      - name: Build and push Docker image
        uses: docker/build-push-action@v4
        with:
          context: .
          push: true
          tags: ${{ steps.meta.outputs.tags }}
          labels: ${{ steps.meta.outputs.labels }}
          cache-from: type=gha
          cache-to: type=gha,mode=max

      - name: Deploy to production
        uses: appleboy/ssh-action@v0.1.5
        with:
          host: ${{ secrets.PROD_HOST }}
          username: ${{ secrets.PROD_USER }}
          key: ${{ secrets.PROD_SSH_KEY }}
          script: |
            cd /var/www/arofahajj
            docker-compose -f docker-compose.prod.yml pull
            docker-compose -f docker-compose.prod.yml up -d
            docker-compose -f docker-compose.prod.yml exec -T app php artisan migrate --force
            docker-compose -f docker-compose.prod.yml exec -T app php artisan cache:clear

      - name: Health check
        run: |
          sleep 30
          curl -f https://arofahajj.com/api/health
```

---

## 🔧 Troubleshooting

### 🐛 Common Issues

#### 1. Database Connection Error
```bash
# Error: SQLSTATE[HY000] [2002] Connection refused
# Solution:
sudo systemctl status mysql
sudo systemctl start mysql
sudo mysql_secure_installation

# Check MySQL config
sudo nano /etc/mysql/mysql.conf.d/mysqld.cnf
# Ensure bind-address = 0.0.0.0
```

#### 2. Redis Connection Error
```bash
# Error: Connection refused [tcp://127.0.0.1:6379]
# Solution:
sudo systemctl status redis-server
sudo systemctl start redis-server
sudo systemctl enable redis-server

# Test Redis connection
redis-cli ping
```

#### 3. Permission Issues
```bash
# Error: Permission denied
# Solution:
sudo chown -R www-data:www-data /var/www/arofahajj
sudo chmod -R 755 /var/www/arofahajj/storage
sudo chmod -R 755 /var/www/arofahajj/bootstrap/cache
```

#### 4. Composer Memory Limit
```bash
# Error: Allowed memory size exhausted
# Solution:
php -d memory_limit=2G /usr/local/bin/composer install
# atau
COMPOSER_MEMORY_LIMIT=-1 composer install
```

#### 5. Node.js/NPM Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Use yarn instead
yarn install
```

#### 6. Docker Issues
```bash
# Clean up Docker
docker system prune -a
docker volume prune

# Rebuild containers
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

### 📊 Performance Issues

#### 1. Slow Database Queries
```sql
-- Enable slow query log
SET GLOBAL slow_query_log = 'ON';
SET GLOBAL long_query_time = 1;

-- Check running queries
SHOW PROCESSLIST;

-- Analyze query performance
EXPLAIN SELECT * FROM packages WHERE status = 'published';
```

#### 2. High Memory Usage
```bash
# Check memory usage
free -h
docker stats

# Optimize PHP-FPM
sudo nano /etc/php/8.2/fpm/pool.d/www.conf
# Adjust pm.max_children, pm.start_servers, pm.min_spare_servers, pm.max_spare_servers
```

#### 3. Slow Frontend Performance
```bash
# Analyze bundle size
npm run build --analyze

# Enable compression
# Add to nginx config:
gzip on;
gzip_types text/plain text/css application/json application/javascript;
```

### 🔍 Debugging Tools

#### 1. Laravel Debugging
```php
// Enable debug mode
// .env
APP_DEBUG=true

// Log debugging
Log::debug('Debug message', ['data' => $data]);

// Query debugging
DB::enableQueryLog();
// ... run queries
dd(DB::getQueryLog());
```

#### 2. Frontend Debugging
```javascript
// React DevTools
// Install browser extension

// Next.js debugging
// next.config.js
module.exports = {
  compiler: {
    removeConsole: false,
  },
}

// Performance monitoring
console.time('component-render');
// ... component logic
console.timeEnd('component-render');
```

#### 3. Docker Debugging
```bash
# View container logs
docker-compose logs -f app
docker-compose logs -f frontend

# Enter container
docker-compose exec app bash
docker-compose exec frontend sh

# Inspect container
docker inspect arofahajj_app_1
```

---

## 📚 Referensi

### 🔗 Useful Links

- [Laravel Documentation](https://laravel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Docker Documentation](https://docs.docker.com)
- [Nginx Documentation](https://nginx.org/en/docs/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [Redis Documentation](https://redis.io/documentation)

### 📖 Additional Resources

- [Laravel Deployment Guide](https://laravel.com/docs/deployment)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Docker Best Practices](https://docs.docker.com/develop/dev-best-practices/)
- [Nginx Performance Tuning](https://www.nginx.com/blog/tuning-nginx/)

### 🆘 Support

Jika Anda mengalami masalah yang tidak tercantum di sini:

1. **Check Logs**: Periksa log files untuk error messages
2. **Search Issues**: Cari di GitHub Issues atau Stack Overflow
3. **Ask Community**: Join Discord atau forum komunitas
4. **Contact Support**: Hubungi tim development

---

*Panduan ini akan terus diperbarui. Untuk kontribusi atau saran, silakan buat pull request.*