# 🤝 SOP Kontribusi & Pengembangan Arofahajj

> Panduan lengkap untuk berkontribusi pada pengembangan platform Arofahajj

## 📋 Daftar Isi

- [🎯 Overview](#-overview)
- [👥 Tim & Peran](#-tim--peran)
- [🔄 Proses Pengembangan](#-proses-pengembangan)
- [📝 Standar Kode](#-standar-kode)
- [🧪 Testing](#-testing)
- [📋 Review Process](#-review-process)
- [🚀 Deployment](#-deployment)
- [📊 Monitoring & Maintenance](#-monitoring--maintenance)
- [📚 Resources](#-resources)

---

## 🎯 Overview

Dokumen ini mendefinisikan standar operasional prosedur (SOP) untuk pengembangan dan kontribusi pada platform Arofahajj. SOP ini berlaku untuk:

- **Internal Development Team** - Pengembang internal
- **External Contributors** - Kontributor eksternal
- **Partner Developers** - Developer dari partner
- **Freelance Developers** - Freelancer yang terlibat

### 🎯 Tujuan SOP

1. **Konsistensi** - Memastikan konsistensi kode dan proses
2. **Kualitas** - Menjaga kualitas kode dan performa
3. **Kolaborasi** - Memfasilitasi kolaborasi yang efektif
4. **Skalabilitas** - Mendukung pertumbuhan tim dan projek
5. **Compliance** - Memenuhi standar industri dan regulasi

---

## 👥 Tim & Peran

### 🏗️ Struktur Tim

```
┌─────────────────────────────────────────────────────────────┐
│                    Product Owner                            │
│                    (Head of Product)                        │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Tech Lead                                │
│                    (Lead Developer)                         │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                Development Teams                            │
├─────────────┬─────────────┬─────────────┬───────────────────┤
│   Backend   │  Frontend   │   Mobile    │   DevOps          │
│   Team      │   Team      │   Team      │   Team            │
└─────────────┴─────────────┴─────────────┴───────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                Support Teams                                │
├─────────────┬─────────────┬─────────────┬───────────────────┤
│     QA      │   Design    │  Product    │   Support         │
│    Team     │    Team     │   Team      │    Team           │
└─────────────┴─────────────┴─────────────┴───────────────────┘
```

### 👤 Definisi Peran

#### Product Owner
- **Responsibilities**: Product strategy, roadmap, prioritization
- **Authority**: Final decision on features and priorities
- **Reporting**: Reports to CEO/Board

#### Tech Lead
- **Responsibilities**: Technical architecture, code review, mentoring
- **Authority**: Technical decisions, team coordination
- **Reporting**: Reports to Product Owner

#### Senior Developer
- **Responsibilities**: Feature development, code review, mentoring
- **Authority**: Technical implementation decisions
- **Reporting**: Reports to Tech Lead

#### Developer
- **Responsibilities**: Feature development, bug fixes, testing
- **Authority**: Implementation decisions for assigned tasks
- **Reporting**: Reports to Senior Developer

#### Junior Developer
- **Responsibilities**: Bug fixes, small features, learning
- **Authority**: Implementation decisions for small tasks
- **Reporting**: Reports to Developer

#### QA Engineer
- **Responsibilities**: Test planning, test execution, quality assurance
- **Authority**: Quality gates, release approval
- **Reporting**: Reports to Tech Lead

#### DevOps Engineer
- **Responsibilities**: Infrastructure, deployment, monitoring
- **Authority**: Infrastructure decisions, deployment approval
- **Reporting**: Reports to Tech Lead

---

## 🔄 Proses Pengembangan

### 🔄 Development Lifecycle

```
Planning → Design → Development → Testing → Review → Deployment → Monitoring
    ↑                                                           ↓
    └────────────────────── Feedback Loop ←─────────────────────┘
```

### 📅 Sprint Planning

#### Frequency
- **Sprint Duration**: 2 weeks
- **Planning Meeting**: Every Monday 09:00 - 11:00
- **Retrospective**: Every Friday 16:00 - 17:00

#### Participants
- Product Owner
- Tech Lead
- Senior Developers
- QA Lead
- DevOps Lead

#### Agenda
1. **Review Previous Sprint**
   - Completed tasks
   - Blocked tasks
   - Lessons learned

2. **Backlog Grooming**
   - New feature requests
   - Bug reports
   - Technical debt

3. **Sprint Planning**
   - Task estimation
   - Resource allocation
   - Sprint goals

4. **Risk Assessment**
   - Technical risks
   - Resource risks
   - Timeline risks

### 📝 Task Management

#### Issue Types
- **Feature** - New functionality
- **Bug** - Defects and issues
- **Enhancement** - Improvements to existing features
- **Technical Debt** - Code quality improvements
- **Documentation** - Documentation updates

#### Issue Labels
```
Type: feature, bug, enhancement, tech-debt, docs
Priority: critical, high, medium, low
Status: todo, in-progress, review, testing, done
Team: backend, frontend, mobile, devops, qa
```

#### Issue Template

**Feature Request:**
```markdown
## 🎯 Feature Description
Brief description of the feature

## 🎨 User Story
As a [user type], I want to [action], so that [benefit]

## ✅ Acceptance Criteria
- [ ] Criteria 1
- [ ] Criteria 2
- [ ] Criteria 3

## 🔧 Technical Requirements
- API endpoints needed
- Database changes
- Frontend components
- Third-party integrations

## 📊 Success Metrics
- Performance metrics
- User engagement metrics
- Business impact

## 📅 Timeline
- Estimated effort: [story points]
- Target release: [version]
- Dependencies: [list]
```

**Bug Report:**
```markdown
## 🐛 Bug Description
Brief description of the bug

## 🔄 Steps to Reproduce
1. Go to...
2. Click on...
3. See error

## 🎯 Expected Behavior
What should happen

## 📱 Environment
- OS: [Windows/macOS/Linux]
- Browser: [Chrome/Firefox/Safari]
- Version: [x.x.x]
- User role: [jamaah/agent/admin]

## 📸 Screenshots
Add screenshots if applicable

## 📋 Additional Context
Any other relevant information
```

### 🌿 Branch Management

#### Branch Strategy
```
main                 # Production branch
├── develop          # Development branch
├── feature/*        # Feature branches
├── bugfix/*         # Bug fix branches
├── hotfix/*         # Hotfix branches
└── release/*        # Release branches
```

#### Branch Naming Conventions
```
feature/user-authentication
feature/payment-integration
bugfix/login-validation-error
hotfix/security-patch
release/v1.2.0
```

#### Branch Protection Rules
- **main**: Protected, requires PR and approval
- **develop**: Protected, requires PR and approval
- **feature/*: No direct push to main/develop
- **hotfix/*: Can be merged directly to main in emergencies

### 🔄 Git Workflow

#### 1. Create Feature Branch
```bash
# Update develop branch
git checkout develop
git pull origin develop

# Create feature branch
git checkout -b feature/user-authentication

# Push to remote
git push -u origin feature/user-authentication
```

#### 2. Development
```bash
# Make changes
git add .
git commit -m "feat: add user authentication endpoint"

# Push changes
git push origin feature/user-authentication
```

#### 3. Create Pull Request
```bash
# Create PR from feature to develop
# Use PR template (see below)
```

#### 4. Code Review
```bash
# Address review feedback
git add .
git commit -m "fix: address review feedback"
git push origin feature/user-authentication
```

#### 5. Merge
```bash
# After approval, merge to develop
# Delete feature branch
git branch -d feature/user-authentication
```

### 📋 Pull Request Template

```markdown
## 🎯 Description
Brief description of changes

## 🔄 Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## ✅ Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed
- [ ] Cross-browser testing completed

## 📸 Screenshots
Add screenshots if applicable

## 📋 Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] Tests added/updated
- [ ] Ready for QA

## 🔗 Related Issues
Closes #123
Related to #124
```

---

## 📝 Standar Kode

### 🐘 PHP Standards (PSR-12)

#### Code Style
```php
<?php
declare(strict_types=1);

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Collection;

final class UserService
{
    public function __construct(
        private readonly UserRepository $repository,
        private readonly EmailService $emailService
    ) {
    }

    public function getActiveUsers(): Collection
    {
        return $this->repository->findByStatus('active');
    }

    public function createUser(array $data): User
    {
        $this->validateUserData($data);
        
        $user = $this->repository->create($data);
        
        $this->emailService->sendWelcomeEmail($user);
        
        return $user;
    }

    private function validateUserData(array $data): void
    {
        // Validation logic
    }
}
```

#### Naming Conventions
```php
// Classes: PascalCase
class UserService {}
class PaymentGateway {}

// Methods: camelCase
public function getUserById() {}
public function processPayment() {}

// Variables: camelCase
$userId = 123;
$paymentAmount = 100.50;

// Constants: UPPER_SNAKE_CASE
const MAX_LOGIN_ATTEMPTS = 5;
const DEFAULT_TIMEOUT = 30;

// Files: PascalCase
UserService.php
PaymentGateway.php
```

#### Documentation Standards
```php
/**
 * Calculate user age based on birth date.
 *
 * @param DateTime $birthDate User's birth date
 * @return int Age in years
 * @throws InvalidArgumentException When birth date is in the future
 *
 * @example
 * $age = $userService->calculateAge(new DateTime('1990-01-01'));
 * // Returns: 34
 */
public function calculateAge(DateTime $birthDate): int
{
    if ($birthDate > new DateTime()) {
        throw new InvalidArgumentException('Birth date cannot be in the future');
    }
    
    return $birthDate->diff(new DateTime())->y;
}
```

### ⚛️ JavaScript/TypeScript Standards

#### Code Style
```typescript
// Interface definitions
interface User {
    id: number;
    name: string;
    email: string;
    role: UserRole;
    createdAt: Date;
}

interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
}

// Enum definitions
enum UserRole {
    JAMAAH = 'jamaah',
    AGENT = 'agent',
    ADMIN = 'admin',
}

// Service class
class UserService {
    private readonly apiClient: ApiClient;

    constructor(apiClient: ApiClient) {
        this.apiClient = apiClient;
    }

    async getUserById(id: number): Promise<User> {
        const response = await this.apiClient.get<ApiResponse<User>>(`/users/${id}`);
        
        if (!response.data.success) {
            throw new Error(response.data.message || 'Failed to fetch user');
        }
        
        return response.data.data;
    }

    async createUser(userData: CreateUserRequest): Promise<User> {
        const response = await this.apiClient.post<ApiResponse<User>>('/users', userData);
        
        return response.data.data;
    }
}
```

#### React Component Standards
```typescript
import React, { useState, useEffect } from 'react';
import { User } from '../types/user';
import { userService } from '../services/userService';

interface UserProfileProps {
    userId: number;
    onUpdate?: (user: User) => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({ 
    userId, 
    onUpdate 
}) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                setLoading(true);
                const userData = await userService.getUserById(userId);
                setUser(userData);
                setError(null);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to fetch user');
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [userId]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    if (!user) {
        return <div>User not found</div>;
    }

    return (
        <div className="user-profile">
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <span className={`role ${user.role}`}>
                {user.role}
            </span>
        </div>
    );
};
```

### 🗄️ Database Standards

#### Migration Standards
```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('packages', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();
            $table->foreignId('company_id')->constrained()->onDelete('cascade');
            $table->string('title');
            $table->text('description');
            $table->integer('duration_days');
            $table->decimal('price', 12, 2);
            $table->integer('quota_max');
            $table->integer('quota_booked')->default(0);
            $table->date('departure_date');
            $table->date('return_date');
            $table->enum('status', ['draft', 'published', 'sold_out', 'expired'])
                  ->default('draft');
            $table->boolean('featured')->default(false);
            $table->json('itinerary')->nullable();
            $table->json('facilities')->nullable();
            $table->timestamps();
            
            // Indexes
            $table->index(['status', 'departure_date']);
            $table->index('company_id');
            $table->fullText(['title', 'description']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('packages');
    }
};
```

#### Model Standards
```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Package extends Model
{
    use HasFactory;

    protected $fillable = [
        'uuid',
        'company_id',
        'title',
        'description',
        'duration_days',
        'price',
        'quota_max',
        'quota_booked',
        'departure_date',
        'return_date',
        'status',
        'featured',
        'itinerary',
        'facilities',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'departure_date' => 'date',
        'return_date' => 'date',
        'featured' => 'boolean',
        'itinerary' => 'array',
        'facilities' => 'array',
    ];

    protected $hidden = [
        'created_at',
        'updated_at',
    ];

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }

    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class);
    }

    public function getQuotaAvailableAttribute(): int
    {
        return $this->quota_max - $this->quota_booked;
    }

    public function isAvailable(): bool
    {
        return $this->status === 'published' 
            && $this->quota_available > 0 
            && $this->departure_date->isFuture();
    }
}
```

---

## 🧪 Testing

### 🎯 Testing Strategy

#### Test Pyramid
```
    E2E Tests (10%)
   ─────────────────
  Integration Tests (20%)
 ─────────────────────────
Unit Tests (70%)
```

#### Test Coverage Requirements
- **Unit Tests**: Minimum 80% coverage
- **Integration Tests**: Minimum 60% coverage
- **E2E Tests**: Critical user paths only

### 🧪 Unit Testing

#### PHP Unit Tests
```php
<?php

namespace Tests\Unit\Services;

use App\Models\User;
use App\Services\UserService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserServiceTest extends TestCase
{
    use RefreshDatabase;

    private UserService $userService;

    protected function setUp(): void
    {
        parent::setUp();
        $this->userService = app(UserService::class);
    }

    public function test_can_create_user(): void
    {
        // Arrange
        $userData = [
            'name' => 'John Doe',
            'email' => 'john@example.com',
            'password' => 'password123',
            'role' => 'jamaah',
        ];

        // Act
        $user = $this->userService->createUser($userData);

        // Assert
        $this->assertInstanceOf(User::class, $user);
        $this->assertEquals('John Doe', $user->name);
        $this->assertEquals('john@example.com', $user->email);
        $this->assertEquals('jamaah', $user->role);
        $this->assertDatabaseHas('users', [
            'email' => 'john@example.com',
        ]);
    }

    public function test_cannot_create_user_with_duplicate_email(): void
    {
        // Arrange
        User::factory()->create(['email' => 'john@example.com']);
        
        $userData = [
            'name' => 'John Doe',
            'email' => 'john@example.com',
            'password' => 'password123',
            'role' => 'jamaah',
        ];

        // Act & Assert
        $this->expectException(\Illuminate\Database\QueryException::class);
        $this->userService->createUser($userData);
    }

    /**
     * @dataProvider invalidEmailProvider
     */
    public function test_cannot_create_user_with_invalid_email(
        string $invalidEmail
    ): void {
        // Arrange
        $userData = [
            'name' => 'John Doe',
            'email' => $invalidEmail,
            'password' => 'password123',
            'role' => 'jamaah',
        ];

        // Act & Assert
        $this->expectException(\InvalidArgumentException::class);
        $this->userService->createUser($userData);
    }

    public static function invalidEmailProvider(): array
    {
        return [
            'invalid format' => ['invalid-email'],
            'missing domain' => ['user@'],
            'missing user' => ['@domain.com'],
            'spaces' => ['user @domain.com'],
        ];
    }
}
```

#### JavaScript Unit Tests
```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { UserProfile } from '../UserProfile';
import { userService } from '../services/userService';

// Mock the userService
jest.mock('../services/userService');
const mockedUserService = userService as jest.Mocked<typeof userService>;

const createTestQueryClient = () => new QueryClient({
    defaultOptions: {
        queries: { retry: false },
        mutations: { retry: false },
    },
});

describe('UserProfile', () => {
    let queryClient: QueryClient;

    beforeEach(() => {
        queryClient = createTestQueryClient();
        jest.clearAllMocks();
    });

    it('displays user information when loaded', async () => {
        // Arrange
        const mockUser = {
            id: 1,
            name: 'John Doe',
            email: 'john@example.com',
            role: 'jamaah',
        };

        mockedUserService.getUserById.mockResolvedValue(mockUser);

        // Act
        render(
            <QueryClientProvider client={queryClient}>
                <UserProfile userId={1} />
            </QueryClientProvider>
        );

        // Assert
        await waitFor(() => {
            expect(screen.getByText('John Doe')).toBeInTheDocument();
            expect(screen.getByText('john@example.com')).toBeInTheDocument();
            expect(screen.getByText('jamaah')).toBeInTheDocument();
        });
    });

    it('displays loading state initially', () => {
        // Arrange
        mockedUserService.getUserById.mockImplementation(() => new Promise(() => {}));

        // Act
        render(
            <QueryClientProvider client={queryClient}>
                <UserProfile userId={1} />
            </QueryClientProvider>
        );

        // Assert
        expect(screen.getByText('Loading...')).toBeInTheDocument();
    });

    it('displays error message when API fails', async () => {
        // Arrange
        mockedUserService.getUserById.mockRejectedValue(new Error('API Error'));

        // Act
        render(
            <QueryClientProvider client={queryClient}>
                <UserProfile userId={1} />
            </QueryClientProvider>
        );

        // Assert
        await waitFor(() => {
            expect(screen.getByText('Error: API Error')).toBeInTheDocument();
        });
    });

    it('calls onUpdate when user is updated', async () => {
        // Arrange
        const mockOnUpdate = jest.fn();
        const mockUser = {
            id: 1,
            name: 'John Doe',
            email: 'john@example.com',
            role: 'jamaah',
        };

        mockedUserService.getUserById.mockResolvedValue(mockUser);

        // Act
        render(
            <QueryClientProvider client={queryClient}>
                <UserProfile userId={1} onUpdate={mockOnUpdate} />
            </QueryClientProvider>
        );

        // Wait for component to load
        await waitFor(() => {
            expect(screen.getByText('John Doe')).toBeInTheDocument();
        });

        // Simulate user update
        const updatedUser = { ...mockUser, name: 'Jane Doe' };
        mockOnUpdate(updatedUser);

        // Assert
        expect(mockOnUpdate).toHaveBeenCalledWith(updatedUser);
    });
});
```

### 🔗 Integration Testing

#### API Integration Tests
```php
<?php

namespace Tests\Feature\Api;

use App\Models\User;
use App\Models\Package;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class PackageApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_can_get_packages_as_guest(): void
    {
        // Arrange
        Package::factory()->count(5)->create(['status' => 'published']);
        Package::factory()->count(2)->create(['status' => 'draft']);

        // Act
        $response = $this->getJson('/api/v1/packages');

        // Assert
        $response->assertStatus(200)
            ->assertJsonStructure([
                'success',
                'data' => [
                    '*' => [
                        'id',
                        'title',
                        'price',
                        'status',
                        'company',
                    ],
                ],
                'meta' => [
                    'current_page',
                    'per_page',
                    'total',
                ],
            ]);

        // Should only return published packages
        $this->assertCount(5, $response->json('data'));
    }

    public function test_can_create_package_as_agent(): void
    {
        // Arrange
        $agent = User::factory()->create(['role' => 'agent']);
        Sanctum::actingAs($agent);

        $packageData = [
            'title' => 'Test Package',
            'description' => 'Test Description',
            'duration_days' => 10,
            'price' => 15000000,
            'quota_max' => 50,
            'departure_date' => now()->addMonths(3)->toDateString(),
            'return_date' => now()->addMonths(3)->addDays(10)->toDateString(),
        ];

        // Act
        $response = $this->postJson('/api/v1/packages', $packageData);

        // Assert
        $response->assertStatus(201)
            ->assertJsonStructure([
                'success',
                'data' => [
                    'id',
                    'title',
                    'price',
                    'status',
                ],
            ]);

        $this->assertDatabaseHas('packages', [
            'title' => 'Test Package',
            'price' => 15000000,
        ]);
    }

    public function test_cannot_create_package_as_jamaah(): void
    {
        // Arrange
        $jamaah = User::factory()->create(['role' => 'jamaah']);
        Sanctum::actingAs($jamaah);

        $packageData = [
            'title' => 'Test Package',
            'description' => 'Test Description',
            'duration_days' => 10,
            'price' => 15000000,
        ];

        // Act
        $response = $this->postJson('/api/v1/packages', $packageData);

        // Assert
        $response->assertStatus(403)
            ->assertJson([
                'success' => false,
                'error' => [
                    'code' => 'FORBIDDEN',
                ],
            ]);
    }
}
```

### 🎭 E2E Testing

#### Cypress E2E Tests
```typescript
// cypress/e2e/user-journey.cy.ts
describe('User Booking Journey', () => {
    beforeEach(() => {
        // Login before each test
        cy.login('jamaah@example.com', 'password123');
    });

    it('should complete full booking flow', () => {
        // Step 1: Browse packages
        cy.visit('/packages');
        cy.get('[data-testid="package-card"]').first().click();

        // Step 2: View package details
        cy.url().should('include', '/packages/');
        cy.get('[data-testid="package-title"]').should('be.visible');
        cy.get('[data-testid="book-now-btn"]').click();

        // Step 3: Fill booking form
        cy.url().should('include', '/bookings/create');
        cy.get('[data-testid="participant-name"]').type('John Doe');
        cy.get('[data-testid="participant-email"]').type('john@example.com');
        cy.get('[data-testid="participant-phone"]').type('+628123456789');
        cy.get('[data-testid="participant-birth-date"]').type('1990-01-01');
        cy.get('[data-testid="participant-passport"]').type('A12345678');
        cy.get('[data-testid="continue-to-payment-btn"]').click();

        // Step 4: Payment
        cy.url().should('include', '/bookings/payment');
        cy.get('[data-testid="payment-method-midtrans"]').click();
        cy.get('[data-testid="pay-now-btn"]').click();

        // Step 5: Confirmation
        cy.url().should('include', '/bookings/confirmation');
        cy.get('[data-testid="booking-success-message"]').should('be.visible');
        cy.get('[data-testid="booking-code"]').should('contain.text', 'ARO-');
    });

    it('should display validation errors for invalid booking data', () => {
        cy.visit('/packages');
        cy.get('[data-testid="package-card"]').first().click();
        cy.get('[data-testid="book-now-btn"]').click();

        // Submit empty form
        cy.get('[data-testid="continue-to-payment-btn"]').click();

        // Check validation errors
        cy.get('[data-testid="error-name"]').should('be.visible');
        cy.get('[data-testid="error-email"]').should('be.visible');
        cy.get('[data-testid="error-phone"]').should('be.visible');
    });
});
```

---

## 📋 Review Process

### 👥 Code Review Guidelines

#### Reviewer Responsibilities
1. **Code Quality** - Ensure code follows standards
2. **Functionality** - Verify implementation meets requirements
3. **Performance** - Check for performance issues
4. **Security** - Identify security vulnerabilities
5. **Testing** - Ensure adequate test coverage

#### Review Checklist
```markdown
## 📋 Code Review Checklist

### 🎯 Functionality
- [ ] Implementation matches requirements
- [ ] Edge cases are handled
- [ ] Error handling is appropriate
- [ ] Business logic is correct

### 📝 Code Quality
- [ ] Code follows style guidelines
- [ ] Naming conventions are consistent
- [ ] Code is readable and maintainable
- [ ] Comments are clear and necessary

### 🧪 Testing
- [ ] Unit tests are included
- [ ] Test coverage is adequate
- [ ] Tests cover edge cases
- [ ] Tests are maintainable

### 🔒 Security
- [ ] Input validation is implemented
- [ ] SQL injection prevention
- [ ] XSS prevention
- [ ] Authentication/authorization is correct

### ⚡ Performance
- [ ] Database queries are optimized
- [ ] No N+1 queries
- [ ] Caching is used appropriately
- [ ] Memory usage is efficient

### 📚 Documentation
- [ ] API documentation is updated
- [ ] Code comments are clear
- [ ] README is updated if needed
- [ ] Changelog is updated
```

#### Review Process Flow
```
Developer creates PR → Auto checks pass → Reviewer assigned → Review → Feedback → Changes → Approval → Merge
```

#### Review Timeframes
- **Simple changes**: 24 hours
- **Complex features**: 48-72 hours
- **Urgent fixes**: 4-8 hours
- **Large refactors**: 1 week

### 🤝 Review Best Practices

#### For Reviewers
1. **Be Constructive** - Provide helpful, specific feedback
2. **Be Respectful** - Maintain professional tone
3. **Explain Why** - Explain reasoning behind suggestions
4. **Offer Solutions** - Suggest improvements, not just problems
5. **Be Timely** - Review promptly to avoid blocking

#### For Authors
1. **Self-Review** - Review your own code first
2. **Small PRs** - Keep pull requests focused and small
3. **Clear Description** - Explain what and why
4. **Respond Promptly** - Address feedback quickly
5. **Learn from Feedback** - Use reviews as learning opportunities

---

## 🚀 Deployment

### 🔄 Deployment Process

#### Deployment Environments
```
Development → Staging → Production
     ↓           ↓           ↓
  Every PR    Every PR    Main branch
```

#### Deployment Types
1. **Feature Deployment** - Individual features to staging
2. **Release Deployment** - Full release to production
3. **Hotfix Deployment** - Emergency fixes to production
4. **Rollback Deployment** - Revert problematic deployment

### 📋 Pre-Deployment Checklist

#### Automated Checks
- [ ] All tests pass
- [ ] Code coverage meets requirements
- [ ] Static analysis passes
- [ ] Security scan passes
- [ ] Build succeeds

#### Manual Checks
- [ ] Feature testing completed
- [ ] Cross-browser testing completed
- [ ] Performance testing completed
- [ ] Documentation updated
- [ ] Changelog updated

#### Deployment Approval
- [ ] Developer approval
- [ ] QA approval
- [ ] Tech Lead approval
- [ ] Product Owner approval (for production)

### 🚀 Deployment Steps

#### 1. Preparation
```bash
# Update main branch
git checkout main
git pull origin main

# Create release branch
git checkout -b release/v1.2.0

# Update version numbers
# Update changelog
# Run full test suite
npm test
```

#### 2. Build
```bash
# Build frontend
npm run build

# Build backend
composer install --no-dev --optimize-autoloader

# Run database migrations
php artisan migrate --force

# Clear cache
php artisan cache:clear
php artisan config:clear
```

#### 3. Deploy to Staging
```bash
# Deploy to staging
./scripts/deploy.sh staging

# Run smoke tests
./scripts/smoke-tests.sh staging

# Manual testing
# Test all critical features
# Test performance
```

#### 4. Deploy to Production
```bash
# Deploy to production
./scripts/deploy.sh production

# Run health checks
./scripts/health-check.sh

# Monitor deployment
# Check error rates
# Check performance metrics
```

#### 5. Post-Deployment
```bash
# Monitor for 30 minutes
# Check error logs
# Check performance metrics
# Notify team of successful deployment
```

### 🔄 Rollback Process

#### Automatic Rollback Triggers
- Error rate > 5%
- Response time > 2 seconds
- Health check failures
- Critical functionality broken

#### Manual Rollback Steps
```bash
# Identify problematic deployment
git log --oneline -10

# Rollback to previous commit
git revert <commit-hash>

# Deploy rollback
./scripts/deploy.sh production

# Verify rollback
./scripts/health-check.sh

# Notify team
```

---

## 📊 Monitoring & Maintenance

### 📈 Monitoring Metrics

#### Application Metrics
- **Response Time** - Average response time per endpoint
- **Error Rate** - Percentage of failed requests
- **Throughput** - Requests per second
- **Memory Usage** - Application memory consumption
- **CPU Usage** - Application CPU consumption

#### Business Metrics
- **User Registrations** - New user signups
- **Bookings** - Number of bookings
- **Revenue** - Total revenue generated
- **Conversion Rate** - Booking conversion rate
- **User Engagement** - Active users, session duration

#### Infrastructure Metrics
- **Server Load** - CPU, memory, disk usage
- **Database Performance** - Query times, connections
- **Cache Hit Rate** - Redis cache effectiveness
- **Network Latency** - Response times across network

### 🚨 Alerting

#### Alert Levels
1. **Critical** - Service down, data loss, security breach
2. **High** - Performance degradation, partial outage
3. **Medium** - Elevated error rates, slow performance
4. **Low** - Minor issues, warnings

#### Alert Channels
- **Slack** - #alerts channel for all alerts
- **Email** - Critical and high alerts
- **SMS** - Critical alerts only
- **PagerDuty** - On-call engineer for critical alerts

#### Alert Response
```markdown
## 🚨 Alert Response Procedure

### Critical Alerts (Immediate Response Required)
1. Acknowledge alert within 5 minutes
2. Assess impact and scope
3. Implement immediate fix if possible
4. Escalate to on-call engineer if needed
5. Communicate status to stakeholders

### High Alerts (Response within 15 minutes)
1. Acknowledge alert within 15 minutes
2. Investigate root cause
3. Implement fix within 1 hour
4. Monitor after fix

### Medium Alerts (Response within 1 hour)
1. Acknowledge alert within 1 hour
2. Schedule investigation
3. Implement fix within 24 hours

### Low Alerts (Response within 24 hours)
1. Review during business hours
2. Add to backlog if needed
3. Address in next sprint
```

### 📋 Maintenance Procedures

#### Daily Maintenance
- [ ] Check error logs
- [ ] Monitor performance metrics
- [ ] Review backup status
- [ ] Check security alerts

#### Weekly Maintenance
- [ ] Review system performance
- [ ] Update dependencies
- [ ] Clean up old logs
- [ ] Review capacity planning

#### Monthly Maintenance
- [ ] Security audit
- [ ] Performance optimization
- [ ] Database maintenance
- [ ] Documentation updates

#### Quarterly Maintenance
- [ ] Architecture review
- [ ] Technology stack review
- [ ] Security assessment
- [ ] Disaster recovery testing

---

## 📚 Resources

### 📖 Learning Resources

#### Documentation
- [Laravel Documentation](https://laravel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Docker Documentation](https://docs.docker.com)
- [AWS Documentation](https://docs.aws.amazon.com)

#### Best Practices
- [PHP Standards](https://www.php-fig.org/psr/)
- [JavaScript Standards](https://standardjs.com/)
- [Git Best Practices](https://github.com/aral/fork-it)
- [API Design Guide](https://restfulapi.net/)

#### Tools & Resources
- [Code Quality](https://phpstan.org/)
- [Testing](https://phpunit.de/)
- [Security](https://owasp.org/)
- [Performance](https://www.webpagetest.org/)

### 🛠️ Development Tools

#### IDE & Editors
- **PHPStorm** - PHP development
- **VS Code** - Frontend development
- **Sublime Text** - Quick edits

#### Debugging Tools
- **Xdebug** - PHP debugging
- **Chrome DevTools** - Frontend debugging
- **Postman** - API testing
- **Docker Desktop** - Container management

#### Monitoring Tools
- **Sentry** - Error tracking
- **Grafana** - Metrics visualization
- **ELK Stack** - Log aggregation
- **New Relic** - APM

### 📞 Support & Communication

#### Communication Channels
- **Slack** - Daily communication
- **Email** - Formal communication
- **GitHub** - Code collaboration
- **Jira** - Project management

#### Meeting Schedule
- **Daily Standup** - 09:00 AM (15 minutes)
- **Sprint Planning** - Monday 09:00 AM (2 hours)
- **Sprint Review** - Friday 14:00 PM (1 hour)
- **Retrospective** - Friday 16:00 PM (1 hour)
- **Monthly Tech Talk** - Last Friday of month (1 hour)

#### Escalation Process
1. **Team Lead** - First point of contact
2. **Tech Lead** - Technical issues
3. **Product Owner** - Product issues
4. **Management** - Strategic issues

---

*Dokumen SOP ini akan terus diperbarui seiring dengan perkembangan tim dan projek. Untuk saran atau perbaikan, silakan buat issue atau pull request.*