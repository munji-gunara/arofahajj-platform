<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Application extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'applicant_id',
        'type',
        'status',
        'form_data',
        'notes',
        'rejection_reason',
        'submitted_at',
        'approved_at',
        'rejected_at',
        'certified_at',
        'expires_at',
    ];

    protected $casts = [
        'form_data' => 'array',
        'submitted_at' => 'datetime',
        'approved_at' => 'datetime',
        'rejected_at' => 'datetime',
        'certified_at' => 'datetime',
        'expires_at' => 'datetime',
    ];

    protected $appends = [
        'status_label',
        'status_color',
    ];

    public function getStatusLabelAttribute(): string
    {
        return match ($this->status) {
            'draft' => 'Draft',
            'submitted' => 'Submitted',
            'screening' => 'Screening',
            'revision_required' => 'Revision Required',
            'audit_scheduled' => 'Audit Scheduled',
            'audited' => 'Audited',
            'approved' => 'Approved',
            'rejected' => 'Rejected',
            'invoiced' => 'Invoiced',
            'paid' => 'Paid',
            'certified' => 'Certified',
            'expired' => 'Expired',
            default => 'Unknown',
        };
    }

    public function getStatusColorAttribute(): string
    {
        return match ($this->status) {
            'draft' => 'secondary',
            'submitted' => 'primary',
            'screening' => 'info',
            'revision_required' => 'warning',
            'audit_scheduled' => 'info',
            'audited' => 'info',
            'approved' => 'success',
            'rejected' => 'danger',
            'invoiced' => 'warning',
            'paid' => 'success',
            'certified' => 'success',
            'expired' => 'secondary',
            default => 'secondary',
        };
    }

    public function applicant(): BelongsTo
    {
        return $this->belongsTo(User::class, 'applicant_id');
    }

    public function documents(): HasMany
    {
        return $this->hasMany(ApplicationDocument::class);
    }

    public function audit(): HasOne
    {
        return $this->hasOne(Audit::class);
    }

    public function invoice(): HasOne
    {
        return $this->hasOne(Invoice::class);
    }

    public function certificate(): HasOne
    {
        return $this->hasOne(Certificate::class);
    }

    public function payments()
    {
        return $this->hasManyThrough(Payment::class, Invoice::class);
    }

    public function scopeByStatus($query, $status)
    {
        return $query->where('status', $status);
    }

    public function scopeByType($query, $type)
    {
        return $query->where('type', $type);
    }

    public function scopeByApplicant($query, $applicantId)
    {
        return $query->where('applicant_id', $applicantId);
    }

    public function canBeSubmitted(): bool
    {
        return $this->status === 'draft' && $this->documents()->where('status', 'verified')->count() >= 3;
    }

    public function canBeApproved(): bool
    {
        return in_array($this->status, ['audited', 'approved']) && $this->audit && $this->audit->result === 'pass';
    }

    public function canBeInvoiced(): bool
    {
        return $this->status === 'approved';
    }

    public function canBeCertified(): bool
    {
        return $this->status === 'paid' && $this->invoice && $this->invoice->status === 'paid';
    }

    public function isExpired(): bool
    {
        return $this->expires_at && $this->expires_at->isPast();
    }

    public function getProgressPercentage(): int
    {
        $statusFlow = [
            'draft' => 10,
            'submitted' => 20,
            'screening' => 30,
            'audit_scheduled' => 40,
            'audited' => 50,
            'approved' => 60,
            'invoiced' => 70,
            'paid' => 80,
            'certified' => 100,
        ];

        return $statusFlow[$this->status] ?? 0;
    }
}