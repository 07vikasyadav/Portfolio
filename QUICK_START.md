# ⚡ Quick Start Cheat Sheet

## Installation & Running

```bash
# Navigate to project
cd d:/Protfolio

# Install dependencies (first time only)
npm install

# Start development server
npm run dev

# Stop server
Ctrl + C

# Build for production
npm run build
```

**Your website will be at:** `http://localhost:5173`

---

## 🎯 Key Files to Edit

| Section | File | What to Change |
|---------|------|-----------------|
| **Hero/Name** | `src/components/sections/Hero.jsx` | Your name, title, social links |
| **About Me** | `src/components/sections/About.jsx` | Your bio and description |
| **Skills** | `src/components/sections/Skills.jsx` | Your skills and technologies |
| **Experience** | `src/components/sections/Experience.jsx` | Your internships/jobs |
| **Projects** | `src/components/sections/Projects.jsx` | Your projects with links |
| **Certifications** | `src/components/sections/Certifications.jsx` | Your certificates |
| **Education** | `src/components/sections/Education.jsx` | Your education details |
| **Contact** | `src/components/sections/Contact.jsx` | Email, phone, contact form |
| **Colors** | `tailwind.config.js` | Change theme colors |

---

## 🚀 Deploy in 3 Steps

### Netlify (Easiest)
```bash
# 1. Build
npm run build

# 2. Visit netlify.com
# 3. Drag & drop the 'dist' folder
# Done! Your site is live.
```

### GitHub Pages
```bash
# 1. Create GitHub repo
# 2. Push code
git push origin main

# 3. Go to repo Settings → Pages → Deploy from 'dist' folder
# Done!
```

### Vercel
```bash
# 1. Connect GitHub at vercel.com
# 2. Select your repo
# Done! Auto-deployed
```

---

## 🎨 Change Colors

Edit `tailwind.config.js`:

```js
colors: {
  primary: '#3B82F6',      // Change this blue
  secondary: '#A78BFA',    // Change this purple
  accent: '#F97316',       // Change this orange
}
```

---

## 📧 Working Contact Form

Use **Formspree** (free):
1. Sign up at formspree.io
2. Update Contact.jsx with your form ID
3. Done!

---

## 📱 Test Responsiveness

```bash
# In browser dev tools:
Press F12 → Click phone icon → Toggle device
```

---

## 🌐 Custom Domain

1. Buy domain (namecheap.com, godaddy.com)
2. If on Netlify: Add in Site settings → Domain management
3. If on Vercel: Add in Settings → Domains
4. Follow setup instructions
5. Wait 24-48 hours for DNS update

---

## 🔍 Check Site Performance

- Google PageSpeed: https://pagespeed.web.dev/
- GTmetrix: https://gtmetrix.com/

---

## ❌ Common Issues

| Problem | Solution |
|---------|----------|
| **Port 5173 in use** | `npm run dev -- --port 3000` |
| **Module errors** | `npm install` or delete node_modules and reinstall |
| **Styles not loading** | Check `src/index.css` has @tailwind directives |
| **Site not responsive** | Check viewport meta tag in `index.html` |
| **Animations not working** | Ensure framer-motion is installed: `npm install framer-motion` |

---

## 📊 Useful Tools

- **Code Editor:** VS Code (vscode.com)
- **Deploy:** Netlify (netlify.com) or Vercel (vercel.com)
- **Domain:** Namecheap (namecheap.com)
- **Analytics:** Google Analytics (analytics.google.com)
- **Design:** Figma (figma.com)

---

## 🎓 Learning Resources

- React: https://react.dev
- Tailwind: https://tailwindcss.com
- Framer Motion: https://www.framer.com/motion/
- Web Dev Basics: https://developer.mozilla.org/

---

## 💡 Pro Tips

✅ Always run `npm install` after pulling code
✅ Use `npm run build` before deploying
✅ Test on mobile before launching
✅ Set up Google Analytics to track visitors
✅ Use a custom domain for professionalism
✅ Keep your GitHub repo updated
✅ Write clear commit messages

---

## 📞 Need Help?

- Check SETUP_GUIDE.md for detailed instructions
- Check README.md for project info
- Visit official docs for your tools
- Search on StackOverflow

**Happy coding! 🚀**
