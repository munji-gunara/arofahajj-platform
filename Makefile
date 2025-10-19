# Arofahajj Makefile
# Provides convenient commands for development and deployment

.PHONY: help install dev test build deploy-staging deploy-provision deploy-force clean logs backup

# Default target
help:
	@echo "Arofahajj Development & Deployment Commands"
	@echo "=========================================="
	@echo ""
	@echo "Development:"
	@echo "  install     Install all dependencies"
	@echo "  dev         Start development server"
	@echo "  test        Run all tests"
	@echo "  build       Build assets for production"
	@echo ""
	@echo "Deployment:"
	@echo "  deploy-staging     Deploy to staging environment"
	@echo "  deploy-production  Deploy to production environment"
	@echo "  deploy-force       Force deployment (skip failures)"
	@echo ""
	@echo "Maintenance:"
	@echo "  clean       Clean temporary files and caches"
	@echo "  logs        Show application logs"
	@echo "  backup      Create database backup"
	@echo ""
	@echo "Quality:"
	@echo "  lint        Run code linting"
	@echo "  format      Format code"
	@echo "  security    Run security checks"

# Development commands
install:
	@echo "Installing dependencies..."
	composer install
	npm install
	@echo "Dependencies installed successfully!"

dev:
	@echo "Starting development server..."
	php artisan serve --host=0.0.0.0 --port=8000

test:
	@echo "Running tests..."
	php artisan test
	npm test

test-coverage:
	@echo "Running tests with coverage..."
	php artisan test --coverage

build:
	@echo "Building assets..."
	npm run build
	php artisan config:cache
	php artisan route:cache
	php artisan view:cache

# Deployment commands
deploy-staging:
	@echo "Deploying to staging..."
	./deploy.sh -e staging -b main

deploy-production:
	@echo "Deploying to production..."
	./deploy.sh -e production -b main

deploy-force:
	@echo "Force deploying to staging..."
	./deploy.sh -e staging -b main --force

deploy-staging-skip-tests:
	@echo "Deploying to staging (skipping tests)..."
	./deploy.sh -e staging -b main --skip-tests

# Maintenance commands
clean:
	@echo "Cleaning up..."
	php artisan cache:clear
	php artisan config:clear
	php artisan route:clear
	php artisan view:clear
	composer dump-autoload
	npm cache clean --force
	@echo "Cleanup completed!"

logs:
	@echo "Showing application logs..."
	tail -f storage/logs/laravel.log

backup:
	@echo "Creating database backup..."
	php artisan backup:run --only-db

# Quality commands
lint:
	@echo "Running code linting..."
	composer lint
	npm run lint

format:
	@echo "Formatting code..."
	composer format
	npm run format

security:
	@echo "Running security checks..."
	composer audit
	npm audit

# Database commands
migrate:
	@echo "Running database migrations..."
	php artisan migrate

migrate-fresh:
	@echo "Fresh database migration..."
	php artisan migrate:fresh --seed

seed:
	@echo "Seeding database..."
	php artisan db:seed

# Cache commands
cache-clear:
	@echo "Clearing all caches..."
	php artisan cache:clear
	php artisan config:clear
	php artisan route:clear
	php artisan view:clear

cache-rebuild:
	@echo "Rebuilding caches..."
	php artisan config:cache
	php artisan route:cache
	php artisan view:cache

# Queue commands
queue-work:
	@echo "Starting queue worker..."
	php artisan queue:work

queue-failed:
	@echo "Showing failed jobs..."
	php artisan queue:failed

queue-retry:
	@echo "Retrying failed jobs..."
	php artisan queue:retry all

# Docker commands (if using Docker)
docker-build:
	@echo "Building Docker images..."
	docker-compose build

docker-up:
	@echo "Starting Docker containers..."
	docker-compose up -d

docker-down:
	@echo "Stopping Docker containers..."
	docker-compose down

docker-logs:
	@echo "Showing Docker logs..."
	docker-compose logs -f

# Environment setup
env-staging:
	@echo "Setting up staging environment..."
	cp .env.staging .env
	php artisan key:generate
	@echo "Staging environment configured!"

env-production:
	@echo "Setting up production environment..."
	cp .env.production .env
	php artisan key:generate
	@echo "Production environment configured!"

# Health check
health:
	@echo "Checking application health..."
	curl -f http://localhost:8000/health-check.php || echo "Health check failed!"

# Quick development workflow
quick-start: install dev
	@echo "Quick start completed! Server running on http://localhost:8000"

# Production deployment workflow
deploy-prod: test build deploy-production
	@echo "Production deployment completed!"

# Staging deployment workflow
deploy-stag: test deploy-staging
	@echo "Staging deployment completed!"