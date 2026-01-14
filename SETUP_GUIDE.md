# 🚀 Portfolio Setup & Deployment Guide

Complete step-by-step instructions to run and deploy your portfolio website.

## 📋 Prerequisites

Before starting, make sure you have:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn** - [Download Yarn](https://yarnpkg.com/)
- **Git** (for version control) - [Download](https://git-scm.com/)
- **Code Editor** (VS Code recommended) - [Download](https://code.visualstudio.com/)

### Verify Installation
```bash
node --version
npm --version
git --version
```

---

## 🏃 Running Locally

### Step 1: Navigate to Project Directory
```bash
cd d:/Protfolio
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install:
- React and React DOM
- Tailwind CSS and PostCSS
- Framer Motion for animations
- React Icons
- Vite (build tool)

### Step 3: Start Development Server
```bash
npm run dev
```

The website will automatically open at `http://localhost:5173`

### Step 4: Edit & Save
- Make changes to any component
- Browser will hot-reload automatically
- See your changes instantly

---

## 🛑 Stop Development Server

Press `Ctrl + C` in your terminal to stop the development server.

---

## 🔧 Customizing Your Portfolio

### 1. Update Personal Information

#### Hero Section
**File:** `src/components/sections/Hero.jsx`

Update line with your name:
```jsx
<span className="gradient-text">Your Name Here</span>
```

Update your social links:
```jsx
href="https://github.com/yourusername"
href="https://linkedin.com/in/yourusername"
```

#### Contact Information
**File:** `src/components/sections/Contact.jsx`

Update contact details:
```jsx
href="mailto:youremail@gmail.com"
href="tel:+911234567890"
```

### 2. Update Experience
**File:** `src/components/sections/Experience.jsx`

Add/modify experiences in the `experiences` array:
```jsx
{
  title: 'Your Job Title',
  company: 'Company Name',
  duration: 'Month Year – Month Year',
  location: 'City/Remote',
  description: [
    'Achievement 1',
    'Achievement 2',
    'Achievement 3',
  ],
}
```

### 3. Update Projects
**File:** `src/components/sections/Projects.jsx`

Add your projects:
```jsx
{
  title: 'Your Project Name',
  description: 'Project description',
  tech: ['React', 'Node.js', 'MongoDB'],
  highlights: ['Achievement 1', 'Achievement 2'],
  github: 'https://github.com/yourrepo',
  live: 'https://yourproject.com',
}
```

### 4. Update Skills
**File:** `src/components/sections/Skills.jsx`

Modify skill categories:
```jsx
{
  category: 'Languages',
  items: ['Python', 'JavaScript', 'Java'],
  color: 'from-blue-500 to-blue-600',
}
```

### 5. Update Education
**File:** `src/components/sections/Education.jsx`

Update your education details:
```jsx
{
  degree: 'Your Degree',
  institution: 'Your University',
  duration: 'Start Year – End Year',
  status: 'Pursuing/Completed',
  color: 'from-blue-500 to-cyan-500',
}
```

---

## 🎨 Change Colors & Theme

**File:** `tailwind.config.js`

Edit the color configuration:
```js
colors: {
  primary: '#3B82F6',    // Primary blue
  secondary: '#A78BFA',  // Secondary purple
  accent: '#F97316',     // Accent orange
  dark: '#0F172A',       // Dark background
  darker: '#020617',     // Darker background
}
```

Popular color palettes:
- **Blue/Purple:** primary: '#3B82F6', secondary: '#A78BFA'
- **Green/Teal:** primary: '#10B981', secondary: '#14B8A6'
- **Red/Pink:** primary: '#EF4444', secondary: '#EC4899'
- **Purple/Pink:** primary: '#A855F7', secondary: '#EC4899'

---

## 🚀 Building for Production

### Step 1: Create Production Build
```bash
npm run build
```

This creates an optimized `dist/` folder (~100KB gzipped).

### Step 2: Test Production Build Locally
```bash
npm run preview
```

Open `http://localhost:4173` to preview the production build.

---

## 🌐 Deployment Options

### Option 1: Deploy to Netlify (Recommended)

**Advantages:** Free, easy setup, automatic deployments, SSL included

#### Method A: Via Git (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/portfolio.git
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Go to [netlify.com](https://app.netlify.com)
   - Click "New site from Git"
   - Select GitHub and authenticate
   - Choose your repository
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Deploy site"

3. **Your site is live!** Netlify provides a URL like `https://yourusername.netlify.app`

#### Method B: Drag & Drop

1. Build the project: `npm run build`
2. Go to [netlify.com/drop](https://app.netlify.com/drop)
3. Drag and drop the `dist` folder
4. Your site is live immediately!

### Option 2: Deploy to Vercel

**Advantages:** Fast deployments, performance optimized, free tier

1. **Sign up at [vercel.com](https://vercel.com)**

2. **Connect GitHub Repository**
   - Click "New Project"
   - Select GitHub
   - Authorize and select your portfolio repository

3. **Configure Settings**
   - Framework: React
   - Build command: `npm run build`
   - Output directory: `dist`
   - Click "Deploy"

4. **Your site is live!** Vercel provides a URL like `https://yourportfolio.vercel.app`

### Option 3: Deploy to GitHub Pages

1. **Update package.json**
   ```json
   "homepage": "https://yourusername.github.io/portfolio"
   ```

2. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Add deploy scripts to package.json**
   ```json
   "scripts": {
     "build": "vite build",
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Your site is live at:** `https://yourusername.github.io/portfolio`

### Option 4: Deploy to Azure Static Web Apps

1. **Create Azure Account** - [Sign up free](https://azure.microsoft.com/free/)

2. **Create Static Web App**
   - Go to Azure Portal
   - Create "Static Web App"
   - Connect GitHub account
   - Select repository and branch
   - Build configuration: React
   - Build output location: `dist`

3. **Deploy**
   - Azure automatically builds and deploys

### Option 5: Manual Deployment to Hosting

Any hosting service (Bluehost, GoDaddy, AWS S3, etc.):

1. Build: `npm run build`
2. Upload contents of `dist/` folder to your hosting server
3. Configure web server to serve `index.html` for all routes

---

## 🚀 Post-Deployment Checklist

After deploying, verify everything works:

- [ ] Site loads without errors
- [ ] All navigation links work
- [ ] Animations are smooth
- [ ] Mobile responsive design works
- [ ] Contact form is functional
- [ ] Social links open correctly
- [ ] Page speed is acceptable (< 3 seconds)
- [ ] SEO meta tags are present

### Speed Optimization

Use these tools to check performance:
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)

---

## 📧 Make Contact Form Functional

### Option 1: Using Formspree (Easiest)

1. **Sign up at [formspree.io](https://formspree.io)**

2. **Update Contact.jsx**
   ```jsx
   const handleSubmit = async (e) => {
     e.preventDefault();
     await fetch('https://formspree.io/f/YOUR_FORM_ID', {
       method: 'POST',
       body: JSON.stringify(formData),
       headers: { 'Accept': 'application/json' }
     });
     setSubmitted(true);
   };
   ```

### Option 2: Using EmailJS

1. **Sign up at [emailjs.com](https://www.emailjs.com)**

2. **Install EmailJS**
   ```bash
   npm install @emailjs/browser
   ```

3. **Update Contact.jsx**
   ```jsx
   import emailjs from '@emailjs/browser';

   const handleSubmit = (e) => {
     e.preventDefault();
     emailjs.send('SERVICE_ID', 'TEMPLATE_ID', formData);
     setSubmitted(true);
   };
   ```

### Option 3: Netlify Forms (If using Netlify)

Already built-in! Just submit to Netlify and check the dashboard.

---

## 🔐 Environment Variables

Create `.env.local` file for sensitive data:

```
VITE_API_URL=https://api.example.com
VITE_FORM_ID=your_form_id
```

Access in code:
```jsx
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## 🐛 Troubleshooting

### Port Already in Use

If port 5173 is already in use:
```bash
npm run dev -- --port 3000
```

### Module Not Found

```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

### Build Fails

```bash
# Clear build cache
rm -rf dist
npm run build
```

### Styles Not Loading

Make sure Tailwind is imported in `src/index.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## 📚 Useful Commands

```bash
# Development
npm run dev                 # Start dev server
npm run build               # Create production build
npm run preview             # Preview production build
npm run lint                # Check code quality

# Troubleshooting
npm cache clean --force     # Clear npm cache
npm install --legacy-peer-deps  # If dependency issues

# Version checks
npm --version
node --version
```

---

## 📞 Support & Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Vite Docs](https://vitejs.dev/)
- [Netlify Docs](https://docs.netlify.com/)

---

## ✨ Pro Tips

1. **Use SEO Meta Tags** - Update `index.html` for better search rankings
2. **Add Analytics** - Track visitors with Google Analytics
3. **Enable Compression** - Netlify/Vercel compress files automatically
4. **Use CDN** - Both Netlify and Vercel use CDNs globally
5. **Set Up SSL** - Automatic on Netlify and Vercel (HTTPS)
6. **Custom Domain** - Point your own domain (namecheap, GoDaddy, etc.)

---

**You're all set! Your portfolio is ready to go live! 🎉**
