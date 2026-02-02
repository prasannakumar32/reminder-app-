# Deployment Instructions

## GitHub Repository Setup

### 1. Create GitHub Repository
1. Go to https://github.com/prasannakumar32/reminder-app-
2. Click "New repository"
3. Repository name: `reminder-app-`
4. Description: "Professional reminder app built with Angular and RxJS"
5. Make it Public
6. Don't initialize with README (we already have one)
7. Click "Create repository"

### 2. Push to GitHub
```bash
# Add remote repository
git remote add origin https://github.com/prasannakumar32/reminder-app-.git

# Push to GitHub
git push -u origin main
```

### 3. GitHub Pages Deployment
```bash
# Build for production
npm run build

# Deploy to GitHub Pages (if using angular-cli-ghpages)
npx angular-cli-ghpages --dir=dist/reminder-app --branch=gh-pages
```

## Alternative Deployment Options

### Netlify
1. Connect GitHub repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist/reminder-app`
4. Deploy automatically on push to main

### Vercel
1. Import GitHub repository
2. Framework preset: Angular
3. Build command: `npm run build`
4. Output directory: `dist/reminder-app`
5. Deploy

### Firebase Hosting
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Initialize Firebase
firebase init hosting

# Deploy
firebase deploy
```

## Environment Variables
No environment variables required for this application.

## Build Commands
```bash
# Development
npm start

# Production build
npm run build

# Test
npm test

# Lint
npm run lint
```

## Notes
- Application is fully client-side
- No backend dependencies
- Works offline after initial load
- Responsive design works on all devices
