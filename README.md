# Personal Developer Portfolio

A modern, responsive, and accessible personal developer portfolio website built with HTML5, CSS3, and vanilla JavaScript. Designed for college placements and professional showcasing.


## ðŸŒŸ Features

- **Modern Design**: Clean, professional aesthetic with a cohesive color palette
- **Fully Responsive**: Works perfectly on mobile (360px), tablet (768px), and desktop (1280px+)
- **Accessible**: WCAG 2.1 AA compliant with semantic HTML, proper focus states, and keyboard navigation
- **Performance Optimized**: Minimal dependencies, optimized images, lazy loading
- **Smooth Animations**: Subtle scroll animations and micro-interactions
- **SEO Ready**: Proper meta tags, semantic structure, and Open Graph support
- **Contact Form**: Functional contact form with Formspree integration
- **GitHub Pages Ready**: Deploy for free in minutes

## ðŸ“ Project Structure

```
portfolio/
â”‚
â”œâ”€â”€ index.html          # Main HTML file
â”œâ”€â”€ css/
â”‚   â””â”€â”€ style.css       # Complete stylesheet
â”œâ”€â”€ js/
â”‚   â””â”€â”€ main.js         # Vanilla JavaScript functionality
â”œâ”€â”€ images/
â”‚   â”œâ”€â”€ profile.jpg     # Your profile photo
â”‚   â”œâ”€â”€ project1.jpg    # Project 1 thumbnail
â”‚   â”œâ”€â”€ project2.jpg    # Project 2 thumbnail
â”‚   â”œâ”€â”€ project3.jpg    # Project 3 thumbnail
â”‚   â””â”€â”€ project4.jpg    # Project 4 thumbnail
â”œâ”€â”€ assets/
â”‚   â””â”€â”€ resume.pdf      # Your resume (for download)
â””â”€â”€ README.md           # This file
```

## ðŸš€ Quick Start

### 1. Clone or Download

```bash
git clone https://github.com/[YOUR_USERNAME]/portfolio.git
cd portfolio
```

### 2. Customize Your Information

Open `index.html` and replace all placeholder values marked with `[BRACKETS]`:

| Placeholder | Description |
|-------------|-------------|
| `[YOUR NAME]` | Your full name |
| `[YOUR TITLE]` | Your professional title (e.g., "Frontend Developer") |
| `[SHORT INTRODUCTION]` | 2-3 sentence bio |
| `[YOUR_GITHUB_USERNAME]` | Your GitHub username |
| `[YOUR_LINKEDIN_USERNAME]` | Your LinkedIn profile username |
| `[YOUR_EMAIL]` | Your professional email |
| `[YOUR_TWITTER_USERNAME]` | Your Twitter/X handle (optional) |
| `[YOUR EDUCATION]` | Degree, university, graduation year |
| `[YOUR INTERESTS]` | Technical interests |
| `[CAREER OBJECTIVE]` | What you're looking for |
| `[YOUR STRENGTHS]` | Key professional strengths |
| `[PROJECT 1-4 NAME]` | Project titles |
| `[SHORT DESCRIPTION]` | 2-3 sentence project descriptions |
| `[PROJECT_REPO]` | GitHub repository names |
| `[PROJECT_DEMO_URL]` | Live demo URLs |
| `[YOUR_FORMSPREE_ID]` | Formspree form ID (see Contact Form section) |

### 3. Add Your Assets

- **Profile Photo**: Replace `images/profile.jpg` with your professional photo (400x400px recommended)
- **Project Thumbnails**: Replace `images/project1-4.jpg` with your project screenshots (640x400px recommended)
- **Resume**: Place your PDF resume at `assets/resume.pdf`

### 4. Test Locally

Open `index.html` in your browser, or use a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using VS Code Live Server extension
# Right-click index.html â†’ "Open with Live Server"
```

Visit `http://localhost:8000` to view your portfolio.

## ðŸŽ¨ Customization Guide

### Colors

Edit CSS custom properties in `css/style.css`:

```css
:root {
    --color-primary: #2563eb;        /* Main brand color */
    --color-primary-hover: #1d4ed8;  /* Hover state */
    --color-accent: #0ea5e9;         /* Accent color */
    /* ... more colors */
}
```

### Typography

The portfolio uses **Inter** font from Google Fonts. To change:

1. Update the `<link>` in `index.html`
2. Update `--font-family-base` in `css/style.css`

### Adding More Projects

Copy a project card block in `index.html`:

```html
<article class="project-card" role="listitem">
    <div class="project-card__image-wrapper">
        <img src="images/project5.jpg" alt="Project 5 screenshot" class="project-card__image" loading="lazy">
        <div class="project-card__overlay">
            <div class="project-card__links">
                <a href="https://github.com/username/repo" class="project-card__link" target="_blank" rel="noopener noreferrer" aria-label="View Project 5 on GitHub">
                    <i class="fa-brands fa-github"></i>
                </a>
                <a href="https://demo-url.com" class="project-card__link" target="_blank" rel="noopener noreferrer" aria-label="View Project 5 Live Demo">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
            </div>
        </div>
    </div>
    <div class="project-card__content">
        <h3 class="project-card__title">Project Title</h3>
        <p class="project-card__description">Description here...</p>
        <div class="project-card__tech" aria-label="Technologies used">
            <span class="project-card__tech-tag">React</span>
            <span class="project-card__tech-tag">TypeScript</span>
        </div>
    </div>
</article>
```

### Adding Skills

Add new skill categories in the Skills section:

```html
<div class="skills__category">
    <h3 class="skills__category-title">
        <i class="fa-solid fa-icon-name"></i>
        Category Name
    </h3>
    <ul class="skills__list" role="list">
        <li class="skills__item"><i class="fa-brands fa-tech-name"></i> Technology</li>
        <!-- Add more items -->
    </ul>
</div>
```

## ðŸ“§ Contact Form Setup

The contact form uses [Formspree](https://formspree.io/) for serverless form handling.

### Setup Steps:

1. Go to [formspree.io](https://formspree.io/) and create a free account
2. Create a new form
3. Copy your form ID (looks like `xaybqwer`)
4. Update the form action in `index.html`:

```html
<form class="contact__form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

5. The form will now work automatically!

### Alternative: Netlify Forms

If deploying to Netlify, add `data-netlify="true"` to the form:

```html
<form class="contact__form" name="contact" data-netlify="true" method="POST">
```

## ðŸŒ Deployment to GitHub Pages

### Option 1: Automatic (Recommended)

1. **Create a GitHub Repository**
   - Go to [github.com/new](https://github.com/new)
   - Repository name: `portfolio` (or any name)
   - Make it **Public** (required for free GitHub Pages)
   - Don't initialize with README

2. **Push Your Code**
   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Initial commit: Personal portfolio website"
   git branch -M main
   git remote add origin https://github.com/[YOUR_USERNAME]/portfolio.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click **Settings** â†’ **Pages** (in left sidebar)
   - Source: **Deploy from a branch**
   - Branch: **main** / **/(root)**
   - Click **Save**

4. **Access Your Site**
   - Your site will be live at: `https://[YOUR_USERNAME].github.io/portfolio/`
   - (May take 1-5 minutes to deploy)

### Option 2: Custom Domain (Optional)

1. In repository Settings â†’ Pages, add your custom domain
2. Add a `CNAME` file to your project root:
   ```
   yourdomain.com
   ```
3. Configure DNS with your domain provider:
   - Type: `CNAME`
   - Name: `www` (or `@` for apex)
   - Value: `[YOUR_USERNAME].github.io`

## âœ… Deployment Checklist

Before deploying, verify:

- [ ] All placeholder text replaced with your information
- [ ] Profile photo added (`images/profile.jpg`)
- [ ] Project thumbnails added (`images/project1-4.jpg`)
- [ ] Resume PDF added (`assets/resume.pdf`)
- [ ] GitHub/LinkedIn/Twitter URLs updated
- [ ] Email address is correct
- [ ] Formspree form ID configured (or Netlify forms enabled)
- [ ] All project links (GitHub + Live Demo) work
- [ ] Tested on mobile (360px), tablet (768px), desktop (1280px)
- [ ] No console errors in browser DevTools
- [ ] Images have descriptive alt text
- [ ] Keyboard navigation works (Tab through all elements)
- [ ] Color contrast passes WCAG AA (test with DevTools)
- [ ] Meta tags updated (title, description, author)
- [ ] Favicon is set (or replace with your own)
- [ ] Repository is **Public** (required for free GitHub Pages)
- [ ] GitHub Pages enabled in repository settings

## ðŸ”§ Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome for Android)

## ðŸ“± Responsive Breakpoints

| Device | Width | Layout |
|--------|-------|--------|
| Mobile | â‰¤ 480px | Single column, stacked navigation |
| Mobile Large | 481-768px | Single column, hamburger menu |
| Tablet | 769-1024px | Two-column grids, condensed spacing |
| Desktop | 1025-1280px | Full layouts, comfortable spacing |
| Large Desktop | 1281px+ | Max-width container, generous spacing |

## â™¿ Accessibility Features

- Semantic HTML5 elements (`header`, `nav`, `main`, `section`, `footer`, `article`)
- Proper heading hierarchy (h1 â†’ h2 â†’ h3)
- ARIA labels and roles where needed
- Focus visible states for all interactive elements
- Keyboard navigation support
- Skip to content via header navigation
- Reduced motion support (`prefers-reduced-motion`)
- High contrast mode support (`prefers-contrast`)
- Descriptive alt text for all images
- Form labels and validation messages
- Sufficient color contrast ratios (WCAG AA)

## âš¡ Performance

- **No frameworks** - Pure HTML, CSS, JS (~15KB gzipped)
- **CSS Custom Properties** for efficient theming
- **Native lazy loading** for images (`loading="lazy"`)
- **System font stack** with Inter as enhancement
- **Minimal third-party requests** (Google Fonts, Font Awesome CDN)
- **Optimized SVG placeholders** for development
- **Efficient animations** using `transform` and `opacity`

## ðŸ“„ License

This project is open source and available under the [MIT License](LICENSE).

## ðŸ™ Acknowledgments

- [Inter Font](https://rsms.me/inter/) by Rasmus Andersson
- [Font Awesome](https://fontawesome.com/) for icons
- [Formspree](https://formspree.io/) for contact form backend
- [GitHub Pages](https://pages.github.com/) for free hosting

## ðŸ“ž Support

If you have questions or need help customizing:

1. Check the [Customization Guide](#-customization-guide) above
2. Review the code comments in `index.html`, `css/style.css`, and `js/main.js`
3. Open an issue on GitHub

---

**Built with â¤ï¸ for developers everywhere**

*Ready to showcase your work? Deploy today and share your portfolio with the world!*
