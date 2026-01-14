# Vikas Yadav - Portfolio Website

A modern, professional, and fully responsive personal portfolio website built with React and Tailwind CSS. Features smooth animations, a clean design, and all the essential sections to showcase your skills and projects.

## 🌟 Features

- **Fully Responsive Design** - Optimized for mobile, tablet, and desktop
- **Smooth Animations** - Framer Motion animations for engaging interactions
- **Dark Mode** - Professional dark theme with blue/purple accents
- **Modern UI/UX** - Clean and minimal design following contemporary web standards
- **Multiple Sections**:
  - Hero Section with CTA buttons
  - About Me
  - Skills & Expertise
  - Work Experience (Timeline)
  - Featured Projects
  - Certifications
  - Education
  - Contact Form with social links
  - Navigation & Footer

## 🛠️ Tech Stack

- **React 18** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Icons** - Icon library
- **Vite** - Build tool (optional)

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

## 🚀 Quick Start

### 1. Navigate to Project Directory
```bash
cd d:/Protfolio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm start
```

The website will open automatically at `http://localhost:3000`

## 📁 Project Structure

```
d:/Protfolio/
├── src/
│   ├── components/
│   │   ├── sections/
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Experience.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Certifications.jsx
│   │   │   ├── Education.jsx
│   │   │   └── Contact.jsx
│   │   └── common/
│   │       ├── Navigation.jsx
│   │       └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🎨 Customization

### Update Personal Information

Edit your details in the respective section files:

1. **Hero Section** - `src/components/sections/Hero.jsx`
   - Update name, title, and tagline
   - Modify social links

2. **About Section** - `src/components/sections/About.jsx`
   - Update your bio and description

3. **Skills Section** - `src/components/sections/Skills.jsx`
   - Add/remove skills and categories

4. **Experience Section** - `src/components/sections/Experience.jsx`
   - Update internship/work experience details

5. **Projects Section** - `src/components/sections/Projects.jsx`
   - Add your projects with descriptions and links

6. **Contact Section** - `src/components/sections/Contact.jsx`
   - Update email, phone, and social links

### Color Customization

Edit `tailwind.config.js` to change the color scheme:

```js
colors: {
  primary: '#3B82F6',      // Change primary blue
  secondary: '#A78BFA',    // Change secondary purple
  accent: '#F97316',       // Change accent orange
  dark: '#0F172A',
  darker: '#020617',
}
```

### Add Animations

Customize animations in `src/index.css` by modifying keyframes:

```css
@keyframes fadeInUp {
  0% {
    opacity: 0;
    transform: translateY(30px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
```

## 🚀 Deployment

### Deploy to Netlify (Recommended)

1. **Build the project**
```bash
npm run build
```

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Sign up or log in
   - Click "New site from Git"
   - Connect your GitHub repository
   - Set build command: `npm run build`
   - Set publish directory: `build`
   - Click "Deploy"

### Deploy to Vercel

1. **Build the project**
```bash
npm run build
```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your Git repository
   - Vercel will auto-detect React and configure settings
   - Click "Deploy"

### Deploy to GitHub Pages

1. **Update package.json**
```json
"homepage": "https://yourusername.github.io/portfolio",
```

2. **Build and deploy**
```bash
npm run build
npm install gh-pages --save-dev
npm run deploy
```

3. **Add deploy script to package.json**
```json
"scripts": {
  "deploy": "gh-pages -d build"
}
```

## 📧 Contact Form Setup

To make the contact form functional, you can use:

- **Formspree** - Email form handling
- **EmailJS** - Direct email sending
- **Netlify Forms** - Built-in form handling

### Using EmailJS

1. Sign up at [emailjs.com](https://emailjs.com)
2. Create an email service
3. Update the Contact section with EmailJS integration

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## ✅ Performance Optimization

- Lazy loading for images
- Code splitting with React
- CSS minification with Tailwind
- Optimized animations with GPU acceleration

## 🔍 SEO Optimization

- Semantic HTML structure
- Meta tags for description and keywords
- Open Graph meta tags
- Structured data markup

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📞 Support

For questions or issues, feel free to open an issue or contact directly.

---

**Built with ❤️ using React & Tailwind CSS**
