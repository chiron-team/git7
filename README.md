# Test Boiler

A production-ready HTML boilerplate project with modern best practices, accessibility features, and development tooling.

## Features

- Semantic HTML5 structure
- Mobile-first responsive design
- Accessibility (WCAG 2.1) compliant
- SEO optimized meta tags
- Modern CSS with CSS variables
- Performance optimized
- Cross-browser compatible
- Development tooling (linting, formatting)

## Project Structure

```
.
├── index.html          # Main HTML file
├── css/
│   ├── styles.css      # Main stylesheet
│   ├── reset.css       # CSS reset/normalize
│   └── variables.css   # CSS custom properties
├── js/
│   └── main.js         # Main JavaScript file
├── assets/
│   ├── images/         # Image files
│   └── fonts/          # Custom fonts
├── .editorconfig       # Editor configuration
├── .htmlhintrc         # HTML linting rules
├── .stylelintrc.json   # CSS linting rules
├── .gitignore          # Git ignore rules
├── package.json        # Node package configuration
└── README.md           # Project documentation
```

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code, Sublime Text, etc.)
- Node.js (optional, for development tools)

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start editing the files to build your project

### Development Tools (Optional)

If you want to use the linting and formatting tools:

```bash
# Install dependencies
npm install

# Run HTML linter
npm run lint:html

# Run CSS linter
npm run lint:css

# Run all linters
npm run lint

# Format code
npm run format
```

## Usage

### Local Development

Simply open `index.html` in your browser, or use a local development server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000` in your browser.

### Deployment

This static HTML project can be deployed to any web hosting service:

- GitHub Pages
- Netlify
- Vercel
- AWS S3
- Any traditional web host

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Best Practices Included

- ✅ Semantic HTML5 elements
- ✅ Proper document structure
- ✅ Meta tags for SEO and social sharing
- ✅ Responsive viewport configuration
- ✅ Accessibility attributes (ARIA labels, alt text)
- ✅ CSS custom properties for theming
- ✅ Mobile-first responsive design
- ✅ Performance optimization (async scripts, preloading)
- ✅ Cross-browser compatibility

## Customization

### Colors

Edit CSS variables in `css/variables.css` to customize the color scheme:

```css
:root {
  --primary-color: #007bff;
  --secondary-color: #6c757d;
  /* ... more variables */
}
```

### Content

Edit `index.html` to add your content while maintaining the semantic structure.

### Styling

Modify `css/styles.css` to customize the appearance of your site.

## License

MIT License - feel free to use this boilerplate for any project.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
