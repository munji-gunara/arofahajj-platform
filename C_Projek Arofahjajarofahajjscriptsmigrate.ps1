# Migration Script for Arofahajj Certify
# PowerShell script to run database migrations

param(
    [string]$Environment = "local",
    [switch]$Force = $false,
    [switch]$Seed = $false
)

Write-Host "🚀 Starting Arofahajj Certify Migration..." -ForegroundColor Green

# Set working directory
$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$CertifyPath = Join-Path $ProjectRoot "apps\certify"

Set-Location $CertifyPath

# Check if .env file exists
if (-not (Test-Path ".env")) {
    Write-Host "📝 Creating .env file from template..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    
    if ($Environment -eq "production") {
        Write-Host "⚠️  Production environment detected. Please configure your .env file manually." -ForegroundColor Red
        exit 1
    }
}

# Check if composer dependencies are installed
if (-not (Test-Path "vendor")) {
    Write-Host "📦 Installing composer dependencies..." -ForegroundColor Yellow
    composer install
}

# Check if database is accessible
Write-Host "🔍 Checking database connection..." -ForegroundColor Blue
try {
    php artisan config:cache
    $Result = php artisan tinker --execute="DB::connection()->getPdo(); echo 'Database connection successful';"
    if ($Result -notlike "*Database connection successful*") {
        throw "Database connection failed"
    }
} catch {
    Write-Host "❌ Database connection failed. Please check your database configuration." -ForegroundColor Red
    exit 1
}

# Run migrations
Write-Host "🗄️  Running database migrations..." -ForegroundColor Blue
if ($Force) {
    php artisan migrate:fresh --force
} else {
    php artisan migrate --force
}

# Check migration status
$MigrationStatus = php artisan migrate:status
Write-Host $MigrationStatus -ForegroundColor Green

# Run seeds if requested
if ($Seed) {
    Write-Host "🌱 Running database seeds..." -ForegroundColor Blue
    php artisan db:seed --force
}

# Clear caches
Write-Host "🧹 Clearing application caches..." -ForegroundColor Blue
php artisan config:clear
php artisan route:clear
php artisan view:clear
php artisan cache:clear

# Optimize for production
if ($Environment -eq "production") {
    Write-Host "⚡ Optimizing for production..." -ForegroundColor Blue
    php artisan config:cache
    php artisan route:cache
    php artisan view:cache
    php artisan optimize
}

Write-Host "✅ Migration completed successfully!" -ForegroundColor Green

# Show next steps
Write-Host "`n📋 Next steps:" -ForegroundColor Cyan
Write-Host "1. Start the development server: php artisan serve" -ForegroundColor White
Write-Host "2. Run the queue worker: php artisan queue:work" -ForegroundColor White
Write-Host "3. Access the application: http://localhost:8000" -ForegroundColor White
Write-Host "4. Access admin panel: http://localhost:8000/admin" -ForegroundColor White

if ($Environment -eq "production") {
    Write-Host "5. Don't forget to set up your production cron jobs!" -ForegroundColor Yellow
}