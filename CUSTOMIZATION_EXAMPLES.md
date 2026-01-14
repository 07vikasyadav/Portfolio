# 🎨 Customization Examples

Quick code snippets for common customizations.

---

## 👤 Update Your Name & Title

**File:** `src/components/sections/Hero.jsx`

### Change Name
```jsx
// Before:
<span className="gradient-text">Vikas Yadav</span>

// After:
<span className="gradient-text">Your Name Here</span>
```

### Change Title & Tagline
```jsx
// Before:
Software Engineer | Full Stack Developer | AI Automation Enthusiast
Building scalable web applications, real-time systems, and AI-powered solutions.

// After:
Your Title | Your Specialty | Your Focus
Your custom tagline about your work.
```

### Change Button Text
```jsx
// Before:
<a href="#projects" className="...">View Projects</a>
<a href="#contact" className="...">Contact Me</a>

// After:
<a href="#projects" className="...">My Work</a>
<a href="#contact" className="...">Hire Me</a>
```

---

## 🔗 Update Social Links

**File:** `src/components/sections/Hero.jsx` & `src/components/sections/Contact.jsx`

### GitHub
```jsx
// Before:
href="https://github.com"

// After:
href="https://github.com/yourusername"
```

### LinkedIn
```jsx
// Before:
href="https://linkedin.com"

// After:
href="https://linkedin.com/in/yourprofile"
```

### Email
```jsx
// Before:
href="mailto:vikasyadav44256@gmail.com"

// After:
href="mailto:your.email@gmail.com"
```

### Phone
```jsx
// Before:
href="tel:+919372858103"

// After:
href="tel:+1234567890"
```

---

## 💼 Add Your Experience

**File:** `src/components/sections/Experience.jsx`

### Add New Experience
```jsx
const experiences = [
  {
    title: 'Your Job Title',
    company: 'Company Name',
    duration: 'Jan 2024 – Present',
    location: 'City, Country',
    description: [
      'Achievement or responsibility 1',
      'Achievement or responsibility 2',
      'Achievement or responsibility 3',
    ],
  },
  // Add more experiences here
];
```

### Example - Add Freelance Work
```jsx
{
  title: 'Freelance Developer',
  company: 'Self-Employed',
  duration: 'Mar 2023 – Present',
  location: 'Remote',
  description: [
    'Built 5+ client websites using React and Node.js',
    'Managed full project lifecycle from design to deployment',
    'Maintained 100% client satisfaction rating',
  ],
}
```

---

## 🎯 Update Your Skills

**File:** `src/components/sections/Skills.jsx`

### Add New Skill Category
```jsx
const skills = [
  // ... existing skills
  {
    category: 'Mobile Development',
    icon: FaMobile,
    items: ['React Native', 'Flutter', 'iOS'],
    color: 'from-green-500 to-emerald-500',
  },
];
```

### Update Existing Category
```jsx
{
  category: 'Backend',
  icon: FaNodeJs,
  items: ['NodeJS', 'ExpressJS', 'Flask', 'Django', 'Go'], // Added 'Go'
  color: 'from-green-500 to-emerald-500',
}
```

---

## 🚀 Add Your Projects

**File:** `src/components/sections/Projects.jsx`

### Add New Project
```jsx
const projects = [
  // ... existing projects
  {
    title: 'Your Project Name',
    description: 'Brief description of what your project does.',
    tech: ['React', 'Node.js', 'MongoDB'],
    highlights: [
      'Key achievement 1',
      'Key achievement 2',
      'Key achievement 3',
    ],
    github: 'https://github.com/yourusername/your-project',
    live: 'https://your-project.com',
  },
];
```

### Example - SaaS Project
```jsx
{
  title: 'Task Management SaaS',
  description: 'Cloud-based project management tool with real-time collaboration.',
  tech: ['React', 'Node.js', 'PostgreSQL', 'WebSocket', 'AWS'],
  highlights: [
    '500+ active users',
    'Real-time collaboration features',
    'Mobile-friendly interface',
    'Advanced analytics dashboard',
  ],
  github: 'https://github.com/yourname/task-manager',
  live: 'https://taskmanagersaas.com',
}
```

---

## 🎓 Update Education

**File:** `src/components/sections/Education.jsx`

### Add Degree
```jsx
const education = [
  {
    degree: 'Master of Science in Computer Science',
    institution: 'Your University Name',
    duration: '2024 – 2026',
    status: 'Pursuing',
    color: 'from-green-500 to-teal-500',
  },
  // ... existing education
];
```

---

## 🏆 Add Certifications

**File:** `src/components/sections/Certifications.jsx`

### Add New Certification
```jsx
const certifications = [
  // ... existing
  {
    title: 'Your Certification Name',
    issuer: 'Certification Provider',
    icon: '📜',  // Change emoji
  },
];
```

### Example - AWS Certification
```jsx
{
  title: 'AWS Certified Solutions Architect',
  issuer: 'Amazon Web Services',
  icon: '☁️',
}
```

---

## 🎨 Change Color Scheme

**File:** `tailwind.config.js`

### Blue to Green
```js
// Before:
colors: {
  primary: '#3B82F6',    // Blue
  secondary: '#A78BFA',  // Purple
  accent: '#F97316',     // Orange
}

// After:
colors: {
  primary: '#10B981',    // Green
  secondary: '#14B8A6',  // Teal
  accent: '#8B5CF6',     // Purple
}
```

### Dark to Light (Not Recommended)
If you want a light theme instead:
```js
colors: {
  dark: '#F3F4F6',
  darker: '#FFFFFF',
}
```

### Custom Brand Colors
```js
colors: {
  primary: '#6366F1',    // Indigo
  secondary: '#EC4899',  // Pink
  accent: '#F59E0B',     // Amber
}
```

---

## 📝 Update About Section

**File:** `src/components/sections/About.jsx`

### Update Bio
```jsx
<p className="text-gray-300 text-lg leading-relaxed mb-4">
  I am a Senior Full Stack Developer with 5+ years of experience...
</p>
```

### Update Stats
```jsx
{[
  { number: '50+', label: 'Projects Completed' },
  { number: '8+', label: 'Years Experience' },
  { number: '20K+', label: 'Lines of Code' },
  { number: '15+', label: 'Happy Clients' },
].map((stat, index) => (
  // ...
))}
```

---

## 📧 Update Contact Info

**File:** `src/components/sections/Contact.jsx`

### Change Email
```jsx
// Before:
href="mailto:vikasyadav44256@gmail.com"

// After:
href="mailto:your.email@example.com"
```

### Add Second Phone
```jsx
{
  title: 'Secondary Phone',
  icon: FaPhone,
  info: '+1-555-0123',
}
```

### Add Location Details
```jsx
// Before:
<p className="text-white font-semibold">Mumbai, India</p>

// After:
<p className="text-white font-semibold">San Francisco, CA, USA</p>
```

---

## 🎬 Change Animations

**File:** `src/index.css`

### Slower Animation
```css
/* Before */
animation: fadeInUp 0.6s ease-out;

/* After - slower */
animation: fadeInUp 1.2s ease-out;
```

### Different Animation Effect
```css
@keyframes slideInLeft {
  0% {
    opacity: 0;
    transform: translateX(-50px);  /* Slide from left */
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
}
```

### Bounce Animation
```css
@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}
```

---

## 🔤 Change Fonts

**File:** `tailwind.config.js`

### Add Custom Font
```js
fontFamily: {
  sans: ['Roboto', 'sans-serif'],
  serif: ['Playfair Display', 'serif'],
  mono: ['Fira Code', 'monospace'],
}
```

### Use in HTML
```html
<h1 class="font-serif">Hello</h1>
<p class="font-mono">code text</p>
```

---

## 📱 Add Mobile-Only Content

### Hide on Mobile
```jsx
<div className="hidden md:block">
  Only visible on tablet & desktop
</div>
```

### Show Only on Mobile
```jsx
<div className="md:hidden">
  Only visible on mobile
</div>
```

### Different Text for Mobile
```jsx
<p className="text-sm md:text-lg">
  Mobile text | Desktop text
</p>
```

---

## 🎯 Add Call-to-Action Button

### Secondary Button Style
```jsx
<a
  href="#contact"
  className="px-6 py-2 border-2 border-blue-500 rounded-lg hover:bg-blue-500/10"
>
  Get Started
</a>
```

### Icon + Text Button
```jsx
<button className="flex items-center gap-2">
  <FaDownload /> Download Resume
</button>
```

---

## 🔐 Add Form Validation

**File:** `src/components/sections/Contact.jsx`

### Email Validation
```jsx
const handleChange = (e) => {
  const { name, value } = e.target;
  if (name === 'email' && !value.includes('@')) {
    // Show error
  }
};
```

### Required Field Check
```jsx
const handleSubmit = (e) => {
  e.preventDefault();
  
  if (!formData.name || !formData.email) {
    alert('Please fill all fields');
    return;
  }
  
  // Submit form
};
```

---

## 🌐 Add Multiple Languages Support

### Simple Language Toggle
```jsx
const [language, setLanguage] = useState('en');

const content = {
  en: { title: 'Welcome' },
  es: { title: 'Bienvenido' },
  fr: { title: 'Bienvenue' },
};

return <h1>{content[language].title}</h1>;
```

---

## 📊 Add Analytics

**File:** `index.html`

### Google Analytics
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

---

## 💾 Useful Snippets

### Format Date
```jsx
const date = new Date('2024-01-15');
console.log(date.toLocaleDateString()); // 1/15/2024
```

### Get Current Year
```jsx
const year = new Date().getFullYear(); // 2024
```

### Truncate Text
```jsx
const text = 'Long text...'
const truncated = text.substring(0, 50) + '...';
```

---

## 🚀 Ready to Customize!

Pick the customization above and start editing your portfolio! 

**Remember:** Make changes, save, and see instant updates in dev mode.

Happy coding! 🎉
