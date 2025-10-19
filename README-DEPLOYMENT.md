# Arofahajj Deployment Guide

## Overview

This document provides comprehensive instructions for deploying the Arofahajj platform using the automated deployment scripts.

## Prerequisites

### System Requirements
- **PHP**: 8.1 or higher
- **Composer**: Latest version
- **Node.js**: 18.x or higher
- **NPM**: Latest version
- **MySQL**: 8.0 or higher
- **Git**: Latest version
- **Web Server**: Nginx or Apache
- **Process Manager**: Supervisor (recommended)

### Required Tools
- `mysqldump` for database backups
- `gzip` for backup compression
- `curl` for health checks
- `systemctl` for service management (Linux)

## Environment Configuration

### Environment Files
Create environment-specific configuration files:
- `.env.staging` - Staging environment configuration
- `.env.production` - Production environment configuration

### Environment Variables
Key environment variables to configure:

```bash
# Application
APP_NAME=Arofahajj
APP_ENV=staging|production
APP_DEBUG=false
APP_URL=https://your-domain.com

# Database
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=arofahajj_staging|arofahajj_prod
DB_USERNAME=arofahajj_staging|arofahajj_prod
DB_PASSWORD=your_secure_password

# Cache
CACHE_DRIVER=redis
CACHE_PREFIX=staging_|prod_

# Queue
QUEUE_CONNECTION=redis

# Mail
MAIL_MAILER=smtp
MAIL_HOST=your-mail-host
MAIL_PORT=587
MAIL_USERNAME=your-email
MAIL_PASSWORD=your-mail-password

# Storage
FILESYSTEM_DISK=local

# Logging
LOG_CHANNEL=stack

# Security
APP_KEY=base64:your_app_key
APP_CIPHER=AES-256-CBC

# Deployment (Optional)
DEPLOYMENT_WEBHOOK_URL=your_slack_webhook_url
DB_PASSWORD=your_db_password_for_backup
```

## Deployment Scripts

### PowerShell Script (Windows)
```powershell
# Deploy to staging
.\deploy.ps1 -Environment staging -Branch main

# Deploy to production with force flag
.\deploy.ps1 -Environment production -Branch main -ForceDeploy

# Skip tests and use custom backup path
.\deploy.ps1 -Environment staging -Branch develop -SkipTests -BackupPath "C:\backups"
```

### Bash Script (Linux/macOS)
```bash
# Deploy to staging
./deploy.sh -e staging -b main

# Deploy to production with force flag
./deploy.sh -e production -b main --force

# Skip tests and use custom backup path
./deploy.sh -e staging -b develop --skip-tests --backup-path "/var/backups"
```

## Deployment Workflow

### 1. Pre-Deployment Checks
- Verify all required tools are installed
- Check if running from project root
- Validate environment configuration

### 2. Database Backup
- Create timestamped database backup
- Compress backup file
- Store in configured backup directory

### 3. Code Update
- Stash local changes
- Fetch latest code from repository
- Checkout target branch
- Pull latest changes

### 4. Dependency Installation
- Install PHP dependencies with Composer
- Install Node.js dependencies with NPM
- Optimize autoloader

### 5. Testing
- Run PHPUnit tests
- Run JavaScript tests (if available)
- Validate test results

### 6. Asset Building
- Compile frontend assets
- Optimize for production
- Generate versioned assets

### 7. Environment Configuration
- Copy environment-specific .env file
- Update environment variables
- Validate configuration

### 8. Database Migration
- Clear application cache
- Run database migrations
- Seed data (staging only)

### 9. Application Optimization
- Cache configuration
- Cache routes
- Cache views
- Optimize autoloader

### 10. Service Restart
- Reload Nginx/Apache
- Restart PHP-FPM
- Restart Supervisor workers

### 11. Health Check
- Verify application responsiveness
- Check critical endpoints
- Validate deployment success

### 12. Cleanup
- Remove old backups (keep last 10)
- Remove old log files (keep last 30 days)
- Free up disk space

## Deployment Parameters

### Required Parameters
- `-e, --environment`: Target environment (staging|production)

### Optional Parameters
- `-b, --branch`: Git branch to deploy (default: main)
- `-s, --skip-tests`: Skip running tests
- `-f, --force`: Force deployment even if checks fail
- `-p, --backup-path`: Custom backup directory path

## Monitoring and Logging

### Log Files
- Deployment logs: `deploy-YYYYMMDD-HHMMSS.log`
- Application logs: `storage/logs/laravel.log`
- Web server logs: `/var/log/nginx/` or `/var/log/apache2/`

### Health Check Endpoint
Configure a health check endpoint at `/health` that returns:
```json
{
    "status": "ok",
    "timestamp": "2024-01-01T12:00:00Z",
    "version": "1.0.0"
}
```

### Notifications
Configure webhook notifications for:
- Deployment success
- Deployment failure
- Health check failures

## Rollback Procedures

### Manual Rollback
```bash
# Get previous commit hash
git log --oneline -10

# Checkout previous commit
git checkout <previous-commit-hash>

# Revert migrations if needed
php artisan migrate:rollback --step=1

# Restart services
sudo systemctl reload nginx
sudo systemctl restart php-fpm
```

### Database Restoration
```bash
# Decompress backup
gunzip backup_file.sql.gz

# Restore database
mysql -u username -p database_name < backup_file.sql
```

## Security Considerations

### Database Credentials
- Use environment variables for database passwords
- Rotate passwords regularly
- Limit database user permissions

### File Permissions
```bash
# Set appropriate permissions
sudo chown -R www-data:www-data /path/to/project
sudo chmod -R 755 /path/to/project
sudo chmod -R 777 /path/to/project/storage
sudo chmod -R 777 /path/to/project/bootstrap/cache
```

### SSL/TLS
- Use HTTPS in production
- Configure SSL certificates
- Redirect HTTP to HTTPS

## Troubleshooting

### Common Issues

#### Permission Denied
```bash
# Fix file permissions
sudo chown -R $USER:$USER /path/to/project
chmod +x deploy.sh
```

#### Database Connection Failed
- Check database credentials
- Verify database server is running
- Test connection manually

#### Migration Failed
- Check database schema
- Verify migration files
- Run migrations with `--step` flag

#### Health Check Failed
- Check application logs
- Verify web server configuration
- Test endpoint manually

### Debug Mode
Enable debug mode for troubleshooting:
```bash
# In .env file
APP_DEBUG=true
LOG_LEVEL=debug
```

## Best Practices

### Before Deployment
1. Test in staging environment first
2. Review code changes
3. Verify database migrations
4. Check test coverage

### During Deployment
1. Monitor deployment logs
2. Verify each step completes successfully
3. Check application health
4. Monitor system resources

### After Deployment
1. Verify application functionality
2. Monitor performance metrics
3. Check error logs
4. Notify stakeholders

## Maintenance

### Regular Tasks
- Update dependencies monthly
- Review and rotate secrets
- Monitor disk space usage
- Update SSL certificates

### Backup Strategy
- Daily database backups
- Weekly file system backups
- Monthly off-site backups
- Test restore procedures

## Support

For deployment issues:
1. Check deployment logs
2. Review this documentation
3. Contact the development team
4. Create an issue in the project repository

---

**Note**: This deployment guide is specific to the Arofahajj platform. Modify configurations and procedures according to your specific infrastructure requirements.