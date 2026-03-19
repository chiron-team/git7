# Contributing to Test Boiler

Thank you for your interest in contributing to Test Boiler! This document provides guidelines and instructions for contributing.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/test-boiler.git`
3. Create a new branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Test your changes thoroughly
6. Commit your changes: `git commit -m "Add your meaningful commit message"`
7. Push to your fork: `git push origin feature/your-feature-name`
8. Submit a pull request

## Development Guidelines

### Code Style

- Follow the existing code style and conventions
- Use meaningful variable and function names
- Add comments for complex logic
- Ensure your code passes all linters:
  ```bash
  npm run lint
  ```

### HTML Guidelines

- Use semantic HTML5 elements
- Include proper ARIA labels and roles
- Ensure all images have alt text
- Maintain proper heading hierarchy
- Test for accessibility compliance

### CSS Guidelines

- Follow BEM or semantic naming conventions
- Use CSS custom properties for theme values
- Write mobile-first responsive styles
- Avoid !important unless absolutely necessary
- Group related properties together

### JavaScript Guidelines

- Use ES6+ features
- Write pure functions when possible
- Handle errors gracefully
- Add JSDoc comments for functions
- Follow the Airbnb JavaScript Style Guide

## Testing

Before submitting a pull request:

1. Test in multiple browsers (Chrome, Firefox, Safari, Edge)
2. Test on different screen sizes and devices
3. Verify accessibility with screen readers
4. Run all linters and fix any issues
5. Ensure no console errors

## Commit Messages

Use clear and meaningful commit messages:

- Use the present tense ("Add feature" not "Added feature")
- Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters or less
- Reference issues and pull requests when relevant

Examples:
```
Add mobile navigation toggle functionality
Fix header z-index issue on mobile devices
Update README with deployment instructions
Refactor CSS grid layout for better responsiveness
```

## Pull Request Process

1. Ensure your code follows the project's style guidelines
2. Update documentation if needed (README, comments, etc.)
3. Add your changes to CHANGELOG.md under "Unreleased"
4. Ensure all tests pass and linters are satisfied
5. Request review from maintainers
6. Address any feedback or requested changes

## Reporting Bugs

When reporting bugs, include:

- Browser and version
- Operating system
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots if applicable
- Console errors if any

## Feature Requests

When suggesting features:

- Explain the problem your feature would solve
- Describe the proposed solution
- Consider alternative solutions
- Explain why this would be useful to most users

## Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inspiring community for all.

### Our Standards

- Be respectful and inclusive
- Be collaborative
- Be patient and friendly
- Be thoughtful and constructive
- Be professional

### Unacceptable Behavior

- Harassment or discrimination
- Trolling or insulting comments
- Personal or political attacks
- Publishing others' private information
- Other conduct inappropriate in a professional setting

## Questions?

Feel free to open an issue with your question or reach out to the maintainers.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
