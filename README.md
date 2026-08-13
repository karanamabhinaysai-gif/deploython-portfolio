# Karanam Abhinay Sai - Developer Portfolio (Deploython 2.0)

A modern, responsive, and performance-optimized personal developer portfolio built for **Deploython 2.0**.

---

## 🚀 Key Features

- **⚡ Fast & Modern Architecture**: Built with React 18, Vite, and modular CSS design tokens.
- **🎨 Dark / Light Mode Switcher**: Seamless theme switcher with persistent `localStorage` memory and OS color-scheme auto-detection.
- **🐙 Live GitHub API Sync**: Dynamically fetches public profile details and latest repositories for [`karanamabhinaysai-gif`](https://github.com/karanamabhinaysai-gif) with error/rate-limit fallback states.
- **🔍 Interactive Project Filtering**: Filter projects by categories (`All`, `Web`, `AI/ML`, `Java`, `Python`, `Other`) + modal details preview.
- **📄 Resume Download**: Pre-configured one-click download for `/resume.pdf`.
- **📬 Working Contact Form**: Built-in validation with support for Formspree/Web3Forms endpoints, and an automatic `mailto:` client fallback.
- **📱 100% Responsive**: Fluid layouts tested across 375px, 480px, 768px, 1024px, and 1440px+ viewports without horizontal overflow.
- **🌐 SEO & OpenGraph**: Pre-configured with meta tags, Google Fonts (`Inter` & `JetBrains Mono`), and semantic HTML5 hierarchy.

---

## 📁 Project Structure

```
├── public/
│   ├── favicon.svg            # Custom SVG monogram favicon
│   └── resume.pdf             # Resume PDF (replace with your actual resume)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx         # Sticky header with active scroll spy & mobile menu
│   │   ├── ThemeToggle.jsx    # Dark/Light mode switch button
│   │   ├── Hero.jsx           # Hero banner with CTA buttons & developer illustration
│   │   ├── About.jsx          # Bio narrative, core interests & stats
│   │   ├── Skills.jsx         # Categorized skill cards with badges & icons
│   │   ├── Projects.jsx       # Filterable project gallery with preview cards
│   │   ├── ProjectModal.jsx   # Project detail dialog
│   │   ├── Education.jsx      # Academic milestone timeline
│   │   ├── Certifications.jsx# Certifications showcase (with empty-state placeholder)
│   │   ├── Github.jsx         # GitHub REST API live integration
│   │   ├── Contact.jsx        # Contact form with validation & mailto fallback
│   │   └── Footer.jsx         # Footer with socials & back-to-top button
│   ├── data/
│   │   └── portfolioData.js   # 📌 SINGLE DATA FILE TO CUSTOMIZE EVERYTHING
│   ├── hooks/
│   │   ├── useTheme.js        # Theme state & localStorage hook
│   │   ├── useScrollSpy.js    # Active section tracking
│   │   └── useGithub.js       # GitHub API integration hook
│   ├── styles/
│   │   ├── variables.css      # CSS variables for Dark/Light themes
│   │   └── main.css           # Base styles, layout grid, and animations
│   ├── App.jsx                # Main page assembly
│   ├── main.jsx               # React DOM entry point
│   └── index.css              # Global styles
├── .env.example               # Environment variables template
├── index.html                 # Main HTML with SEO meta tags & Google fonts
├── package.json               # Dependencies & scripts
├── vercel.json                # Vercel deployment configuration
└── vite.config.js             # Vite configuration
```

---

## 🛠️ How to Run Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:3000`.

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview production build**:
   ```bash
   npm run preview
   ```

---

## ✏️ How to Customize Your Information

All personal details, skills, projects, and links are organized in one central file:
👉 **`src/data/portfolioData.js`**

| Field | Description |
| :--- | :--- |
| `personalInfo` | Name, title, bio, email, location, and resume URL |
| `socialLinks` | GitHub, LinkedIn, and email mailto URLs |
| `aboutMe` | Overview paragraphs and key focus areas |
| `skillCategories` | Programming languages, web technologies, database, tools, AI/ML skills |
| `projects` | Array of your projects with tags, GitHub links, and live demos |
| `education` | College name, degree, years, and coursework |
| `certifications` | Certificate credentials, issuing organizations, and links |
| `githubConfig` | GitHub username (`karanamabhinaysai-gif`) |

### Updating Your Resume:
Replace the placeholder PDF in `public/resume.pdf` with your actual resume PDF named `resume.pdf`.

---

## 🌐 Deploy to Vercel in 2 Minutes

### Option 1: Via Vercel Dashboard (Recommended)
1. Push this project to your GitHub account:
   ```bash
   git init
   git add .
   git commit -m "Initial Deploython 2.0 portfolio commit"
   git branch -M main
   git remote add origin https://github.com/karanamabhinaysai-gif/<YOUR_REPO_NAME>.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) and log in with GitHub.
3. Click **Add New...** -> **Project**.
4. Import your new repository.
5. Framework Preset will auto-detect as **Vite**.
6. Click **Deploy**!

### Option 2: Via Vercel CLI
```bash
npm i -g vercel
vercel
```
