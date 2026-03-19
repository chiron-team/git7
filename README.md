# Test Boiler

A production-ready HTML boilerplate project with modern best practices.

## Features

- Clean, semantic HTML5 structure
- CSS with modern reset and custom properties
- Vanilla JavaScript with ES6+ modules
- Responsive design with mobile-first approach
- SEO optimized with meta tags
- Accessibility best practices (ARIA, semantic HTML)
- Performance optimized (lazy loading, efficient asset loading)
- Development tools (linting, formatting)

## Project Structure

```
.
├── index.html          # Main entry point
├── css/
│   ├── reset.css      # CSS reset for browser consistency
│   ├── variables.css  # CSS custom properties
│   └── styles.css     # Main stylesheet
├── js/
│   ├── main.js        # Main JavaScript entry point
│   └── utils.js       # Utility functions
├── assets/
│   ├── images/        # Image assets
│   └── fonts/         # Custom fonts
├── favicon.ico        # Favicon
└── docs/              # Documentation
```

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional but recommended)

### Running the Project

#### Option 1: Simple File Opening
Simply open `index.html` in your web browser.

#### Option 2: Using Python's Built-in Server
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then navigate to `http://localhost:8000`

#### Option 3: Using Node.js http-server
```bash
npx http-server -p 8000
```

#### Option 4: Using VS Code Live Server
Install the "Live Server" extension and click "Go Live" in the status bar.

## Development

### Code Style

This project uses:
- **Prettier** for code formatting
- **ESLint** for JavaScript linting
- **Stylelint** for CSS linting

Run linting:
```bash
npm run lint
```

Format code:
```bash
npm run format
```

### Best Practices

- Use semantic HTML5 elements
- Follow BEM methodology for CSS class naming
- Keep JavaScript modular and maintainable
- Ensure accessibility (WCAG 2.1 AA compliance)
- Optimize images and assets before adding
- Test across different browsers and devices

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## Performance

- Minimal CSS and JavaScript
- Optimized asset loading
- No external dependencies
- Fast initial page load

## License

MIT License - feel free to use this boilerplate for any project.

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request
