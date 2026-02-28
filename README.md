# CourseHub - Online Course Selection & Scheduling Platform

A modern, full-featured course management and scheduling platform built with React, TypeScript, and Vite. This application allows students to browse courses, register for classes, manage their schedules, and administrators to create and manage courses.

## ✨ Features

### For Students:
- 📚 Browse available courses by department
- 📝 Register for courses with conflict detection
- 📅 View weekly schedule calendar
- 👤 Manage profile information
- ⚡ Real-time conflict checking for time overlaps

### For Administrators:
- ➕ Create and manage courses
- 📊 View enrollment statistics
- 👥 Monitor student registrations
- 🎯 Dashboard with analytics

## 🚀 Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Tailwind CSS 4** - Styling
- **Lucide React** - Icons
- **Framer Motion** - Animations
- **date-fns** - Date utilities

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Deployment to Vercel

This project is configured for Vercel deployment with proper SPA routing support.

### Deploy with Vercel CLI:

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Deploy with GitHub:

1. Push your code to GitHub
2. Import the project in [Vercel Dashboard](https://vercel.com/new)
3. Vercel will automatically detect Vite and configure build settings
4. Click "Deploy"

### Build Settings (automatic):
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

The included `vercel.json` ensures all routes are properly handled by the React Router, preventing 404 errors.

## 🔐 Demo Credentials

### Student Account:
- **Email**: student@university.edu
- **Password**: password

### Admin Account:
- **Email**: admin@university.edu
- **Password**: password

## 📁 Project Structure

```
src/
├── components/      # Reusable UI components
│   └── Navigation.tsx
├── contexts/        # React Context providers
│   ├── AuthContext.tsx
│   └── DataContext.tsx
├── pages/          # Page components
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── Dashboard.tsx
│   ├── Courses.tsx
│   ├── CreateCourse.tsx
│   ├── Schedule.tsx
│   └── Profile.tsx
├── types/          # TypeScript type definitions
│   └── index.ts
├── App.tsx         # Main app component
└── main.tsx        # App entry point
```

## 🎯 Key Features Explained

### Schedule Conflict Detection
The app automatically detects scheduling conflicts when students try to register for courses that overlap with their existing courses.

### Local Storage Persistence
User authentication and preferences are stored in localStorage for a seamless experience across sessions.

### Responsive Design
The UI is fully responsive and works on mobile, tablet, and desktop devices.

### Mock Data
The application uses mock data for demonstration purposes. In a production environment, you would connect to a real backend API.

## 🛠️ Development

- **ESLint** for code linting
- **TypeScript** for type checking
- **Vite** for fast development and optimized builds

## 📝 License

MIT License - feel free to use this project for learning or as a template for your own course management system.
