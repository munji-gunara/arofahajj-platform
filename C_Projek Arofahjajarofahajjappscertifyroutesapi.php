<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\API\ApplicationController;
use App\Http\Controllers\API\AuditController;
use App\Http\Controllers\API\PaymentController;
use App\Http\Controllers\API\CertificateController;
use App\Http\Controllers\API\VerifyController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Public routes
Route::prefix('verify')->group(function () {
    Route::get('/', [VerifyController::class, 'verify']);
    Route::get('/{serial}', [VerifyController::class, 'publicVerify']);
    Route::post('/batch', [VerifyController::class, 'batchVerify']);
    Route::get('/stats', [VerifyController::class, 'verificationStats']);
});

// Auth routes
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
    Route::get('/me', [AuthController::class, 'me'])->middleware('auth:sanctum');
});

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    
    // Applications
    Route::prefix('applications')->group(function () {
        Route::get('/', [ApplicationController::class, 'index']);
        Route::post('/', [ApplicationController::class, 'store']);
        Route::get('/{application}', [ApplicationController::class, 'show']);
        Route::patch('/{application}', [ApplicationController::class, 'update']);
        Route::post('/{application}/submit', [ApplicationController::class, 'submit']);
        Route::post('/{application}/documents', [ApplicationController::class, 'uploadDocument']);
        Route::delete('/{application}/documents/{document}', [ApplicationController::class, 'deleteDocument']);
        
        // Screening (Validator only)
        Route::middleware('role:validator,admin')->group(function () {
            Route::post('/{application}/screening/approve', [ApplicationController::class, 'approveScreening']);
            Route::post('/{application}/screening/reject', [ApplicationController::class, 'rejectScreening']);
            Route::post('/{application}/documents/{document}/verify', [ApplicationController::class, 'verifyDocument']);
        });
    });

    // Audits
    Route::prefix('audits')->group(function () {
        Route::get('/', [AuditController::class, 'index']);
        Route::post('/', [AuditController::class, 'store'])->middleware('role:validator,admin');
        Route::get('/{audit}', [AuditController::class, 'show']);
        Route::patch('/{audit}', [AuditController::class, 'update'])->middleware('role:auditor,admin');
        Route::post('/{audit}/result', [AuditController::class, 'submitResult'])->middleware('role:auditor,admin');
    });

    // Invoices
    Route::prefix('invoices')->group(function () {
        Route::get('/', [PaymentController::class, 'index']);
        Route::post('/{application}/generate', [PaymentController::class, 'generateInvoice'])->middleware('role:validator,admin');
        Route::get('/{invoice}', [PaymentController::class, 'show']);
        Route::post('/{invoice}/pay', [PaymentController::class, 'processPayment']);
    });

    // Payments (Webhook)
    Route::prefix('payments')->group(function () {
        Route::post('/midtrans/webhook', [PaymentController::class, 'midtransWebhook']);
        Route::get('/{payment}', [PaymentController::class, 'show'])->middleware('role:admin');
    });

    // Certificates
    Route::prefix('certificates')->group(function () {
        Route::get('/', [CertificateController::class, 'index']);
        Route::post('/{application}/generate', [CertificateController::class, 'generate'])->middleware('role:admin');
        Route::get('/{serial}/download', [CertificateController::class, 'download']);
        Route::patch('/{certificate}/revoke', [CertificateController::class, 'revoke'])->middleware('role:admin');
        Route::patch('/{certificate}/reactivate', [CertificateController::class, 'reactivate'])->middleware('role:admin');
    });

    // Admin routes
    Route::middleware('role:admin')->prefix('admin')->group(function () {
        Route::get('/dashboard', [DashboardController::class, 'index']);
        Route::get('/stats', [DashboardController::class, 'stats']);
        Route::get('/users', [UserController::class, 'index']);
        Route::post('/users', [UserController::class, 'store']);
        Route::patch('/users/{user}', [UserController::class, 'update']);
        Route::delete('/users/{user}', [UserController::class, 'destroy']);
    });
});

// Fallback route
Route::fallback(function () {
    return response()->json([
        'success' => false,
        'message' => 'API endpoint not found',
    ], 404);
});