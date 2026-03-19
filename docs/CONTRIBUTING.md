# Contributing to Test Boiler

Thank you for your interest in contributing to Test Boiler! This document provides guidelines and instructions for contributing.

## Code of Conduct

Please be respectful and constructive in all interactions. We aim to maintain a welcoming and inclusive environment.

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in the issues
2. Create a new issue with a clear title and description
3. Include steps to reproduce the bug
4. Add screenshots if applicable
5. Mention your browser and OS version

### Suggesting Enhancements

1. Check if the enhancement has already been suggested
2. Create a new issue with the "enhancement" label
3. Clearly describe the proposed feature
4. Explain why this enhancement would be useful

### Pull Requests

1. Fork the repository
2. Create a new branch for your feature (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run linting and formatting (`npm run validate`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## Development Guidelines

### Code Style

- Follow the existing code style
- Use meaningful variable and function names
- Comment complex logic
- Keep functions small and focused
- Use ES6+ features where appropriate

### HTML Guidelines

- Use semantic HTML5 elements
- Ensure accessibility (ARIA labels, alt text, etc.)
- Maintain proper document structure
- Validate HTML with htmlhint

### CSS Guidelines

- Follow BEM methodology for class naming
- Use CSS custom properties for theming
- Keep specificity low
- Mobile-first responsive design
- Validate CSS with stylelint

### JavaScript Guidelines

- Use ES6+ modules
- Write pure functions when possible
- Handle errors gracefully
- Add JSDoc comments for functions
- Validate JavaScript with ESLint

### Accessibility

- Ensure keyboard navigation works
- Add appropriate ARIA labels
- Test with screen readers
- Maintain sufficient color contrast
- Provide text alternatives for images

### Performance

- Optimize images before adding
- Minimize CSS and JavaScript
- Use lazy loading where appropriate
- Test performance with Lighthouse

## Testing

Before submitting a PR:

1. Test in multiple browsers (Chrome, Firefox, Safari, Edge)
2. Test on mobile devices
3. Verify accessibility with axe DevTools
4. Check console for errors
5. Run validation scripts

## Commit Messages

Write clear commit messages:

- Use present tense ("Add feature" not "Added feature")
- Use imperative mood ("Move cursor to..." not "Moves cursor to...")
- First line is a brief summary (50 chars or less)
- Add detailed description if needed

Examples:
```
Add mobile navigation toggle
Fix header z-index issue
Update README with new instructions
Refactor utility functions for better reusability
```

## Questions?

Feel free to open an issue with your question or reach out to the maintainers.

Thank you for contributing! 🎉
