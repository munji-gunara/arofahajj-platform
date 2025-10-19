<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title', 'Arofahajj Certify Admin') - Portal Sertifikasi Digital</title>
    
    <!-- Materio Admin CSS -->
    <link rel="stylesheet" href="{{ asset('css/admin/materio.css') }}">
    <link rel="stylesheet" href="{{ asset('css/admin/custom.css') }}">
    
    <!-- Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    
    <!-- Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    
    @stack('styles')
</head>
<body class="vertical-layout vertical-menu-modern menu-expanded navbar-floating footer-static" data-open="click" data-menu="vertical-menu-modern" data-col="">
    
    <!-- BEGIN: Header-->
    <nav class="header-navbar navbar navbar-expand-lg navbar navbar-fixed navbar-shadow navbar-brand-center">
        <div class="navbar-container d-flex content">
            <div class="bookmark-wrapper d-flex align-items-center">
                <ul class="nav navbar-nav d-xl-none">
                    <li class="nav-item">
                        <a class="nav-link menu-toggle" href="#">
                            <i class="ficon" data-feather="menu"></i>
                        </a>
                    </li>
                </ul>
                <ul class="nav navbar-nav bookmark-icons">
                    <li class="nav-item d-none d-lg-block">
                        <a class="nav-link" href="{{ route('filament.pages.dashboard') }}" data-bs-toggle="tooltip" data-bs-placement="bottom" title="Dashboard">
                            <i class="ficon" data-feather="home"></i>
                        </a>
                    </li>
                </ul>
            </div>
            
            <ul class="nav navbar-nav align-items-center ms-auto">
                <li class="nav-item dropdown dropdown-notification me-25">
                    <a class="nav-link" href="#" data-bs-toggle="dropdown">
                        <i class="ficon" data-feather="bell"></i>
                        <span class="badge badge-pill badge-danger badge-up">5</span>
                    </a>
                    <ul class="dropdown-menu dropdown-menu-media dropdown-menu-end">
                        <li class="dropdown-menu-header">
                            <div class="dropdown-header d-flex">
                                <h4 class="notification-title mb-0 me-auto">Notifikasi</h4>
                                <span class="badge badge-pill badge-light-danger">5 Baru</span>
                            </div>
                        </li>
                        <li class="scrollable-container media-list">
                            <a class="d-flex" href="#">
                                <div class="list-item d-flex align-items-start">
                                    <div class="me-1">
                                        <div class="avatar">
                                            <img src="{{ asset('images/admin/avatars/1-small.png') }}" alt="avatar" width="32" height="32">
                                        </div>
                                    </div>
                                    <div class="list-item-body flex-grow-1">
                                        <p class="media-heading">
                                            <span class="fw-bolder">Congratulation Sam 🎉</span>winner!
                                        </p>
                                        <small class="notification-text"> Won the monthly best seller badge</small>
                                    </div>
                                </div>
                            </a>
                        </li>
                        <li class="dropdown-menu-footer">
                            <a class="btn btn-primary w-100" href="#">Lihat Semua Notifikasi</a>
                        </li>
                    </ul>
                </li>
                
                <li class="nav-item dropdown dropdown-user">
                    <a class="nav-link dropdown-toggle dropdown-user-link" id="dropdown-user" href="#" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                        <div class="user-nav d-sm-flex d-none">
                            <span class="user-name fw-bolder">{{ Auth::user()->name }}</span>
                            <span class="user-status">{{ ucfirst(Auth::user()->roles->first()->name ?? 'User') }}</span>
                        </div>
                        <span class="avatar">
                            <img class="round" src="{{ Auth::user()->avatar_url ?? asset('images/admin/avatars/1-small.png') }}" alt="avatar" height="40" width="40">
                            <span class="avatar-status-online"></span>
                        </span>
                    </a>
                    <div class="dropdown-menu dropdown-menu-end" aria-labelledby="dropdown-user">
                        <a class="dropdown-item" href="{{ route('filament.pages.profile') }}">
                            <i class="me-50" data-feather="user"></i> Profile
                        </a>
                        <a class="dropdown-item" href="{{ route('filament.pages.settings') }}">
                            <i class="me-50" data-feather="settings"></i> Settings
                        </a>
                        <div class="dropdown-divider"></div>
                        <a class="dropdown-item" href="{{ route('logout') }}" onclick="event.preventDefault(); document.getElementById('logout-form').submit();">
                            <i class="me-50" data-feather="power"></i> Logout
                        </a>
                        <form id="logout-form" action="{{ route('logout') }}" method="POST" style="display: none;">
                            @csrf
                        </form>
                    </div>
                </li>
            </ul>
        </div>
    </nav>
    <!-- END: Header-->

    <!-- BEGIN: Main Menu-->
    <div class="main-menu menu-fixed menu-light menu-accordion menu-shadow" data-scroll-to-active="true">
        <div class="navbar-header">
            <ul class="nav navbar-nav flex-row">
                <li class="nav-item me-auto">
                    <a class="navbar-brand" href="{{ route('filament.pages.dashboard') }}">
                        <span class="brand-logo">
                            <img src="{{ asset('images/admin/logo.png') }}" alt="Arofahajj" height="24">
                        </span>
                        <h2 class="brand-text">Arofahajj</h2>
                    </a>
                </li>
                <li class="nav-item nav-toggle">
                    <a class="nav-link modern-nav-toggle pe-0" data-bs-toggle="collapse">
                        <i class="d-block d-xl-none text-primary toggle-icon font-medium-4" data-feather="x"></i>
                        <i class="d-none d-xl-block collapse-toggle-icon font-medium-4  text-primary" data-feather="disc"></i>
                    </a>
                </li>
            </ul>
        </div>
        <div class="shadow-bottom"></div>
        <ul class="main-menu-content ps ps--active-y" data-ps="id">
            <!-- Dashboard -->
            <li class="nav-item">
                <a class="d-flex align-items-center" href="{{ route('filament.pages.dashboard') }}">
                    <i data-feather="home"></i>
                    <span class="menu-title text-truncate" data-i18n="Dashboard">Dashboard</span>
                </a>
            </li>
            
            <!-- Applications -->
            <li class="nav-item">
                <a class="d-flex align-items-center" href="#">
                    <i data-feather="file-text"></i>
                    <span class="menu-title text-truncate" data-i18n="Applications">Aplikasi</span>
                </a>
                <ul class="menu-content">
                    <li>
                        <a class="d-flex align-items-center" href="{{ route('filament.resources.applications.index') }}">
                            <i data-feather="circle"></i>
                            <span class="menu-item text-truncate" data-i18n="All Applications">Semua Aplikasi</span>
                        </a>
                    </li>
                    <li>
                        <a class="d-flex align-items-center" href="{{ route('filament.resources.applications.create') }}">
                            <i data-feather="plus-circle"></i>
                            <span class="menu-item text-truncate" data-i18n="New Application">Aplikasi Baru</span>
                        </a>
                    </li>
                </ul>
            </li>
            
            <!-- Audits -->
            <li class="nav-item">
                <a class="d-flex align-items-center" href="#">
                    <i data-feather="check-square"></i>
                    <span class="menu-title text-truncate" data-i18n="Audits">Audit</span>
                </a>
                <ul class="menu-content">
                    <li>
                        <a class="d-flex align-items-center" href="{{ route('filament.resources.audits.index') }}">
                            <i data-feather="list"></i>
                            <span class="menu-item text-truncate" data-i18n="Audit List">Daftar Audit</span>
                        </a>
                    </li>
                    <li>
                        <a class="d-flex align-items-center" href="{{ route('filament.resources.audits.create') }}">
                            <i data-feather="calendar"></i>
                            <span class="menu-item text-truncate" data-i18n="Schedule Audit">Jadwalkan Audit</span>
                        </a>
                    </li>
                </ul>
            </li>
            
            <!-- Invoices -->
            <li class="nav-item">
                <a class="d-flex align-items-center" href="{{ route('filament.resources.invoices.index') }}">
                    <i data-feather="file-text"></i>
                    <span class="menu-title text-truncate" data-i18n="Invoices">Invoice</span>
                </a>
            </li>
            
            <!-- Certificates -->
            <li class="nav-item">
                <a class="d-flex align-items-center" href="#">
                    <i data-feather="award"></i>
                    <span class="menu-title text-truncate" data-i18n="Certificates">Sertifikat</span>
                </a>
                <ul class="menu-content">
                    <li>
                        <a class="d-flex align-items-center" href="{{ route('filament.resources.certificates.index') }}">
                            <i data-feather="list"></i>
                            <span class="menu-item text-truncate" data-i18n="Certificate List">Daftar Sertifikat</span>
                        </a>
                    </li>
                    <li>
                        <a class="d-flex align-items-center" href="{{ route('filament.pages.verify') }}">
                            <i data-feather="search"></i>
                            <span class="menu-item text-truncate" data-i18n="Verify Certificate">Verifikasi Sertifikat</span>
                        </a>
                    </li>
                </ul>
            </li>
            
            <!-- Users -->
            <li class="nav-item">
                <a class="d-flex align-items-center" href="{{ route('filament.resources.users.index') }}">
                    <i data-feather="users"></i>
                    <span class="menu-title text-truncate" data-i18n="Users">Pengguna</span>
                </a>
            </li>
            
            <!-- Reports -->
            <li class="nav-item">
                <a class="d-flex align-items-center" href="#">
                    <i data-feather="bar-chart-2"></i>
                    <span class="menu-title text-truncate" data-i18n="Reports">Laporan</span>
                </a>
                <ul class="menu-content">
                    <li>
                        <a class="d-flex align-items-center" href="{{ route('filament.pages.reports.applications') }}">
                            <i data-feather="file-text"></i>
                            <span class="menu-item text-truncate" data-i18n="Application Reports">Laporan Aplikasi</span>
                        </a>
                    </li>
                    <li>
                        <a class="d-flex align-items-center" href="{{ route('filament.pages.reports.certificates') }}">
                            <i data-feather="award"></i>
                            <span class="menu-item text-truncate" data-i18n="Certificate Reports">Laporan Sertifikat</span>
                        </a>
                    </li>
                </ul>
            </li>
            
            <!-- Settings -->
            <li class="nav-item">
                <a class="d-flex align-items-center" href="#">
                    <i data-feather="settings"></i>
                    <span class="menu-title text-truncate" data-i18n="Settings">Pengaturan</span>
                </a>
                <ul class="menu-content">
                    <li>
                        <a class="d-flex align-items-center" href="{{ route('filament.pages.settings.general') }}">
                            <i data-feather="sliders"></i>
                            <span class="menu-item text-truncate" data-i18n="General Settings">Pengaturan Umum</span>
                        </a>
                    </li>
                    <li>
                        <a class="d-flex align-items-center" href="{{ route('filament.pages.settings.email') }}">
                            <i data-feather="mail"></i>
                            <span class="menu-item text-truncate" data-i18n="Email Settings">Pengaturan Email</span>
                        </a>
                    </li>
                </ul>
            </li>
        </ul>
    </div>
    <!-- END: Main Menu-->

    <!-- BEGIN: Content-->
    <div class="app-content content">
        <div class="content-overlay"></div>
        <div class="header-navbar-shadow"></div>
        <div class="content-wrapper">
            <div class="content-header row">
                <div class="content-header-left col-md-9 col-12 mb-2">
                    <div class="row breadcrumbs-top">
                        <div class="col-12">
                            <h2 class="content-header-title float-start mb-0">@yield('page-title', 'Dashboard')</h2>
                            <div class="breadcrumb-wrapper">
                                <ol class="breadcrumb">
                                    <li class="breadcrumb-item">
                                        <a href="{{ route('filament.pages.dashboard') }}">Home</a>
                                    </li>
                                    @yield('breadcrumb')
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="content-header-right text-md-end col-md-3 col-12 d-md-block d-none">
                    <div class="mb-1 breadcrumb-right">
                        @yield('header-actions')
                    </div>
                </div>
            </div>
            
            <div class="content-body">
                @yield('content')
            </div>
        </div>
    </div>
    <!-- END: Content-->

    <!-- BEGIN: Footer-->
    <footer class="footer footer-static footer-light">
        <p class="clearfix mb-0">
            <span class="float-md-start d-block d-md-inline-block mt-25">
                COPYRIGHT &copy; {{ date('Y') }} 
                <a class="ms-25" href="https://arofahajj.com" target="_blank">Arofahajj</a>
                <span class="d-none d-sm-inline-block">, All rights Reserved</span>
            </span>
            <span class="float-md-end d-none d-md-block">
                Hand-crafted & Made with
                <i class="feather icon-heart text-danger"></i>
            </span>
        </p>
    </footer>
    <!-- END: Footer-->

    <!-- BEGIN: Vendor JS-->
    <script src="{{ asset('js/admin/vendors.min.js') }}"></script>
    <!-- BEGIN Vendor JS-->
    
    <!-- BEGIN: Page Vendor JS-->
    @stack('scripts')
    <!-- END: Page Vendor JS-->

    <!-- BEGIN: Theme JS-->
    <script src="{{ asset('js/admin/app-menu.js') }}"></script>
    <script src="{{ asset('js/admin/app.js') }}"></script>
    <!-- END: Theme JS-->

    <!-- Feather Icons -->
    <script src="https://unpkg.com/feather-icons"></script>
    <script>
        feather.replace();
    </script>
    
    @livewireScripts
</body>
</html>