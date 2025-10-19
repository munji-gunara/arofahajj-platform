<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Certificate;
use App\Models\PublicVerification;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;

class VerifyController extends Controller
{
    public function verify(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'serial' => 'required|string|max:50',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid serial number',
                'errors' => $validator->errors(),
            ], 422);
        }

        $serial = $request->serial;
        $certificate = Certificate::with(['issuer', 'application'])
            ->bySerial($serial)
            ->first();

        if (!$certificate) {
            // Log verification attempt
            PublicVerification::create([
                'serial' => $serial,
                'status' => 'not_found',
                'result' => null,
                'requester_ip' => $request->ip(),
                'user_agent' => $request->userAgent(),
                'verified_at' => now(),
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Certificate not found',
                'data' => null,
            ], 404);
        }

        $verificationData = $certificate->getVerificationData();
        $status = $certificate->status;

        // Log successful verification
        PublicVerification::create([
            'serial' => $serial,
            'status' => $status,
            'result' => json_encode($verificationData),
            'requester_ip' => $request->ip(),
            'user_agent' => $request->userAgent(),
            'verified_at' => now(),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Certificate verified successfully',
            'data' => $verificationData,
        ]);
    }

    public function publicVerify(string $serial): JsonResponse
    {
        $certificate = Certificate::with(['issuer', 'application'])
            ->bySerial($serial)
            ->first();

        if (!$certificate) {
            return response()->json([
                'success' => false,
                'message' => 'Certificate not found',
                'data' => null,
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Certificate verified successfully',
            'data' => $certificate->getVerificationData(),
        ]);
    }

    public function batchVerify(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'serials' => 'required|array|max:50',
            'serials.*' => 'required|string|max:50',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ], 422);
        }

        $serials = $request->serials;
        $results = [];

        foreach ($serials as $serial) {
            $certificate = Certificate::bySerial($serial)->first();
            
            $results[$serial] = $certificate ? [
                'found' => true,
                'data' => $certificate->getVerificationData(),
            ] : [
                'found' => false,
                'data' => null,
            ];

            // Log verification attempt
            PublicVerification::create([
                'serial' => $serial,
                'status' => $certificate ? $certificate->status : 'not_found',
                'result' => $certificate ? json_encode($certificate->getVerificationData()) : null,
                'requester_ip' => $request->ip(),
                'user_agent' => $request->userAgent(),
                'verified_at' => now(),
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Batch verification completed',
            'data' => $results,
        ]);
    }

    public function verificationStats(): JsonResponse
    {
        $totalCertificates = Certificate::count();
        $validCertificates = Certificate::valid()->count();
        $expiredCertificates = Certificate::expired()->count();
        $revokedCertificates = Certificate::revoked()->count();

        $recentVerifications = PublicVerification::orderBy('verified_at', 'desc')
            ->limit(100)
            ->get()
            ->groupBy('status')
            ->map->count();

        return response()->json([
            'success' => true,
            'data' => [
                'certificates' => [
                    'total' => $totalCertificates,
                    'valid' => $validCertificates,
                    'expired' => $expiredCertificates,
                    'revoked' => $revokedCertificates,
                ],
                'recent_verifications' => $recentVerifications,
            ],
        ]);
    }
}