# Contributing to Arofahajj
## Guidelines for Contributors

---

## 🤝 Welcome to Arofahajj!

Thank you for your interest in contributing to Arofahajj, Indonesia's premier digital Hajj and Umrah ecosystem! This guide will help you get started with contributing to our project.

### Our Mission
We're building a comprehensive digital platform that serves millions of Indonesian pilgrims, connecting them with trusted travel agencies, certification bodies, and service providers while maintaining the highest standards of compliance and security.

---

## 📋 Table of Contents

1. [Getting Started](#getting-started)
2. [Development Setup](#development-setup)
3. [Code Standards](#code-standards)
4. [Pull Request Process](#pull-request-process)
5. [Testing Guidelines](#testing-guidelines)
6. [Documentation](#documentation)
7. [Community Guidelines](#community-guidelines)
8. [Recognition](#recognition)

---

## 🚀 Getting Started

### Prerequisites

Before you start contributing, make sure you have:

- **Node.js 18+** and **npm** or **yarn**
- **PHP 8.3+** and **Composer**
- **MySQL 8.0+** and **Redis**
- **Git** and **GitHub account**
- **Docker** (optional but recommended)

### Development Tools

We recommend using:
- **VS Code** with our recommended extensions
- **Postman** for API testing
- **MySQL Workbench** for database management
- **Redis Desktop Manager** for Redis management

---

## 🛠️ Development Setup

### 1. Fork and Clone

```bash
# Fork the repository on GitHub
# Clone your fork locally
git clone https://github.com/YOUR_USERNAME/arofahajj.git
cd arofahajj

# Add upstream remote
git remote add upstream https://github.com/arofahajj/arofahajj.git
```

### 2. Install Dependencies

```bash
# Install PHP dependencies
composer install

# Install Node.js dependencies
npm install

# Copy environment files
cp .env.example .env
cp .env.staging.example .env.staging
cp .env.production.example .env.production

# Generate application key
php artisan key:generate
```

### 3. Database Setup

```bash
# Create database
mysql -u root -p
CREATE DATABASE arofahajj_dev;

# Run migrations
php artisan migrate

# Seed database (optional)
php artisan db:seed
```

### 4. Start Development Servers

```bash
# Start Laravel backend
php artisan serve

# Start Next.js frontend (new terminal)
npm run dev

# Start Redis (if not running)
redis-server

# Start queue worker (new terminal)
php artisan queue:work
```

### 5. Verify Setup

Visit http://localhost:3000 to see the application running.

---

## 📝 Code Standards

### General Guidelines

- **Follow PSR-12** for PHP code
- **Use TypeScript** for all new JavaScript code
- **Write clean, readable, and maintainable code**
- **Add comments for complex logic**
- **Follow existing code patterns**

### PHP Standards

#### Naming Conventions
```php
// Classes: PascalCase
class PackageBookingService
{
    // Methods: camelCase
    public function calculateTotalPrice()
    {
        // Variables: camelCase
        $packagePrice = 1000000;
        
        // Constants: UPPER_SNAKE_CASE
        const MAX_BOOKING_DAYS = 365;
    }
}

// Files: kebab-case
// package-booking-service.php
```

#### Code Structure
```php
<?php

namespace App\Services;

use App\Models\Package;
use App\Models\Booking;
use Illuminate\Support\Facades\Log;

class PackageBookingService
{
    /**
     * Calculate total price for a package booking.
     *
     * @param Package $package
     * @param int $passengers
     * @return float
     */
    public function calculateTotalPrice(Package $package, int $passengers): float
    {
        $basePrice = $package->price;
        $total = $basePrice * $passengers;
        
        // Apply discounts if applicable
        if ($package->hasDiscount()) {
            $total = $this->applyDiscount($total, $package->discount);
        }
        
        return $total;
    }
    
    /**
     * Apply discount to total price.
     *
     * @param float $total
     * @param float $discount
     * @return float
     */
    private function applyDiscount(float $total, float $discount): float
    {
        return $total - ($total * $discount / 100);
    }
}
```

### TypeScript/JavaScript Standards

#### Naming Conventions
```typescript
// Interfaces: PascalCase
interface PackageBooking {
  id: string;
  packageId: string;
  totalPrice: number;
}

// Components: PascalCase
const PackageCard: React.FC<PackageCardProps> = ({ package }) => {
  // Variables: camelCase
  const [isLoading, setIsLoading] = useState(false);
  
  // Functions: camelCase
  const handleBooking = () => {
    // Implementation
  };
  
  return <div>{/* JSX */}</div>;
};

// Constants: UPPER_SNAKE_CASE
const MAX_PASSENGERS = 10;
```

#### Code Structure
```typescript
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Package } from '@/types/package';

interface PackageCardProps {
  package: Package;
  onBook: (packageId: string) => void;
}

export const PackageCard: React.FC<PackageCardProps> = ({ package, onBook }) => {
  const [isLoading, setIsLoading] = useState(false);
  
  useEffect(() => {
    // Component lifecycle logic
  }, [package.id]);
  
  const handleBook = async () => {
    setIsLoading(true);
    try {
      await onBook(package.id);
    } catch (error) {
      console.error('Booking failed:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{package.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600 mb-4">{package.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold">
            Rp {package.price.toLocaleString()}
          </span>
          <Button 
            onClick={handleBook}
            disabled={isLoading}
            className="bg-emerald-600 hover:bg-emerald-700"
          >
            {isLoading ? 'Memproses...' : 'Pesan Sekarang'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
```

### CSS/Tailwind Standards

```css
/* Use utility classes from Tailwind CSS */
/* Avoid custom CSS when possible */

/* If custom CSS is needed, use BEM methodology */
.package-card {
  @apply bg-white rounded-lg shadow-md p-6;
}

.package-card__title {
  @apply text-xl font-semibold mb-4;
}

.package-card__price {
  @apply text-2xl font-bold text-emerald-600;
}
```

---

## 🔄 Pull Request Process

### 1. Create a Branch

```bash
# Sync with upstream
git fetch upstream
git checkout main
git merge upstream/main

# Create feature branch
git checkout -b feature/your-feature-name

# Or for bug fixes
git checkout -b fix/issue-description
```

### 2. Make Changes

- **Follow code standards**
- **Write tests for new features**
- **Update documentation**
- **Commit frequently with clear messages**

### 3. Commit Guidelines

```bash
# Format: type(scope): description

# Features
git commit -m "feat(booking): add passenger validation"

# Bug fixes
git commit -m "fix(auth): resolve login validation issue"

# Documentation
git commit -m "docs(api): update authentication endpoints"

# Styles
git commit -m "style(components): fix button alignment"

# Refactoring
git commit -m "refactor(services): simplify payment logic"

# Tests
git commit -m "test(booking): add integration tests"

# Chores
git commit -m "chore(deps): update laravel to v11"
```

### 4. Test Your Changes

```bash
# Run PHP tests
php artisan test

# Run JavaScript tests
npm test

# Check code style
npm run lint
composer lint

# Run type checking
npm run type-check
```

### 5. Submit Pull Request

1. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

2. **Create Pull Request on GitHub**
   - Use clear title and description
   - Link to related issues
   - Add screenshots for UI changes
   - Include testing instructions

3. **Fill PR Template**
   ```markdown
   ## Description
   Brief description of changes
   
   ## Type of Change
   - [ ] Bug fix
   - [ ] New feature
   - [ ] Breaking change
   - [ ] Documentation update
   
   ## Testing
   - [ ] Unit tests pass
   - [ ] Integration tests pass
   - [ ] Manual testing completed
   
   ## Checklist
   - [ ] Code follows standards
   - [ ] Self-review completed
   - [ ] Documentation updated
   - [ ] Tests added/updated
   ```

---

## 🧪 Testing Guidelines

### Test Coverage Requirements

- **New Features**: Minimum 90% test coverage
- **Bug Fixes**: Tests for the specific bug
- **Critical Code**: 100% test coverage

### Types of Tests

#### Unit Tests (PHP)
```php
// tests/Unit/PackageBookingServiceTest.php
namespace Tests\Unit;

use Tests\TestCase;
use App\Services\PackageBookingService;
use App\Models\Package;

class PackageBookingServiceTest extends TestCase
{
    private PackageBookingService $service;
    
    protected function setUp(): void
    {
        parent::setUp();
        $this->service = new PackageBookingService();
    }
    
    public function test_calculate_total_price_correctly()
    {
        $package = Package::factory()->create([
            'price' => 1000000,
            'discount' => 10
        ]);
        
        $total = $this->service->calculateTotalPrice($package, 2);
        
        $this->assertEquals(1800000, $total); // (1000000 * 2) - 10%
    }
    
    public function test_calculate_total_price_with_no_discount()
    {
        $package = Package::factory()->create([
            'price' => 1000000,
            'discount' => 0
        ]);
        
        $total = $this->service->calculateTotalPrice($package, 2);
        
        $this->assertEquals(2000000, $total);
    }
}
```

#### Feature Tests (PHP)
```php
// tests/Feature/BookingTest.php
namespace Tests\Feature;

use Tests\TestCase;
use App\Models\User;
use App\Models\Package;

class BookingTest extends TestCase
{
    public function test_user_can_book_package()
    {
        $user = User::factory()->create();
        $package = Package::factory()->create();
        
        $response = $this->actingAs($user)
            ->post('/api/bookings', [
                'package_id' => $package->uuid,
                'departure_date' => '2024-12-01',
                'passengers' => [
                    [
                        'name' => 'Test User',
                        'passport_number' => 'A12345678'
                    ]
                ]
            ]);
        
        $response->assertStatus(201);
        $this->assertDatabaseHas('bookings', [
            'user_id' => $user->id,
            'package_id' => $package->id
        ]);
    }
}
```

#### Component Tests (TypeScript)
```typescript
// src/components/__tests__/PackageCard.test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { PackageCard } from '../PackageCard';
import { Package } from '@/types/package';

const mockPackage: Package = {
  id: '1',
  title: 'Test Package',
  description: 'Test Description',
  price: 1000000,
  currency: 'IDR',
  category: 'umrah',
  duration_days: 10,
  quota: 50,
  quota_booked: 0,
  vendor: {
    id: '1',
    name: 'Test Vendor',
    rating: 4.5,
    reviews_count: 100
  }
};

describe('PackageCard', () => {
  it('renders package information correctly', () => {
    const mockOnBook = jest.fn();
    
    render(<PackageCard package={mockPackage} onBook={mockOnBook} />);
    
    expect(screen.getByText('Test Package')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
    expect(screen.getByText('Rp 1,000,000')).toBeInTheDocument();
  });
  
  it('calls onBook when book button is clicked', async () => {
    const mockOnBook = jest.fn();
    
    render(<PackageCard package={mockPackage} onBook={mockOnBook} />);
    
    const bookButton = screen.getByRole('button', { name: /pesan/i });
    fireEvent.click(bookButton);
    
    await waitFor(() => {
      expect(mockOnBook).toHaveBeenCalledWith('1');
    });
  });
});
```

### Running Tests

```bash
# Run all tests
php artisan test

# Run specific test file
php artisan test tests/Unit/PackageBookingServiceTest.php

# Run tests with coverage
php artisan test --coverage

# Run JavaScript tests
npm test

# Run specific test file
npm test PackageCard.test.tsx

# Run tests with coverage
npm test -- --coverage
```

---

## 📚 Documentation

### Types of Documentation

#### Code Documentation
- **PHPDoc** for all PHP classes and methods
- **JSDoc** for all TypeScript functions and components
- **Inline comments** for complex logic

#### API Documentation
- **OpenAPI/Swagger** specifications
- **Endpoint descriptions**
- **Request/response examples**
- **Authentication requirements**

#### User Documentation
- **User guides** for different user types
- **FAQ sections**
- **Troubleshooting guides**
- **Video tutorials** (when applicable)

### Documentation Standards

#### PHPDoc Example
```php
/**
 * Calculate total price for a package booking.
 *
 * @param Package $package The package to book
 * @param int $passengers Number of passengers
 * @param array $addOns Optional add-ons
 * @return float Total price including discounts
 * 
 * @throws InvalidArgumentException When passengers count is invalid
 * 
 * @example
 * $total = $service->calculateTotalPrice($package, 2, ['insurance']);
 */
public function calculateTotalPrice(Package $package, int $passengers, array $addOns = []): float
{
    // Implementation
}
```

#### JSDoc Example
```typescript
/**
 * Package card component for displaying travel packages.
 * 
 * @component
 * @example
 * ```tsx
 * <PackageCard 
 *   package={packageData} 
 *   onBook={handleBooking} 
 * />
 * ```
 */
export const PackageCard: React.FC<PackageCardProps> = ({ 
  package, 
  onBook 
}) => {
  // Implementation
};
```

### Updating Documentation

When making changes:
- **Update relevant documentation** immediately
- **Add new API endpoints** to API docs
- **Include breaking changes** in changelog
- **Update user guides** for UI changes

---

## 👥 Community Guidelines

### Our Code of Conduct

We are committed to providing a welcoming and inclusive environment for everyone. Please:

- **Be respectful** and considerate
- **Use inclusive language**
- **Focus on constructive feedback**
- **Help others learn and grow**
- **Report inappropriate behavior**

### Communication Channels

#### GitHub
- **Issues**: Bug reports and feature requests
- **Discussions**: General questions and ideas
- **Pull Requests**: Code contributions

#### Community
- **Discord/Slack**: Real-time discussions
- **Forums**: In-depth conversations
- **Social Media**: Updates and announcements

### Getting Help

- **Read documentation** first
- **Search existing issues** before creating new ones
- **Ask questions** in discussions
- **Contact maintainers** for urgent matters

---

## 🏆 Recognition

### Contributor Recognition

We value all contributions and recognize contributors through:

- **Contributor list** in README
- **Release notes** mentioning contributors
- **Annual awards** for outstanding contributors
- **Special badges** for long-term contributors
- **Speaking opportunities** at events

### Types of Contributions

We welcome contributions in many forms:

#### Code Contributions
- **New features**
- **Bug fixes**
- **Performance improvements**
- **Security enhancements**
- **Refactoring**

#### Non-Code Contributions
- **Documentation**
- **Translations**
- **Design improvements**
- **Bug reports**
- **Feature suggestions**
- **Community support**
- **Testing and feedback**

### How to Get Started

1. **Start small** with documentation or bug fixes
2. **Join discussions** to understand the project
3. **Look for "good first issues"** on GitHub
4. **Ask questions** if you need help
5. **Be patient** with the review process

---

## 🚀 Release Process

### Version Management

We follow [Semantic Versioning](https://semver.org/):
- **Major**: Breaking changes
- **Minor**: New features (backward compatible)
- **Patch**: Bug fixes (backward compatible)

### Release Schedule

- **Major releases**: Every 6 months
- **Minor releases**: Monthly
- **Patch releases**: As needed

### Release Checklist

Before releasing:
- [ ] All tests pass
- [ ] Documentation updated
- [ ] Changelog updated
- [ ] Security review completed
- [ ] Performance testing done
- [ ] Migration scripts tested

---

## 🛡️ Security

### Reporting Security Issues

If you discover a security vulnerability:
- **Do not open a public issue**
- **Email security@arofahajj.com**
- **Include detailed information**
- **Wait for our response**
- **Follow responsible disclosure**

### Security Best Practices

- **Keep dependencies updated**
- **Follow secure coding practices**
- **Review code for vulnerabilities**
- **Use security tools**
- **Participate in security audits**

---

## 📊 Project Metrics

### Contribution Statistics

We track:
- **Number of contributors**
- **Types of contributions**
- **Code quality metrics**
- **Test coverage**
- **Documentation completeness**

### Quality Metrics

- **Code coverage**: Target 90%+
- **Performance**: Load time < 2 seconds
- **Security**: Zero critical vulnerabilities
- **Documentation**: 100% API coverage

---

## 🎯 Roadmap

### Current Focus

- **Core platform stability**
- **User experience improvements**
- **Mobile app development**
- **Advanced features**

### Future Plans

- **AI integration**
- **Global expansion**
- **New service offerings**
- **Community features**

---

## 📞 Contact

### Maintainers

- **Tech Lead**: tech.lead@arofahajj.com
- **Community Manager**: community@arofahajj.com
- **Security Team**: security@arofahajj.com

### Support

- **Documentation**: https://docs.arofahajj.com
- **Discussions**: https://github.com/arofahajj/arofahajj/discussions
- **Issues**: https://github.com/arofahajj/arofahajj/issues

---

## 🙏 Thank You

Thank you for considering contributing to Arofahajj! Your contributions help us serve millions of Indonesian pilgrims and make their sacred journey more accessible and memorable.

Together, we're building the future of digital pilgrimage in Indonesia. 🕋✨

---

*Last Updated: October 18, 2024*
*Version: 1.0.0*
*Maintainers: Arofahajj Development Team*