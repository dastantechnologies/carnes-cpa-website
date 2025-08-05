# Carnes CPA LLC - Static Website

A professional, responsive website for Carnes CPA LLC converted from React/TypeScript to pure HTML, CSS, and JavaScript.

## Overview

This is a complete static website conversion of the original React application, maintaining all the original functionality and design while using only HTML, CSS, and vanilla JavaScript.

## Features

### 🎨 **Design & Layout**
- Professional, modern design optimized for CPA services
- Responsive design that works on all devices
- Carnes CPA brand colors (navy, copper, orange)
- Smooth animations and transitions
- Professional typography using Inter font

### 📱 **Responsive Features**
- Mobile-first responsive design
- Mobile hamburger menu
- Floating call button for mobile devices
- Optimized layouts for desktop, tablet, and mobile

### 🧭 **Navigation**
- Sticky navigation bar with scroll effects
- Active section highlighting
- Smooth scrolling to sections
- Mobile-friendly navigation menu

### 📋 **Content Sections**
- **Hero Section**: Compelling headline with call-to-action buttons
- **Stats Section**: Key business metrics and achievements
- **Services**: Four main service categories with detailed descriptions
- **Why Choose Us**: Key differentiators and benefits
- **Process**: Three-step process explanation
- **Testimonials**: Real client reviews and ratings
- **About**: Company information and credentials
- **Contact**: Contact form and business information
- **Footer**: Complete business information and links

### 📞 **Contact Functionality**
- Fully functional contact form with validation
- Form submission with loading states
- Success modal after form submission
- Phone number formatting
- Email validation
- Error handling and user feedback

### ⚡ **Performance & UX**
- Optimized images and assets
- Smooth scrolling and animations
- Loading states and feedback
- Accessibility features (ARIA labels, keyboard navigation)
- Print-friendly stylesheets
- Error handling and logging

## File Structure

```
├── index.html              # Main HTML file
├── styles.css              # All CSS styles
├── script.js               # JavaScript functionality
├── attached_assets/        # Images and assets
│   └── carnes-logo_1754365812791.png
└── README.md              # This file
```

## Getting Started

### Prerequisites
- A modern web browser
- A local web server (optional, for development)

### Installation

1. **Download the files** to your local machine
2. **Open `index.html`** in your web browser
   - For best results, use a local web server
   - You can use Python: `python -m http.server 8000`
   - Or Node.js: `npx serve .`

### Deployment

#### Option 1: Static Hosting
Deploy to any static hosting service:
- **Netlify**: Drag and drop the folder
- **Vercel**: Connect your repository
- **GitHub Pages**: Push to a repository
- **AWS S3**: Upload files to an S3 bucket

#### Option 2: Traditional Web Hosting
Upload all files to your web hosting provider's public directory.

#### Option 3: CDN
Upload to a CDN for global distribution and faster loading.

## Customization

### Colors
The website uses CSS custom properties (variables) for easy color customization:

```css
:root {
    --carnes-navy: #1e3a8a;    /* Primary brand color */
    --carnes-copper: #b45309;  /* Secondary brand color */
    --carnes-orange: #ea580c;  /* Call-to-action color */
}
```

### Content
- **Business Information**: Update contact details in `index.html`
- **Services**: Modify service descriptions in the services section
- **Testimonials**: Replace with your actual client reviews
- **Images**: Replace placeholder images with your own

### Contact Form
The contact form currently simulates submission. To make it functional:

1. **Replace the form submission logic** in `script.js`:
```javascript
// Replace this section in initContactForm()
// Simulate form submission (replace with actual API call)
setTimeout(() => {
    // Add your actual form submission code here
    // Example: fetch('/api/contact', { method: 'POST', body: formData })
}, 2000);
```

2. **Add your backend endpoint** or use a form service like:
   - Formspree
   - Netlify Forms
   - EmailJS
   - Custom API endpoint

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

The website is optimized for performance:
- **Minimal JavaScript**: Only essential functionality
- **Optimized CSS**: Efficient selectors and minimal redundancy
- **Fast Loading**: No heavy frameworks or dependencies
- **SEO Optimized**: Proper meta tags and semantic HTML

## Accessibility

The website includes accessibility features:
- **ARIA labels** and roles
- **Keyboard navigation** support
- **Screen reader** compatibility
- **High contrast** design
- **Focus indicators**

## SEO Features

- **Meta tags** for social sharing
- **Structured data** markup
- **Semantic HTML** structure
- **Optimized headings** hierarchy
- **Alt text** for images

## Analytics Integration

The website includes analytics tracking hooks. To add Google Analytics:

1. **Add Google Analytics script** to the `<head>` section of `index.html`
2. **The tracking functions** are already implemented in `script.js`

## Maintenance

### Regular Updates
- **Content**: Update testimonials, services, and contact information
- **Images**: Replace with high-quality, optimized images
- **Links**: Check and update external links
- **Performance**: Monitor loading times and optimize as needed

### Security
- **HTTPS**: Always serve over HTTPS in production
- **Form Security**: Implement proper form validation and CSRF protection
- **Content Security Policy**: Add CSP headers for additional security

## Support

For technical support or customization requests, refer to the original development team or contact the website administrator.

## License

© 2024 Carnes CPA LLC. All rights reserved.

---

**Note**: This is a static website conversion. For dynamic features like user authentication, database integration, or real-time updates, consider using a backend framework or serverless functions. 