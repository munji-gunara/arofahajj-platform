<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Certificate extends Model
{
    use HasFactory;

    protected $fillable = [
        'application_id',
        'serial',
        'holder_name',
        'certificate_type',
        'description',
        'pdf_path',
        'qr_png_path',
        'status',
        'issued_at',
        'expires_at',
        'revoked_at',
        'revocation_reason',
        'issued_by',
    ];

    protected $casts = [
        'issued_at' => 'datetime',
        'expires_at' => 'datetime',
        'revoked_at' => 'datetime',
    ];

    protected $appends = [
        'is_valid',
        'status_label',
    ];

    public function getIsValidAttribute(): bool
    {
        return $this->status === 'active' && !$this->isExpired();
    }

    public function getStatusLabelAttribute(): string
    {
        return match ($this->status) {
            'active' => 'Valid',
            'expired' => 'Expired',
            'revoked' => 'Revoked',
            default => 'Unknown',
        };
    }

    public function application(): BelongsTo
    {
        return $this->belongsTo(Application::class);
    }

    public function issuer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'issued_by');
    }

    public function isExpired(): bool
    {
        return $this->expires_at && $this->expires_at->isPast();
    }

    public function isRevoked(): bool
    {
        return $this->status === 'revoked';
    }

    public function revoke(string $reason): void
    {
        $this->update([
            'status' => 'revoked',
            'revoked_at' => now(),
            'revocation_reason' => $reason,
        ]);
    }

    public function reactivate(): void
    {
        if (!$this->isExpired()) {
            $this->update([
                'status' => 'active',
                'revoked_at' => null,
                'revocation_reason' => null,
            ]);
        }
    }

    public function scopeValid($query)
    {
        return $query->where('status', 'active')
            ->where(function ($q) {
                $q->whereNull('expires_at')
                    ->orWhere('expires_at', '>', now());
            });
    }

    public function scopeExpired($query)
    {
        return $query->where('status', 'expired')
            ->orWhere(function ($q) {
                $q->where('status', 'active')
                    ->where('expires_at', '<=', now());
            });
    }

    public function scopeRevoked($query)
    {
        return $query->where('status', 'revoked');
    }

    public function scopeBySerial($query, string $serial)
    {
        return $query->where('serial', $serial);
    }

    public function scopeByHolder($query, string $holderName)
    {
        return $query->where('holder_name', 'like', "%{$holderName}%");
    }

    public function scopeByType($query, string $type)
    {
        return $query->where('certificate_type', $type);
    }

    public function getVerificationData(): array
    {
        return [
            'serial' => $this->serial,
            'holder_name' => $this->holder_name,
            'certificate_type' => $this->certificate_type,
            'status' => $this->status,
            'issued_at' => $this->issued_at->toISOString(),
            'expires_at' => $this->expires_at->toISOString(),
            'issued_by' => $this->issuer->name,
            'description' => $this->description,
        ];
    }

    public static function generateSerial(): string
    {
        $yearMonth = now()->format('Ym');
        $lastSerial = static::where('serial', 'like', "ARF-CER-{$yearMonth}-%")
            ->orderBy('serial', 'desc')
            ->value('serial');

        if ($lastSerial) {
            $lastNumber = (int) substr($lastSerial, -4);
            $newNumber = str_pad($lastNumber + 1, 4, '0', STR_PAD_LEFT);
        } else {
            $newNumber = '0001';
        }

        return "ARF-CER-{$yearMonth}-{$newNumber}";
    }
}