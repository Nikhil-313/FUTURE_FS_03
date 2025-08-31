# Contributing to Starbucks Coffee Shop

Thank you for your interest in contributing to the Starbucks Coffee Shop project! 🎉

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Process](#development-process)
- [Pull Request Process](#pull-request-process)
- [Issue Guidelines](#issue-guidelines)
- [Coding Standards](#coding-standards)
- [Testing](#testing)

## 📜 Code of Conduct

This project adheres to a code of conduct. By participating, you are expected to uphold this code.

### Our Standards

- **Be respectful** and inclusive
- **Be collaborative** and constructive
- **Focus on the best** for the community
- **Show empathy** towards other contributors

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Git for version control
- Code editor (VS Code recommended)

### Development Setup

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/starbucks-coffee-shop.git
   cd starbucks-coffee-shop
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment**
   ```bash
   cp .env.example .env.local
   # Update variables as needed
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

## 🔄 Development Process

### Branch Naming Convention

- `feature/description` - New features
- `fix/description` - Bug fixes
- `docs/description` - Documentation updates
- `refactor/description` - Code refactoring
- `test/description` - Test additions/updates

### Example Branch Names

```bash
git checkout -b feature/payment-integration
git checkout -b fix/mobile-navigation
git checkout -b docs/api-documentation
```

### Commit Message Format

Use conventional commits format:

```
type(scope): description

[optional body]

[optional footer]
```

#### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting, missing semicolons, etc.
- `refactor`: Code restructuring
- `test`: Adding tests
- `chore`: Maintenance tasks

#### Examples
```bash
feat(auth): add password reset functionality
fix(menu): resolve mobile layout issues
docs(readme): update installation instructions
```

## 🔀 Pull Request Process

### Before Submitting

1. ✅ **Run tests** and ensure they pass
2. ✅ **Run linting** and fix any issues
3. ✅ **Test responsiveness** on different devices
4. ✅ **Update documentation** if needed
5. ✅ **Add/update tests** for new functionality

### PR Checklist

- [ ] Code follows project conventions
- [ ] Tests pass locally
- [ ] Documentation updated
- [ ] No console errors
- [ ] Responsive design tested
- [ ] Accessibility considered
- [ ] Performance impact minimal

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Performance improvement
- [ ] Other (please describe)

## Testing
- [ ] Tested on desktop
- [ ] Tested on mobile
- [ ] Tested on tablet
- [ ] All tests pass

## Screenshots
If applicable, add screenshots

## Additional Notes
Any additional information
```

## 🐛 Issue Guidelines

### Before Creating an Issue

1. **Search existing issues** to avoid duplicates
2. **Check documentation** for solutions
3. **Reproduce the bug** consistently
4. **Gather relevant information**

### Issue Types

#### Bug Report Template
```markdown
**Describe the bug**
Clear description of the issue

**To Reproduce**
Steps to reproduce:
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What you expected to happen

**Screenshots**
If applicable, add screenshots

**Environment:**
- OS: [e.g. Windows, macOS]
- Browser: [e.g. Chrome, Safari]
- Version: [e.g. 22]
- Device: [e.g. Desktop, iPhone]
```

#### Feature Request Template
```markdown
**Feature Description**
Clear description of the feature

**Problem Statement**
What problem does this solve?

**Proposed Solution**
How would you like it to work?

**Alternatives Considered**
Other solutions you've considered

**Additional Context**
Any other context or screenshots
```

## 🎨 Coding Standards

### TypeScript Guidelines

```typescript
// Use interfaces for object types
interface User {
  id: string;
  email: string;
  name: string;
}

// Use type unions for specific values
type Theme = 'light' | 'dark';

// Use generic types appropriately
interface ApiResponse<T> {
  data: T;
  success: boolean;
}
```

### React Component Guidelines

```tsx
// Use function components with TypeScript
interface ComponentProps {
  title: string;
  optional?: boolean;
}

export function Component({ title, optional = false }: ComponentProps) {
  return (
    <div>
      <h1>{title}</h1>
      {optional && <p>Optional content</p>}
    </div>
  );
}
```

### CSS/Tailwind Guidelines

```tsx
// Use Tailwind classes appropriately
<div className="
  max-w-4xl mx-auto px-4 sm:px-6 lg:px-8
  py-8 sm:py-12 lg:py-16
  bg-white dark:bg-gray-900
">
  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
    Title
  </h1>
</div>
```

### File Organization

```
components/
├── ui/                  # Base UI components
├── auth/               # Authentication components
├── feature/            # Feature-specific components
└── shared/             # Shared components

hooks/
├── use-auth.ts         # Authentication hook
├── use-api.ts          # API hooks
└── use-local-storage.ts # Storage hooks
```

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Writing Tests

```tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { LoginForm } from './login-form';

describe('LoginForm', () => {
  test('renders login form', () => {
    render(<LoginForm />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  });

  test('submits form with valid data', async () => {
    const mockSubmit = jest.fn();
    render(<LoginForm onSubmit={mockSubmit} />);
    
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'test@example.com' }
    });
    
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));
    
    expect(mockSubmit).toHaveBeenCalledWith({
      email: 'test@example.com'
    });
  });
});
```

## 📚 Documentation

### Documentation Standards

- **README.md**: Project overview and setup
- **API.md**: API documentation and examples
- **Component docs**: JSDoc comments for components
- **Code comments**: Explain complex logic

### JSDoc Example

```tsx
/**
 * User authentication form component
 * @param onSubmit - Callback function called when form is submitted
 * @param loading - Whether the form is in loading state
 * @returns Rendered authentication form
 */
export function AuthForm({ onSubmit, loading = false }: AuthFormProps) {
  // Component implementation
}
```

## 🎯 Areas for Contribution

### High Priority
- [ ] Database migration to Supabase
- [ ] Payment integration
- [ ] Mobile responsiveness improvements
- [ ] Performance optimizations

### Medium Priority
- [ ] Additional tests
- [ ] Accessibility improvements
- [ ] SEO optimizations
- [ ] Analytics integration

### Low Priority
- [ ] Additional animations
- [ ] Theme customization
- [ ] Internationalization
- [ ] Admin dashboard

## 🆘 Getting Help

### Communication Channels
- **GitHub Issues**: Bug reports and feature requests
- **GitHub Discussions**: General questions and ideas
- **Discord/Slack**: Real-time chat (if available)

### Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://reactjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## 🙏 Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation

Thank you for contributing to making this project better! 🚀

---
**Contributing guidelines inspired by open source best practices**
