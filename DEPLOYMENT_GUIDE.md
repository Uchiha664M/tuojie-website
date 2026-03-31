# Tuojie Jobs - Deployment Guide

## 🚀 Quick Deployment Options

Your Tuojie Jobs application is **production-ready** and can be deployed to any of these platforms:

### Option 1: Vercel (Recommended for Next.js)
1. Push code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Click "Import Project" and select your repository
4. Vercel will auto-detect Next.js and deploy
5. **Live in ~2 minutes!**

### Option 2: Netlify
1. Push code to GitHub
2. Visit [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import existing project"
4. Select your repository
5. Deploy!

### Option 3: Railway
1. Push code to GitHub
2. Visit [railway.app](https://railway.app)
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Railway will build and deploy

### Option 4: Manual Deployment
```bash
# Build the production bundle
npm run build

# Start the production server
npm start
```

## 📝 Before Deploying

### 1. Set Environment Variables
All platforms allow you to set environment variables in their dashboard:

```
NEXT_PUBLIC_INSFORGE_URL=https://your-project.insforge.dev
NEXT_PUBLIC_INSFORGE_ANON_KEY=your-anon-key-here
```

### 2. Create InsForge Backend (Optional)
The app currently uses mock data and works perfectly without a backend. To enable real authentication and database:

1. Visit [insforge.dev](https://insforge.dev)
2. Create a new project
3. Copy the URL and anon key to your environment variables
4. Redeploy

## 🎨 Current Features Working
- ✅ Beautiful responsive UI
- ✅ Job listings and search
- ✅ Job detail pages
- ✅ Chat interface
- ✅ Profile builder
- ✅ Onboarding flow
- ✅ Dark mode design
- ✅ Mobile-optimized with bottom navigation

## 📊 Tech Stack
- **Framework**: Next.js 16.2.1
- **UI**: Tailwind CSS 4
- **Backend**: InsForge SDK (configured, using mock data)
- **Deployment**: Production-ready build

## 🔗 Post-Deployment Steps

After deploying:
1. Test all pages work correctly
2. Configure custom domain (optional)
3. Set up InsForge backend for live data (optional)
4. Share your live URL!

---
**Note**: The application is fully functional with mock data. Backend integration is optional and can be added anytime.
