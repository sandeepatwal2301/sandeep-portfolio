# Sandeep Atwal - Frontend Developer Portfolio

A modern, responsive, and professional frontend developer portfolio website built with React.js, showcasing frontend development skills and projects.

## 🎨 Features

✨ **Modern Design**
- Clean, professional UI with a dark theme and cyan/blue accent colors
- Smooth animations and transitions throughout
- Responsive gradient backgrounds with floating orbs

📱 **Fully Responsive**
- Mobile-first approach
- Responsive design for all screen sizes (desktop, tablet, mobile)
- Touch-friendly navigation and interactive elements

⚡ **Performance**
- Optimized component structure
- Smooth scrolling with hash-based navigation
- Lightweight and fast-loading

🎯 **Professional Sections**
- **Hero/Landing**: Eye-catching introduction with CTA buttons
- **About**: Detailed professional introduction with highlights
- **Tech Stack**: Visually attractive technology showcase with cards
- **Projects**: Portfolio showcase with GitHub links
- **Footer**: Social links and contact information

## 🏗️ Project Structure

```
portfolio/
│
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation component with mobile menu
│   │   ├── Hero.jsx            # Hero/landing section
│   │   ├── About.jsx           # About me section
│   │   ├── TechStack.jsx       # Tech stack showcase
│   │   ├── Projects.jsx        # Projects portfolio
│   │   └── Footer.jsx          # Footer section
│   │
│   ├── styles/
│   │   ├── Navbar.css          # Navbar styling
│   │   ├── Hero.css            # Hero section styling
│   │   ├── About.css           # About section styling
│   │   ├── TechStack.css       # Tech stack styling
│   │   ├── Projects.css        # Projects section styling
│   │   ├── Footer.css          # Footer styling
│   │   └── App.css             # Global app styles
│   │
│   ├── assets/                 # Project images and assets
│   ├── App.js                  # Main App component
│   ├── index.js                # React entry point
│   └── index.css               # Global CSS
│
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   - The portfolio will open at `http://localhost:3000`
   - The page will reload whenever you make changes

## 🛠️ Technologies Used

- **React.js** - UI library and component management
- **JSX** - JavaScript XML for component templates
- **CSS3** - Styling with animations and responsive design
- **HTML5** - Semantic markup
- **JavaScript ES6+** - Modern JavaScript features

## 📋 Component Details

### Navbar
- Sticky navigation with smooth scrolling
- Hamburger menu for mobile devices
- Responsive design with animations
- Contact button with gradient styling

### Hero Section
- Large animated title with gradient text
- Professional introduction text
- Two CTA buttons (Download Resume, LinkedIn Profile)
- Animated background with floating orbs
- Smooth scroll indicator

### About Section
- Professional introduction (5 paragraphs)
- Focus on frontend development and UI/UX
- 4 highlight cards with icons
- Hover effects and animations

### Tech Stack
- 6 technology cards (HTML, CSS, JavaScript, React, Responsive Design, Git)
- Icon-based display
- Hover animations and effects
- Responsive grid layout

### Projects
- 3 project showcases (Mi Store Clone, E-Commerce, Portfolio)
- Project status badges
- Technology tags for each project
- GitHub links for each project
- Hover effects and animations

### Footer
- Company info and social links
- Quick navigation links
- Copyright information
- "Made with React.js" message
- Responsive design

## 🎨 Design Features

### Color Scheme
- **Primary Dark**: #1a1a2e, #0f3460
- **Accent Cyan**: #00d4ff, #0099cc
- **Accent Green**: #00ff88
- **Text Light**: #e0e0e0, #b0b0b0
- **Text Muted**: #a0a0a0, #808080

### Typography
- Main Font: Segoe UI, sans-serif
- Font Sizes: Responsive and scalable
- Font Weights: 400, 500, 600, 700, 800

### Animations
- Smooth fade-in animations
- Hover transitions and effects
- Floating orb background animations
- Button hover effects with transforms
- Scrollbar animations
- Heart beating animation in footer

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px
- **Mobile**: Below 768px
- **Small Mobile**: 480px and below

## ✅ Customization Guide

### Update Personal Information
Edit the following components to add your personal information:

1. **In `components/Navbar.jsx`:**
   - Update the brand name
   - Update email link

2. **In `components/Hero.jsx`:**
   - Update name and subtitle
   - Update LinkedIn profile link
   - Customize resume download

3. **In `components/About.jsx`:**
   - Update about text paragraphs
   - Modify highlights section

4. **In `components/Projects.jsx`:**
   - Update project titles and descriptions
   - Update GitHub links
   - Add or remove projects

5. **In `components/Footer.jsx`:**
   - Update social links
   - Update contact email

### Modify Colors
Update color values in the CSS files to match your preferred color scheme. Key colors are defined in:
- `styles/Navbar.css`
- `styles/Hero.css`
- `styles/About.css`
- etc.

## 📦 Build for Production

To create an optimized production build:

```bash
npm run build
```

This will create a `build` folder with optimized and minified files ready for deployment.

## 🌐 Deployment

### Deploy to Vercel
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically build and deploy

### Deploy to Netlify
1. Build the project: `npm run build`
2. Connect your GitHub repo to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build`

### Deploy to GitHub Pages
1. Update `package.json` with: `"homepage": "https://yourusername.github.io/portfolio"`
2. Install gh-pages: `npm install --save-dev gh-pages`
3. Add deployment scripts to `package.json`
4. Deploy with: `npm run deploy`

## 📄 Available Scripts

- `npm start` - Run the development server
- `npm test` - Run tests
- `npm run build` - Build for production
- `npm run eject` - Eject from Create React App (irreversible)

## 🤝 Contributing

This is a personal portfolio project. Feel free to fork and modify it for your own use.

## 📝 License

This project is open source and available for personal use.

## 👤 Author

**Sandeep Atwal**
- Frontend Web Developer
- Email: sandeep.atwal@example.com
- LinkedIn: [linkedin.com/in/sandeep-atwal](https://www.linkedin.com/in/sandeep-atwal)
- GitHub: [github.com/sandeep-atwal](https://github.com/sandeep-atwal)

## 🙏 Acknowledgments

- React.js documentation and community
- Modern web design principles
- Responsive design best practices

---

Made with ❤️ using React.js

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
#   s a n d e e p - p o r t f o l i o  
 #   s a n d e e p - p o r t f o l i o  
 