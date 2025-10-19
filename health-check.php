<?php

/**
 * Health Check Endpoint for Arofahajj
 * 
 * This script provides a simple health check endpoint that can be used
 * by load balancers, monitoring systems, and deployment scripts.
 * 
 * Usage: https://your-domain.com/health-check.php
 */

// Set content type to JSON
header('Content-Type: application/json');
header('Cache-Control: no-cache, no-store, must-revalidate');
header('Pragma: no-cache');
header('Expires: 0');

// Health check response
$health = [
    'status' => 'ok',
    'timestamp' => gmdate('c'),
    'version' => '1.0.0',
    'environment' => getenv('APP_ENV') ?: 'unknown',
    'checks' => []
];

try {
    // Check database connection
    $dbCheck = checkDatabase();
    $health['checks']['database'] = $dbCheck;
    
    // Check cache connection
    $cacheCheck = checkCache();
    $health['checks']['cache'] = $cacheCheck;
    
    // Check storage
    $storageCheck = checkStorage();
    $health['checks']['storage'] = $storageCheck;
    
    // Check external services
    $externalCheck = checkExternalServices();
    $health['checks']['external'] = $externalCheck;
    
    // Overall status
    $allChecksPassed = true;
    foreach ($health['checks'] as $check) {
        if ($check['status'] !== 'ok') {
            $allChecksPassed = false;
            break;
        }
    }
    
    if (!$allChecksPassed) {
        $health['status'] = 'degraded';
        http_response_code(503); // Service Unavailable
    }
    
} catch (Exception $e) {
    $health['status'] = 'error';
    $health['error'] = $e->getMessage();
    http_response_code(500); // Internal Server Error
}

// Output JSON response
echo json_encode($health, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);

/**
 * Check database connection
 */
function checkDatabase(): array
{
    try {
        // Try to connect to database using Laravel's database configuration
        $host = getenv('DB_HOST') ?: '127.0.0.1';
        $port = getenv('DB_PORT') ?: '3306';
        $database = getenv('DB_DATABASE') ?: 'arofahajj';
        $username = getenv('DB_USERNAME') ?: 'root';
        $password = getenv('DB_PASSWORD') ?: '';
        
        $dsn = "mysql:host=$host;port=$port;dbname=$database;charset=utf8mb4";
        $pdo = new PDO($dsn, $username, $password, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_TIMEOUT => 5
        ]);
        
        // Test a simple query
        $stmt = $pdo->query('SELECT 1 as test');
        $result = $stmt->fetch();
        
        if ($result && $result['test'] == 1) {
            return [
                'status' => 'ok',
                'message' => 'Database connection successful',
                'details' => [
                    'host' => $host,
                    'port' => $port,
                    'database' => $database
                ]
            ];
        } else {
            return [
                'status' => 'error',
                'message' => 'Database query failed'
            ];
        }
        
    } catch (Exception $e) {
        return [
            'status' => 'error',
            'message' => 'Database connection failed: ' . $e->getMessage()
        ];
    }
}

/**
 * Check cache connection
 */
function checkCache(): array
{
    try {
        $cacheDriver = getenv('CACHE_DRIVER') ?: 'file';
        
        switch ($cacheDriver) {
            case 'redis':
                return checkRedisCache();
            case 'file':
                return checkFileCache();
            default:
                return [
                    'status' => 'warning',
                    'message' => "Cache driver '$cacheDriver' not explicitly checked"
                ];
        }
        
    } catch (Exception $e) {
        return [
            'status' => 'error',
            'message' => 'Cache check failed: ' . $e->getMessage()
        ];
    }
}

/**
 * Check Redis cache connection
 */
function checkRedisCache(): array
{
    try {
        $host = getenv('REDIS_HOST') ?: '127.0.0.1';
        $port = getenv('REDIS_PORT') ?: '6379';
        $password = getenv('REDIS_PASSWORD');
        
        $redis = new Redis();
        $redis->connect($host, $port, 2);
        
        if ($password) {
            $redis->auth($password);
        }
        
        // Test Redis with ping
        $pong = $redis->ping();
        
        if ($pong === '+PONG' || $pong === true) {
            return [
                'status' => 'ok',
                'message' => 'Redis connection successful',
                'details' => [
                    'host' => $host,
                    'port' => $port
                ]
            ];
        } else {
            return [
                'status' => 'error',
                'message' => 'Redis ping failed'
            ];
        }
        
    } catch (Exception $e) {
        return [
            'status' => 'error',
            'message' => 'Redis connection failed: ' . $e->getMessage()
        ];
    }
}

/**
 * Check file cache
 */
function checkFileCache(): array
{
    try {
        $cachePath = storage_path('framework/cache');
        
        if (!is_dir($cachePath)) {
            return [
                'status' => 'error',
                'message' => 'Cache directory does not exist'
            ];
        }
        
        if (!is_writable($cachePath)) {
            return [
                'status' => 'error',
                'message' => 'Cache directory is not writable'
            ];
        }
        
        // Test writing to cache
        $testFile = $cachePath . '/health_check_test';
        $testData = json_encode(['test' => true, 'timestamp' => time()]);
        
        if (file_put_contents($testFile, $testData) !== false) {
            unlink($testFile);
            return [
                'status' => 'ok',
                'message' => 'File cache is writable',
                'details' => [
                    'path' => $cachePath
                ]
            ];
        } else {
            return [
                'status' => 'error',
                'message' => 'Cannot write to cache directory'
            ];
        }
        
    } catch (Exception $e) {
        return [
            'status' => 'error',
            'message' => 'File cache check failed: ' . $e->getMessage()
        ];
    }
}

/**
 * Check storage system
 */
function checkStorage(): array
{
    try {
        $storageDisk = getenv('FILESYSTEM_DISK') ?: 'local';
        
        switch ($storageDisk) {
            case 's3':
                return checkS3Storage();
            case 'local':
                return checkLocalStorage();
            default:
                return [
                    'status' => 'warning',
                    'message' => "Storage disk '$storageDisk' not explicitly checked"
                ];
        }
        
    } catch (Exception $e) {
        return [
            'status' => 'error',
            'message' => 'Storage check failed: ' . $e->getMessage()
        ];
    }
}

/**
 * Check local storage
 */
function checkLocalStorage(): array
{
    try {
        $storagePath = storage_path('app');
        
        if (!is_dir($storagePath)) {
            return [
                'status' => 'error',
                'message' => 'Storage directory does not exist'
            ];
        }
        
        if (!is_writable($storagePath)) {
            return [
                'status' => 'error',
                'message' => 'Storage directory is not writable'
            ];
        }
        
        return [
            'status' => 'ok',
            'message' => 'Local storage is accessible',
            'details' => [
                'path' => $storagePath
            ]
        ];
        
    } catch (Exception $e) {
        return [
            'status' => 'error',
            'message' => 'Local storage check failed: ' . $e->getMessage()
        ];
    }
}

/**
 * Check S3 storage
 */
function checkS3Storage(): array
{
    try {
        $accessKey = getenv('AWS_ACCESS_KEY_ID');
        $secretKey = getenv('AWS_SECRET_ACCESS_KEY');
        $region = getenv('AWS_DEFAULT_REGION') ?: 'us-east-1';
        $bucket = getenv('AWS_BUCKET');
        
        if (!$accessKey || !$secretKey || !$bucket) {
            return [
                'status' => 'error',
                'message' => 'S3 configuration incomplete'
            ];
        }
        
        // Note: This is a simplified check. In a real implementation,
        // you would use the AWS SDK to check S3 connectivity
        return [
            'status' => 'ok',
            'message' => 'S3 configuration present',
            'details' => [
                'region' => $region,
                'bucket' => $bucket
            ]
        ];
        
    } catch (Exception $e) {
        return [
            'status' => 'error',
            'message' => 'S3 check failed: ' . $e->getMessage()
        ];
    }
}

/**
 * Check external services
 */
function checkExternalServices(): array
{
    $services = [];
    
    // Check Midtrans (if configured)
    $midtransKey = getenv('MIDTRANS_SERVER_KEY');
    if ($midtransKey) {
        $services['midtrans'] = [
            'status' => 'configured',
            'message' => 'Midtrans API key configured'
        ];
    }
    
    // Check Xendit (if configured)
    $xenditKey = getenv('XENDIT_SECRET_KEY');
    if ($xenditKey) {
        $services['xendit'] = [
            'status' => 'configured',
            'message' => 'Xendit API key configured'
        ];
    }
    
    // Check Nusuk (if configured)
    $nusukKey = getenv('NUKUK_API_KEY');
    if ($nusukKey) {
        $services['nusuk'] = [
            'status' => 'configured',
            'message' => 'Nusuk API key configured'
        ];
    }
    
    if (empty($services)) {
        return [
            'status' => 'info',
            'message' => 'No external services configured',
            'services' => []
        ];
    }
    
    return [
        'status' => 'ok',
        'message' => 'External services configured',
        'services' => $services
    ];
}

/**
 * Get storage path helper
 */
function storage_path(string $path = ''): string
{
    // Assuming this script is in the project root
    $basePath = __DIR__;
    return $basePath . '/storage/' . ltrim($path, '/');
}