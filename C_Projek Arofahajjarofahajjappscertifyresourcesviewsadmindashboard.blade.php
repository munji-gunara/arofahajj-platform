@extends('admin.layouts.materio')

@section('title', 'Dashboard')

@section('page-title', 'Dashboard Sertifikasi')

@section('breadcrumb')
    <li class="breadcrumb-item active">Dashboard</li>
@endsection

@section('content')
<div class="row">
    <!-- Statistics Cards -->
    <div class="col-xl-3 col-md-6 col-12">
        <div class="card">
            <div class="card-body">
                <div class="d-flex align-items-center">
                    <div class="avatar bg-light-primary me-3">
                        <div class="avatar-content">
                            <i class="feather icon-file-text text-primary"></i>
                        </div>
                    </div>
                    <div class="flex-grow-1">
                        <h4 class="mb-1">{{ App\Models\Application::count() }}</h4>
                        <p class="card-text">Total Aplikasi</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <div class="col-xl-3 col-md-6 col-12">
        <div class="card">
            <div class="card-body">
                <div class="d-flex align-items-center">
                    <div class="avatar bg-light-success me-3">
                        <div class="avatar-content">
                            <i class="feather icon-check-circle text-success"></i>
                        </div>
                    </div>
                    <div class="flex-grow-1">
                        <h4 class="mb-1">{{ App\Models\Application::where('status', 'certified')->count() }}</h4>
                        <p class="card-text">Tersertifikasi</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <div class="col-xl-3 col-md-6 col-12">
        <div class="card">
            <div class="card-body">
                <div class="d-flex align-items-center">
                    <div class="avatar bg-light-warning me-3">
                        <div class="avatar-content">
                            <i class="feather icon-clock text-warning"></i>
                        </div>
                    </div>
                    <div class="flex-grow-1">
                        <h4 class="mb-1">{{ App\Models\Application::whereIn('status', ['screening', 'audit_scheduled', 'audited'])->count() }}</h4>
                        <p class="card-text">Dalam Proses</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <div class="col-xl-3 col-md-6 col-12">
        <div class="card">
            <div class="card-body">
                <div class="d-flex align-items-center">
                    <div class="avatar bg-light-danger me-3">
                        <div class="avatar-content">
                            <i class="feather icon-x-circle text-danger"></i>
                        </div>
                    </div>
                    <div class="flex-grow-1">
                        <h4 class="mb-1">{{ App\Models\Application::where('status', 'rejected')->count() }}</h4>
                        <p class="card-text">Ditolak</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<div class="row">
    <!-- Recent Applications -->
    <div class="col-xl-8 col-lg-7 col-md-12">
        <div class="card">
            <div class="card-header">
                <h4 class="card-title">Aplikasi Terbaru</h4>
                <a class="btn btn-primary btn-sm" href="{{ route('filament.resources.applications.index') }}">Lihat Semua</a>
            </div>
            <div class="card-body">
                <div class="table-responsive">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Pemohon</th>
                                <th>Jenis</th>
                                <th>Status</th>
                                <th>Tanggal</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            @php
                                $recentApplications = App\Models\Application::with('applicant')
                                    ->orderBy('created_at', 'desc')
                                    ->limit(10)
                                    ->get();
                            @endphp
                            
                            @forelse($recentApplications as $application)
                                <tr>
                                    <td>{{ $application->id }}</td>
                                    <td>{{ $application->applicant->name ?? '-' }}</td>
                                    <td>{{ $application->type }}</td>
                                    <td>
                                        <span class="badge badge-{{ $application->status_color }}">
                                            {{ $application->status_label }}
                                        </span>
                                    </td>
                                    <td>{{ $application->created_at->format('d/m/Y') }}</td>
                                    <td>
                                        <a href="{{ route('filament.resources.applications.edit', $application) }}" class="btn btn-sm btn-outline-primary">
                                            <i class="feather icon-eye"></i>
                                        </a>
                                    </td>
                                </tr>
                            @empty
                                <tr>
                                    <td colspan="6" class="text-center">Belum ada aplikasi</td>
                                </tr>
                            @endforelse
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Quick Actions -->
    <div class="col-xl-4 col-lg-5 col-md-12">
        <div class="card">
            <div class="card-header">
                <h4 class="card-title">Aksi Cepat</h4>
            </div>
            <div class="card-body">
                <div class="d-grid gap-2">
                    <a href="{{ route('filament.resources.applications.create') }}" class="btn btn-primary">
                        <i class="feather icon-plus me-1"></i> Aplikasi Baru
                    </a>
                    <a href="{{ route('filament.resources.audits.create') }}" class="btn btn-success">
                        <i class="feather icon-calendar me-1"></i> Jadwalkan Audit
                    </a>
                    <a href="{{ route('filament.resources.certificates.create') }}" class="btn btn-warning">
                        <i class="feather icon-award me-1"></i> Generate Sertifikat
                    </a>
                    <a href="{{ route('filament.pages.verify') }}" class="btn btn-info">
                        <i class="feather icon-search me-1"></i> Verifikasi Sertifikat
                    </a>
                </div>
            </div>
        </div>
        
        <!-- System Status -->
        <div class="card">
            <div class="card-header">
                <h4 class="card-title">Status Sistem</h4>
            </div>
            <div class="card-body">
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <span>Database</span>
                    <span class="badge bg-success">Online</span>
                </div>
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <span>Queue</span>
                    <span class="badge bg-success">Running</span>
                </div>
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <span>Storage</span>
                    <span class="badge bg-success">Available</span>
                </div>
                <div class="d-flex justify-content-between align-items-center">
                    <span>Midtrans</span>
                    <span class="badge bg-success">Connected</span>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Charts Section -->
<div class="row">
    <div class="col-12">
        <div class="card">
            <div class="card-header">
                <h4 class="card-title">Statistik Aplikasi</h4>
            </div>
            <div class="card-body">
                <div class="row">
                    <div class="col-md-6">
                        <canvas id="applicationStatusChart" height="300"></canvas>
                    </div>
                    <div class="col-md-6">
                        <canvas id="applicationTypeChart" height="300"></canvas>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection

@push('scripts')
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script>
    // Application Status Chart
    const statusCtx = document.getElementById('applicationStatusChart').getContext('2d');
    new Chart(statusCtx, {
        type: 'doughnut',
        data: {
            labels: ['Draft', 'Submitted', 'Screening', 'Audit', 'Approved', 'Rejected', 'Certified'],
            datasets: [{
                data: [
                    {{ App\Models\Application::where('status', 'draft')->count() }},
                    {{ App\Models\Application::where('status', 'submitted')->count() }},
                    {{ App\Models\Application::where('status', 'screening')->count() }},
                    {{ App\Models\Application::where('status', 'audit_scheduled')->count() + App\Models\Application::where('status', 'audited')->count() }},
                    {{ App\Models\Application::where('status', 'approved')->count() }},
                    {{ App\Models\Application::where('status', 'rejected')->count() }},
                    {{ App\Models\Application::where('status', 'certified')->count() }}
                ],
                backgroundColor: [
                    '#6c757d',
                    '#007bff',
                    '#ffc107',
                    '#17a2b8',
                    '#28a745',
                    '#dc3545',
                    '#20c997'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });

    // Application Type Chart
    const typeCtx = document.getElementById('applicationTypeChart').getContext('2d');
    new Chart(typeCtx, {
        type: 'bar',
        data: {
            labels: ['PPIU', 'PIHK', 'KBIHU', 'Pembimbing', 'Lainnya'],
            datasets: [{
                label: 'Jumlah Aplikasi',
                data: [
                    {{ App\Models\Application::where('type', 'PPIU')->count() }},
                    {{ App\Models\Application::where('type', 'PIHK')->count() }},
                    {{ App\Models\Application::where('type', 'KBIHU')->count() }},
                    {{ App\Models\Application::where('type', 'Pembimbing')->count() }},
                    {{ App\Models\Application::where('type', 'Lainnya')->count() }}
                ],
                backgroundColor: '#ed6e1b'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
</script>
@endpush