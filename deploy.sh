#!/bin/bash

# Deployment Script for Projek Arofahjaj
# Author: Arofahajj Dev Team
# Version: 1.0
# Description: Multi-environment deployment automation script

set -euo pipefail

# Configuration
readonly SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
readonly LOG_FILE="deploy-$(date +%Y%m%d-%H%M%S).log"

# Color codes for output
readonly RED='\033[0;31m'
readonly GREEN='\033[0;32m'
readonly YELLOW='\033[1;33m'
readonly BLUE='\033[0;34m'
readonly CYAN='\033[0;36m'
readonly WHITE='\033[1;37m'
readonly NC='\033[0m' # No Color

# Logging function
log() {
    local level="$1"
    local message="$2"
    local timestamp=$(date '+%Y-%m-%d %H:%M:%S')
    local color="${WHITE}"
    
    case "$level" in
        "ERROR") color="${RED}" ;;
        "WARN") color="${YELLOW}" ;;
        "SUCCESS") color="${GREEN}" ;;
        "INFO") color="${CYAN}" ;;
        "DEBUG") color="${BLUE}" ;;
    esac
    
    echo -e "${color}[$timestamp] [$level] $message${NC}" | tee -a "$LOG_FILE"
}

# Environment-specific configurations
declare -A ENV_CONFIG
ENV_CONFIG[staging]="
    DB_NAME=arofahajj_staging
    DB_USER=arofahajj_staging
    DOMAIN=staging.arofahajj.com
    APP_ENV=staging
    DEBUG_MODE=true
    CACHE_PREFIX=staging_
"

ENV_CONFIG[production]="
    DB_NAME=arofahajj_prod
    DB_USER=arofahajj_prod
    DOMAIN=arofahajj.com
    APP_ENV=production
    DEBUG_MODE=false
    CACHE_PREFIX=prod_
"

# Parse command line arguments
ENVIRONMENT=""
BRANCH="main"
SKIP_TESTS=false
FORCE_DEPLOY=false
BACKUP_PATH=""

usage() {
    echo "Usage: $0 -e <staging|production> [options]"
    echo ""
    echo "Options:"
    echo "  -e, --environment    Target environment (required)"
    echo "  -b, --branch         Git branch to deploy (default: main)"
    echo "  -s, --skip-tests     Skip running tests"
    echo "  -f, --force          Force deployment even if checks fail"
    echo "  -p, --backup-path    Custom backup directory path"
    echo "  -h, --help           Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0 -e staging"
    echo "  $0 -e production -b develop"
    echo "  $0 -e staging --skip-tests --force"
    exit 1
}

parse_args() {
    while [[ $# -gt 0 ]]; do
        case $1 in
            -e|--environment)
                ENVIRONMENT="$2"
                shift 2
                ;;
            -b|--branch)
                BRANCH="$2"
                shift 2
                ;;
            -s|--skip-tests)
                SKIP_TESTS=true
                shift
                ;;
            -f|--force)
                FORCE_DEPLOY=true
                shift
                ;;
            -p|--backup-path)
                BACKUP_PATH="$2"
                shift 2
                ;;
            -h|--help)
                usage
                ;;
            *)
                log "ERROR" "Unknown option: $1"
                usage
                ;;
        esac
    done
    
    if [[ -z "$ENVIRONMENT" ]]; then
        log "ERROR" "Environment is required"
        usage
    fi
    
    if [[ "$ENVIRONMENT" != "staging" && "$ENVIRONMENT" != "production" ]]; then
        log "ERROR" "Environment must be 'staging' or 'production'"
        usage
    fi
}

# Get environment configuration
get_config() {
    local key="$1"
    echo "${ENV_CONFIG[$ENVIRONMENT]}" | grep "^${key}=" | cut -d'=' -f2
}

show_banner() {
    log "INFO" "========================================"
    log "INFO" "     AROFAHAJJ DEPLOYMENT SCRIPT        "
    log "INFO" "========================================"
    log "INFO" "Environment: $ENVIRONMENT"
    log "INFO" "Branch: $BRANCH"
    log "INFO" "Timestamp: $(date)"
    log "INFO" "========================================"
}

check_prerequisites() {
    log "INFO" "Checking prerequisites..."
    
    # Check if required tools are installed
    local required_tools=("git" "php" "composer" "npm" "node" "mysql")
    
    for tool in "${required_tools[@]}"; do
        if command -v "$tool" &> /dev/null; then
            local version=$("$tool" --version 2>/dev/null || echo "unknown")
            log "SUCCESS" "$tool is installed: $version"
        else
            log "ERROR" "$tool is not installed or not in PATH"
            exit 1
        fi
    done
    
    # Check if we're in the right directory
    if [[ ! -f "composer.json" ]]; then
        log "ERROR" "composer.json not found. Please run this script from the project root."
        exit 1
    fi
    
    log "SUCCESS" "Prerequisites check completed successfully"
}

backup_database() {
    log "INFO" "Starting database backup..."
    
    local backup_dir="${BACKUP_PATH:-backups}"
    local timestamp=$(date +%Y%m%d-%H%M%S)
    local backup_file="$backup_dir/$(get_config "DB_NAME")_$timestamp.sql"
    
    # Create backup directory if it doesn't exist
    mkdir -p "$backup_dir"
    
    # Get database password securely (you should implement this based on your setup)
    local db_password="${DB_PASSWORD:-}"
    
    if ! command -v mysqldump &> /dev/null; then
        log "ERROR" "mysqldump command not found"
        exit 1
    fi
    
    # Create database backup
    if mysqldump -u "$(get_config "DB_USER")" -p"$db_password" "$(get_config "DB_NAME")" > "$backup_file" 2>/dev/null; then
        log "SUCCESS" "Database backup created: $backup_file"
        
        # Compress backup file
        if command -v gzip &> /dev/null; then
            gzip "$backup_file"
            local compressed_file="$backup_file.gz"
            log "SUCCESS" "Database backup compressed: $compressed_file"
        else
            log "WARN" "gzip not available, backup file not compressed"
        fi
    else
        log "ERROR" "Database backup failed"
        if [[ "$FORCE_DEPLOY" != "true" ]]; then
            exit 1
        else
            log "WARN" "Continuing deployment despite backup failure (ForceDeploy enabled)"
        fi
    fi
}

update_code() {
    log "INFO" "Updating codebase..."
    
    # Stash any local changes
    git stash push -m "Auto-stash before deployment $(date)" || true
    
    # Fetch latest changes
    git fetch origin
    
    # Checkout the target branch
    git checkout "$BRANCH"
    
    # Pull latest changes
    git pull origin "$BRANCH"
    
    # Get the current commit hash
    local commit_hash=$(git rev-parse HEAD)
    log "INFO" "Deploying commit: $commit_hash"
    
    log "SUCCESS" "Codebase updated successfully"
}

install_dependencies() {
    log "INFO" "Installing dependencies..."
    
    # Install PHP dependencies
    log "INFO" "Installing PHP dependencies..."
    if composer install --no-dev --optimize-autoloader --no-interaction; then
        log "SUCCESS" "PHP dependencies installed"
    else
        log "ERROR" "Composer install failed"
        exit 1
    fi
    
    # Install Node.js dependencies
    log "INFO" "Installing Node.js dependencies..."
    if npm ci --production; then
        log "SUCCESS" "Node.js dependencies installed"
    else
        log "ERROR" "NPM install failed"
        exit 1
    fi
    
    log "SUCCESS" "Dependencies installed successfully"
}

run_tests() {
    if [[ "$SKIP_TESTS" == "true" ]]; then
        log "WARN" "Skipping tests (SkipTests flag provided)"
        return
    fi
    
    log "INFO" "Running tests..."
    
    # Run PHP tests
    log "INFO" "Running PHP tests..."
    if vendor/bin/phpunit --configuration phpunit.xml; then
        log "SUCCESS" "PHP tests passed"
    else
        log "ERROR" "PHP tests failed"
        if [[ "$FORCE_DEPLOY" != "true" ]]; then
            exit 1
        else
            log "WARN" "Continuing deployment despite test failures (ForceDeploy enabled)"
        fi
    fi
    
    # Run JavaScript tests (if available)
    if [[ -f "package.json" ]]; then
        if npm run test 2>/dev/null; then
            log "SUCCESS" "JavaScript tests passed"
        else
            log "WARN" "JavaScript tests failed or not available"
        fi
    fi
    
    log "SUCCESS" "All tests passed successfully"
}

build_assets() {
    log "INFO" "Building assets..."
    
    if npm run build; then
        log "SUCCESS" "Assets built successfully"
    else
        log "ERROR" "Failed to build assets"
        exit 1
    fi
}

update_environment() {
    log "INFO" "Updating environment configuration..."
    
    # Create .env file from template
    local env_file=".env.$ENVIRONMENT"
    if [[ -f "$env_file" ]]; then
        cp "$env_file" .env
        log "SUCCESS" "Environment file copied: $env_file -> .env"
    else
        log "WARN" "Environment file $env_file not found, using existing .env"
    fi
    
    # Update environment-specific values
    sed -i.bak "s/APP_ENV=.*/APP_ENV=$(get_config "APP_ENV")/" .env
    sed -i.bak "s/APP_DEBUG=.*/APP_DEBUG=$(get_config "DEBUG_MODE")/" .env
    sed -i.bak "s/DB_DATABASE=.*/DB_DATABASE=$(get_config "DB_NAME")/" .env
    sed -i.bak "s/DB_USERNAME=.*/DB_USERNAME=$(get_config "DB_USER")/" .env
    sed -i.bak "s/CACHE_PREFIX=.*/CACHE_PREFIX=$(get_config "CACHE_PREFIX")/" .env
    rm -f .env.bak
    
    log "SUCCESS" "Environment configuration updated"
}

run_migrations() {
    log "INFO" "Running database migrations..."
    
    # Clear cache
    php artisan cache:clear
    php artisan config:clear
    php artisan route:clear
    php artisan view:clear
    
    # Run migrations
    if php artisan migrate --force; then
        log "SUCCESS" "Database migrations completed"
    else
        log "ERROR" "Database migration failed"
        exit 1
    fi
    
    # Seed data if needed
    if [[ "$ENVIRONMENT" == "staging" ]]; then
        php artisan db:seed --force || true
    fi
}

optimize_application() {
    log "INFO" "Optimizing application..."
    
    # Clear and cache configurations
    php artisan cache:clear
    php artisan config:cache
    php artisan route:cache
    php artisan view:cache
    
    # Optimize autoloader
    composer dump-autoload --optimize
    
    log "SUCCESS" "Application optimization completed"
}

restart_services() {
    log "INFO" "Restarting services..."
    
    # Restart web server (adjust based on your setup)
    if command -v systemctl &> /dev/null; then
        if systemctl is-active --quiet nginx; then
            systemctl reload nginx
            log "SUCCESS" "Nginx reloaded"
        fi
        
        if systemctl is-active --quiet php-fpm; then
            systemctl restart php-fpm
            log "SUCCESS" "PHP-FPM restarted"
        fi
        
        if systemctl is-active --quiet supervisor; then
            supervisorctl restart all
            log "SUCCESS" "Supervisor workers restarted"
        fi
    else
        log "WARN" "systemctl not available, skipping service restart"
    fi
    
    log "SUCCESS" "Services restarted successfully"
}

health_check() {
    log "INFO" "Performing health check..."
    
    local max_attempts=30
    local attempt=0
    local success=false
    
    while [[ $attempt -lt $max_attempts && $success == false ]]; do
        ((attempt++))
        log "INFO" "Health check attempt $attempt/$max_attempts"
        
        # Check if the application is responding
        if curl -f -s "https://$(get_config "DOMAIN")/health" > /dev/null; then
            log "SUCCESS" "Health check passed - Application is responding"
            success=true
        else
            log "WARN" "Health check failed - Application not responding"
        fi
        
        if [[ $success == false ]]; then
            sleep 10
        fi
    done
    
    if [[ $success == false ]]; then
        log "ERROR" "Health check failed after $max_attempts attempts"
        if [[ "$FORCE_DEPLOY" != "true" ]]; then
            exit 1
        else
            log "WARN" "Deployment marked as successful despite health check failure (ForceDeploy enabled)"
        fi
    fi
}

send_notification() {
    local status="$1"
    local message="$2"
    
    log "INFO" "Sending deployment notification..."
    
    # Send notification to Slack/Teams/Email (implement as needed)
    local webhook_url="${DEPLOYMENT_WEBHOOK_URL:-}"
    
    if [[ -n "$webhook_url" ]]; then
        local payload=$(cat <<EOF
{
    "text": "Deployment to $ENVIRONMENT: $status - $message",
    "attachments": [
        {
            "color": "$([ "$status" = "SUCCESS" ] && echo "good" || echo "danger")",
            "fields": [
                {
                    "title": "Environment",
                    "value": "$ENVIRONMENT",
                    "short": true
                },
                {
                    "title": "Branch",
                    "value": "$BRANCH",
                    "short": true
                },
                {
                    "title": "Timestamp",
                    "value": "$(date '+%Y-%m-%d %H:%M:%S')",
                    "short": true
                }
            ]
        }
    ]
}
EOF
)
        
        if curl -X POST -H 'Content-type: application/json' --data "$payload" "$webhook_url" > /dev/null 2>&1; then
            log "SUCCESS" "Notification sent successfully"
        else
            log "WARN" "Failed to send notification"
        fi
    else
        log "WARN" "No webhook URL configured, skipping notification"
    fi
}

cleanup() {
    log "INFO" "Performing cleanup..."
    
    # Clean up old backups (keep last 10)
    local backup_dir="${BACKUP_PATH:-backups}"
    if [[ -d "$backup_dir" ]]; then
        find "$backup_dir" -name "*.sql.gz" -type f | sort -r | tail -n +11 | xargs -r rm -f
        log "INFO" "Cleaned up old backups"
    fi
    
    # Clean up old log files (keep last 30 days)
    find . -name "deploy-*.log" -type f -mtime +30 -delete
    log "INFO" "Cleaned up old log files"
    
    log "SUCCESS" "Cleanup completed"
}

# Main deployment workflow
main() {
    local start_time=$(date +%s)
    local deployment_id="deploy-$(date +%Y%m%d-%H%M%S)"
    
    parse_args "$@"
    show_banner
    check_prerequisites
    backup_database
    update_code
    install_dependencies
    run_tests
    build_assets
    update_environment
    run_migrations
    optimize_application
    restart_services
    health_check
    cleanup
    
    local end_time=$(date +%s)
    local duration=$((end_time - start_time))
    local duration_minutes=$(echo "scale=2; $duration / 60" | bc)
    
    log "SUCCESS" "========================================"
    log "SUCCESS" "     DEPLOYMENT COMPLETED SUCCESSFULLY   "
    log "SUCCESS" "========================================"
    log "INFO" "Deployment ID: $deployment_id"
    log "INFO" "Duration: ${duration_minutes} minutes"
    log "INFO" "Environment: $ENVIRONMENT"
    log "INFO" "Branch: $BRANCH"
    log "SUCCESS" "========================================"
    
    send_notification "SUCCESS" "Deployment completed successfully in ${duration_minutes} minutes"
}

# Error handling
trap 'log "ERROR" "Deployment failed at line $LINENO"' ERR

# Start the deployment
main "$@"