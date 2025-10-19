# Deployment Script for Projek Arofahjaj
# Author: Arofahajj Dev Team
# Version: 1.0
# Description: Multi-environment deployment automation script

param(
    [Parameter(Mandatory=$true)]
    [ValidateSet("staging", "production")]
    [string]$Environment,
    
    [Parameter(Mandatory=$false)]
    [string]$Branch = "main",
    
    [Parameter(Mandatory=$false)]
    [switch]$SkipTests,
    
    [Parameter(Mandatory=$false)]
    [switch]$ForceDeploy,
    
    [Parameter(Mandatory=$false)]
    [string]$BackupPath = ""
)

# Configuration
$ErrorActionPreference = "Stop"
$ProgressPreference = "Continue"

# Color codes for output
$colors = @{
    "Red" = "Red"
    "Green" = "Green"
    "Yellow" = "Yellow"
    "Blue" = "Blue"
    "Cyan" = "Cyan"
    "White" = "White"
}

# Logging function
function Write-Log {
    param(
        [string]$Message,
        [string]$Level = "INFO"
    )
    
    $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    $color = $colors.White
    
    switch ($Level) {
        "ERROR" { $color = $colors.Red }
        "WARN" { $color = $colors.Yellow }
        "SUCCESS" { $color = $colors.Green }
        "INFO" { $color = $colors.Cyan }
        "DEBUG" { $color = $colors.Blue }
    }
    
    Write-Host "[$timestamp] [$Level] $Message" -ForegroundColor $color
    
    # Also log to file
    $logFile = "deploy-$(Get-Date -Format 'yyyyMMdd-HHmmss').log"
    Add-Content -Path $logFile -Value "[$timestamp] [$Level] $Message"
}

# Environment-specific configurations
$envConfig = @{
    "staging" = @{
        "DbName" = "arofahajj_staging"
        "DbUser" = "arofahajj_staging"
        "Domain" = "staging.arofahajj.com"
        "AppEnv" = "staging"
        "DebugMode" = "true"
        "CachePrefix" = "staging_"
    }
    "production" = @{
        "DbName" = "arofahajj_prod"
        "DbUser" = "arofahajj_prod"
        "Domain" = "arofahajj.com"
        "AppEnv" = "production"
        "DebugMode" = "false"
        "CachePrefix" = "prod_"
    }
}

# Get current environment config
$config = $envConfig[$Environment]

function Show-Banner {
    Write-Log "========================================" "INFO"
    Write-Log "     AROFAHAJJ DEPLOYMENT SCRIPT        " "INFO"
    Write-Log "========================================" "INFO"
    Write-Log "Environment: $Environment" "INFO"
    Write-Log "Branch: $Branch" "INFO"
    Write-Log "Timestamp: $(Get-Date)" "INFO"
    Write-Log "========================================" "INFO"
}

function Check-Prerequisites {
    Write-Log "Checking prerequisites..." "INFO"
    
    # Check if required tools are installed
    $requiredTools = @("git", "php", "composer", "npm", "node", "mysql")
    
    foreach ($tool in $requiredTools) {
        try {
            $version = & $tool --version 2>$null
            if ($LASTEXITCODE -eq 0) {
                Write-Log "$tool is installed: $version" "SUCCESS"
            } else {
                throw "$tool not found"
            }
        } catch {
            Write-Log "ERROR: $tool is not installed or not in PATH" "ERROR"
            exit 1
        }
    }
    
    # Check if we're in the right directory
    if (-not (Test-Path "composer.json")) {
        Write-Log "ERROR: composer.json not found. Please run this script from the project root." "ERROR"
        exit 1
    }
    
    Write-Log "Prerequisites check completed successfully" "SUCCESS"
}

function Backup-Database {
    Write-Log "Starting database backup..." "INFO"
    
    $backupDir = if ($BackupPath) { $BackupPath } else { "backups" }
    $timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
    $backupFile = "$backupDir\$($config.DbName)_$timestamp.sql"
    
    # Create backup directory if it doesn't exist
    if (-not (Test-Path $backupDir)) {
        New-Item -ItemType Directory -Path $backupDir -Force | Out-Null
    }
    
    try {
        # Create database backup
        $backupCmd = "mysqldump -u $($config.DbUser) -p $($config.DbName) > `"$backupFile`""
        Write-Log "Executing: mysqldump -u $($config.DbUser) -p [password] $($config.DbName) > $backupFile" "DEBUG"
        
        # Note: In production, you should use a more secure way to handle passwords
        # This is a simplified version for demonstration
        & cmd /c $backupCmd
        
        if ($LASTEXITCODE -eq 0) {
            Write-Log "Database backup created: $backupFile" "SUCCESS"
            
            # Compress backup file
            $compressedFile = "$backupFile.gz"
            & gzip -c $backupFile > $compressedFile
            Remove-Item $backupFile
            
            Write-Log "Database backup compressed: $compressedFile" "SUCCESS"
        } else {
            throw "Database backup failed"
        }
    } catch {
        Write-Log "ERROR: Database backup failed: $_" "ERROR"
        if (-not $ForceDeploy) {
            exit 1
        } else {
            Write-Log "WARNING: Continuing deployment despite backup failure (ForceDeploy enabled)" "WARN"
        }
    }
}

function Update-Code {
    Write-Log "Updating codebase..." "INFO"
    
    try {
        # Stash any local changes
        & git stash push -m "Auto-stash before deployment $(Get-Date)"
        
        # Fetch latest changes
        & git fetch origin
        
        # Checkout the target branch
        & git checkout $Branch
        
        # Pull latest changes
        & git pull origin $Branch
        
        # Get the current commit hash
        $commitHash = & git rev-parse HEAD
        Write-Log "Deploying commit: $commitHash" "INFO"
        
        Write-Log "Codebase updated successfully" "SUCCESS"
    } catch {
        Write-Log "ERROR: Failed to update codebase: $_" "ERROR"
        exit 1
    }
}

function Install-Dependencies {
    Write-Log "Installing dependencies..." "INFO"
    
    try {
        # Install PHP dependencies
        Write-Log "Installing PHP dependencies..." "INFO"
        & composer install --no-dev --optimize-autoloader --no-interaction
        
        if ($LASTEXITCODE -ne 0) {
            throw "Composer install failed"
        }
        
        # Install Node.js dependencies
        Write-Log "Installing Node.js dependencies..." "INFO"
        & npm ci --production
        
        if ($LASTEXITCODE -ne 0) {
            throw "NPM install failed"
        }
        
        Write-Log "Dependencies installed successfully" "SUCCESS"
    } catch {
        Write-Log "ERROR: Failed to install dependencies: $_" "ERROR"
        exit 1
    }
}

function Run-Tests {
    if ($SkipTests) {
        Write-Log "Skipping tests (SkipTests flag provided)" "WARN"
        return
    }
    
    Write-Log "Running tests..." "INFO"
    
    try {
        # Run PHP tests
        Write-Log "Running PHP tests..." "INFO"
        & vendor/bin/phpunit --configuration phpunit.xml
        
        if ($LASTEXITCODE -ne 0) {
            throw "PHP tests failed"
        }
        
        # Run JavaScript tests (if available)
        if (Test-Path "package.json") {
            $packageJson = Get-Content "package.json" | ConvertFrom-Json
            if ($packageJson.scripts -and $packageJson.scripts.test) {
                Write-Log "Running JavaScript tests..." "INFO"
                & npm test
                
                if ($LASTEXITCODE -ne 0) {
                    throw "JavaScript tests failed"
                }
            }
        }
        
        Write-Log "All tests passed successfully" "SUCCESS"
    } catch {
        Write-Log "ERROR: Tests failed: $_" "ERROR"
        if (-not $ForceDeploy) {
            exit 1
        } else {
            Write-Log "WARNING: Continuing deployment despite test failures (ForceDeploy enabled)" "WARN"
        }
    }
}

function Build-Assets {
    Write-Log "Building assets..." "INFO"
    
    try {
        # Build frontend assets
        & npm run build
        
        if ($LASTEXITCODE -ne 0) {
            throw "Asset build failed"
        }
        
        Write-Log "Assets built successfully" "SUCCESS"
    } catch {
        Write-Log "ERROR: Failed to build assets: $_" "ERROR"
        exit 1
    }
}

function Update-Environment {
    Write-Log "Updating environment configuration..." "INFO"
    
    try {
        # Create .env file from template
        $envFile = ".env.$Environment"
        if (Test-Path $envFile) {
            Copy-Item $envFile ".env" -Force
            Write-Log "Environment file copied: $envFile -> .env" "SUCCESS"
        } else {
            Write-Log "WARNING: Environment file $envFile not found, using existing .env" "WARN"
        }
        
        # Update environment-specific values
        $envContent = Get-Content ".env" -Raw
        
        # Replace environment variables
        $envContent = $envContent -replace 'APP_ENV=.*', "APP_ENV=$($config.AppEnv)"
        $envContent = $envContent -replace 'APP_DEBUG=.*', "APP_DEBUG=$($config.DebugMode)"
        $envContent = $envContent -replace 'DB_DATABASE=.*', "DB_DATABASE=$($config.DbName)"
        $envContent = $envContent -replace 'DB_USERNAME=.*', "DB_USERNAME=$($config.DbUser)"
        $envContent = $envContent -replace 'CACHE_PREFIX=.*', "CACHE_PREFIX=$($config.CachePrefix)"
        
        Set-Content ".env" -Value $envContent -NoNewline
        
        Write-Log "Environment configuration updated" "SUCCESS"
    } catch {
        Write-Log "ERROR: Failed to update environment configuration: $_" "ERROR"
        exit 1
    }
}

function Run-Migrations {
    Write-Log "Running database migrations..." "INFO"
    
    try {
        # Clear cache
        & php artisan cache:clear
        & php artisan config:clear
        & php artisan route:clear
        & php artisan view:clear
        
        # Run migrations
        & php artisan migrate --force
        
        if ($LASTEXITCODE -ne 0) {
            throw "Database migration failed"
        }
        
        # Seed data if needed
        if ($Environment -eq "staging") {
            & php artisan db:seed --force
        }
        
        Write-Log "Database migrations completed successfully" "SUCCESS"
    } catch {
        Write-Log "ERROR: Database migration failed: $_" "ERROR"
        exit 1
    }
}

function Optimize-Application {
    Write-Log "Optimizing application..." "INFO"
    
    try {
        # Clear and cache configurations
        & php artisan cache:clear
        & php artisan config:cache
        & php artisan route:cache
        & php artisan view:cache
        
        # Optimize autoloader
        & composer dump-autoload --optimize
        
        Write-Log "Application optimization completed" "SUCCESS"
    } catch {
        Write-Log "ERROR: Application optimization failed: $_" "ERROR"
        # Don't exit here as this is not critical
    }
}

function Restart-Services {
    Write-Log "Restarting services..." "INFO"
    
    try {
        # Restart web server (adjust based on your setup)
        if (Get-Service "nginx" -ErrorAction SilentlyContinue) {
            Restart-Service "nginx" -Force
            Write-Log "Nginx restarted" "SUCCESS"
        }
        
        if (Get-Service "php-fpm" -ErrorAction SilentlyContinue) {
            Restart-Service "php-fpm" -Force
            Write-Log "PHP-FPM restarted" "SUCCESS"
        }
        
        # Restart supervisor workers (if applicable)
        if (Get-Command "supervisorctl" -ErrorAction SilentlyContinue) {
            & supervisorctl restart all
            Write-Log "Supervisor workers restarted" "SUCCESS"
        }
        
        Write-Log "Services restarted successfully" "SUCCESS"
    } catch {
        Write-Log "WARNING: Failed to restart some services: $_" "WARN"
    }
}

function Health-Check {
    Write-Log "Performing health check..." "INFO"
    
    $maxAttempts = 30
    $attempt = 0
    $success = $false
    
    while ($attempt -lt $maxAttempts -and -not $success) {
        $attempt++
        Write-Log "Health check attempt $attempt/$maxAttempts" "INFO"
        
        try {
            # Check if the application is responding
            $response = Invoke-WebRequest -Uri "https://$($config.Domain)/health" -TimeoutSec 10 -UseBasicParsing
            
            if ($response.StatusCode -eq 200) {
                Write-Log "Health check passed - Application is responding" "SUCCESS"
                $success = $true
            } else {
                Write-Log "Health check failed - Status code: $($response.StatusCode)" "WARN"
            }
        } catch {
            Write-Log "Health check failed - $_" "WARN"
        }
        
        if (-not $success) {
            Start-Sleep -Seconds 10
        }
    }
    
    if (-not $success) {
        Write-Log "ERROR: Health check failed after $maxAttempts attempts" "ERROR"
        if (-not $ForceDeploy) {
            exit 1
        } else {
            Write-Log "WARNING: Deployment marked as successful despite health check failure (ForceDeploy enabled)" "WARN"
        }
    }
}

function Send-Notification {
    param(
        [string]$Status,
        [string]$Message
    )
    
    Write-Log "Sending deployment notification..." "INFO"
    
    try {
        # Send notification to Slack/Teams/Email (implement as needed)
        $webhookUrl = $env:DEPLOYMENT_WEBHOOK_URL
        
        if ($webhookUrl) {
            $payload = @{
                "text" = "Deployment to $Environment`: $Status - $Message"
                "attachments" = @(
                    @{
                        "color" = if ($Status -eq "SUCCESS") { "good" } else { "danger" }
                        "fields" = @(
                            @{
                                "title" = "Environment"
                                "value" = $Environment
                                "short" = $true
                            },
                            @{
                                "title" = "Branch"
                                "value" = $Branch
                                "short" = $true
                            },
                            @{
                                "title" = "Timestamp"
                                "value" = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
                                "short" = $true
                            }
                        )
                    }
                )
            }
            
            $jsonPayload = $payload | ConvertTo-Json -Depth 10
            Invoke-RestMethod -Uri $webhookUrl -Method Post -ContentType "application/json" -Body $jsonPayload
            
            Write-Log "Notification sent successfully" "SUCCESS"
        } else {
            Write-Log "No webhook URL configured, skipping notification" "WARN"
        }
    } catch {
        Write-Log "WARNING: Failed to send notification: $_" "WARN"
    }
}

function Cleanup {
    Write-Log "Performing cleanup..." "INFO"
    
    try {
        # Clean up old backups (keep last 10)
        $backupDir = if ($BackupPath) { $BackupPath } else { "backups" }
        if (Test-Path $backupDir) {
            $oldBackups = Get-ChildItem -Path $backupDir -Filter "*.sql.gz" | Sort-Object LastWriteTime -Descending | Select-Object -Skip 10
            foreach ($backup in $oldBackups) {
                Remove-Item $backup.FullName -Force
                Write-Log "Removed old backup: $($backup.Name)" "INFO"
            }
        }
        
        # Clean up old log files (keep last 30 days)
        $oldLogs = Get-ChildItem -Path "." -Filter "deploy-*.log" | Where-Object { $_.LastWriteTime -lt (Get-Date).AddDays(-30) }
        foreach ($log in $oldLogs) {
            Remove-Item $log.FullName -Force
            Write-Log "Removed old log: $($log.Name)" "INFO"
        }
        
        Write-Log "Cleanup completed" "SUCCESS"
    } catch {
        Write-Log "WARNING: Cleanup failed: $_" "WARN"
    }
}

# Main deployment workflow
function Start-Deployment {
    $startTime = Get-Date
    $deploymentId = "deploy-$(Get-Date -Format 'yyyyMMdd-HHmmss')"
    
    try {
        Show-Banner
        Check-Prerequisites
        Backup-Database
        Update-Code
        Install-Dependencies
        Run-Tests
        Build-Assets
        Update-Environment
        Run-Migrations
        Optimize-Application
        Restart-Services
        Health-Check
        Cleanup
        
        $endTime = Get-Date
        $duration = $endTime - $startTime
        
        Write-Log "========================================" "SUCCESS"
        Write-Log "     DEPLOYMENT COMPLETED SUCCESSFULLY   " "SUCCESS"
        Write-Log "========================================" "SUCCESS"
        Write-Log "Deployment ID: $deploymentId" "INFO"
        Write-Log "Duration: $($duration.TotalMinutes.ToString('F2')) minutes" "INFO"
        Write-Log "Environment: $Environment" "INFO"
        Write-Log "Branch: $Branch" "INFO"
        Write-Log "========================================" "SUCCESS"
        
        Send-Notification -Status "SUCCESS" -Message "Deployment completed successfully in $($duration.TotalMinutes.ToString('F2')) minutes"
        
    } catch {
        $endTime = Get-Date
        $duration = $endTime - $startTime
        
        Write-Log "========================================" "ERROR"
        Write-Log "        DEPLOYMENT FAILED               " "ERROR"
        Write-Log "========================================" "ERROR"
        Write-Log "Deployment ID: $deploymentId" "INFO"
        Write-Log "Duration: $($duration.TotalMinutes.ToString('F2')) minutes" "INFO"
        Write-Log "Error: $_" "ERROR"
        Write-Log "========================================" "ERROR"
        
        Send-Notification -Status "FAILED" -Message "Deployment failed: $_"
        
        exit 1
    }
}

# Start the deployment
Start-Deployment