<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Application;
use App\Models\ApplicationDocument;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

class ApplicationController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:sanctum');
    }

    public function index(Request $request): JsonResponse
    {
        $query = Application::with(['applicant', 'documents', 'audit', 'invoice', 'certificate'])
            ->where('applicant_id', Auth::id());

        // Filter by status
        if ($request->has('status')) {
            $query->byStatus($request->status);
        }

        // Filter by type
        if ($request->has('type')) {
            $query->byType($request->type);
        }

        // Search
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('type', 'like', "%{$search}%")
                    ->orWhere('notes', 'like', "%{$search}%");
            });
        }

        $applications = $query->orderBy('created_at', 'desc')
            ->paginate($request->get('per_page', 15));

        return response()->json([
            'success' => true,
            'data' => $applications,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'type' => ['required', Rule::in(['PPIU', 'PIHK', 'KBIHU', 'Pembimbing', 'Lainnya'])],
            'form_data' => 'required|array',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ], 422);
        }

        $application = Application::create([
            'applicant_id' => Auth::id(),
            'type' => $request->type,
            'form_data' => $request->form_data,
            'status' => 'draft',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Application created successfully',
            'data' => $application->load(['applicant', 'documents']),
        ], 201);
    }

    public function show(Application $application): JsonResponse
    {
        if ($application->applicant_id !== Auth::id() && !Auth::user()->hasAnyRole(['admin', 'validator', 'auditor'])) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        $application->load(['applicant', 'documents', 'audit', 'invoice', 'certificate']);

        return response()->json([
            'success' => true,
            'data' => $application,
        ]);
    }

    public function update(Request $request, Application $application): JsonResponse
    {
        if ($application->applicant_id !== Auth::id()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        if ($application->status !== 'draft') {
            return response()->json([
                'success' => false,
                'message' => 'Application cannot be updated in current status',
            ], 422);
        }

        $validator = Validator::make($request->all(), [
            'type' => ['sometimes', Rule::in(['PPIU', 'PIHK', 'KBIHU', 'Pembimbing', 'Lainnya'])],
            'form_data' => 'sometimes|array',
            'notes' => 'sometimes|string|max:1000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ], 422);
        }

        $application->update($request->only(['type', 'form_data', 'notes']));

        return response()->json([
            'success' => true,
            'message' => 'Application updated successfully',
            'data' => $application->load(['applicant', 'documents']),
        ]);
    }

    public function submit(Application $application): JsonResponse
    {
        if ($application->applicant_id !== Auth::id()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        if (!$application->canBeSubmitted()) {
            return response()->json([
                'success' => false,
                'message' => 'Application cannot be submitted. Please upload required documents.',
            ], 422);
        }

        $application->update([
            'status' => 'submitted',
            'submitted_at' => now(),
        ]);

        // Send notification to validators
        // TODO: Implement notification system

        return response()->json([
            'success' => true,
            'message' => 'Application submitted successfully',
            'data' => $application->load(['applicant', 'documents']),
        ]);
    }

    public function uploadDocument(Request $request, Application $application): JsonResponse
    {
        if ($application->applicant_id !== Auth::id()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        if ($application->status !== 'draft') {
            return response()->json([
                'success' => false,
                'message' => 'Documents cannot be uploaded in current status',
            ], 422);
        }

        $validator = Validator::make($request->all(), [
            'document' => 'required|file|max:10240|mimes:pdf,jpg,jpeg,png',
            'doc_type' => 'required|string|max:100',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ], 422);
        }

        $file = $request->file('document');
        $path = $file->store('documents', 'public');

        $document = ApplicationDocument::create([
            'application_id' => $application->id,
            'doc_type' => $request->doc_type,
            'original_name' => $file->getClientOriginalName(),
            'file_path' => $path,
            'mime_type' => $file->getMimeType(),
            'file_size' => $file->getSize(),
            'checksum' => hash('sha256', $file->getContent()),
            'status' => 'pending',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Document uploaded successfully',
            'data' => $document,
        ], 201);
    }

    public function deleteDocument(Application $application, ApplicationDocument $document): JsonResponse
    {
        if ($application->applicant_id !== Auth::id()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        if ($document->application_id !== $application->id) {
            return response()->json([
                'success' => false,
                'message' => 'Document not found',
            ], 404);
        }

        if ($application->status !== 'draft') {
            return response()->json([
                'success' => false,
                'message' => 'Document cannot be deleted in current status',
            ], 422);
        }

        // Delete file from storage
        Storage::disk('public')->delete($document->file_path);

        $document->delete();

        return response()->json([
            'success' => true,
            'message' => 'Document deleted successfully',
        ]);
    }
}