# Clearshot - Enterprise GenAI Training Platform

A modern Next.js application for enterprise GenAI training services, featuring contact management, career applications, and comprehensive lead tracking.

## 🚀 Features

- **Enterprise GenAI Training Pages** - Comprehensive training program information
- **Contact Management** - Advanced contact forms with email notifications
- **Career Applications** - Job application system with database storage
- **Lead Tracking** - Google Sheets integration for lead management
- **Email Automation** - Beautiful HTML email templates via Resend
- **Database Integration** - PostgreSQL with Prisma ORM
- **Modern UI** - Responsive design with Tailwind CSS and Radix UI

## 🛠 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Database**: PostgreSQL (Neon Cloud)
- **ORM**: Prisma
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Email**: Resend API
- **Sheets Integration**: Google Sheets API
- **Validation**: Zod
- **TypeScript**: Full type safety

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- PostgreSQL database (Neon Cloud configured)
- Resend API key
- Google Sheets service account

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
# or
yarn install
```

### 2. Environment Setup

Copy the `.env.example` to `.env` and configure:

```bash
# Database
DATABASE_URL="your_postgresql_connection_string"

# Google Sheets Integration
SHEET_ID="your_google_sheet_id"
GOOGLE_CLIENT_EMAIL="your_service_account_email"
GOOGLE_PRIVATE_KEY="your_private_key"

# Email Configuration
RESEND_API_KEY="your_resend_api_key" 
RECEIVER_EMAIL="recipient@cleershot.com"

# App Configuration
NEXT_PUBLIC_API_BASE_URL="http://localhost:3000"
```

### 3. Database Setup

```bash
# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push

# (Optional) Open Prisma Studio to view data
npx prisma studio
```

### 4. Run Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📡 API Endpoints

### Contact API (`/api/contact`)
- **POST**: Submit contact form
- **Features**: Email notifications, Google Sheets logging, database storage

### Careers API (`/api/careers`)  
- **POST**: Submit career application
- **GET**: Retrieve all applications
- **Features**: Application tracking, database storage

## 🗄 Database Schema

- **ContactSubmission**: Stores contact form submissions
- **CareerApplication**: Stores job applications  
- **User**: User management (future use)

## 📊 Integrations

### Google Sheets
Contact form submissions are automatically logged to Google Sheets for lead tracking.

### Email Automation  
Modern, responsive email templates sent via Resend API for all contact submissions.

### Database Storage
All form submissions stored in PostgreSQL for analytics and follow-up.

## 🎨 Pages

- `/` - Homepage with company information
- `/genai-trainings` - GenAI training program details
- Contact forms integrated throughout

## 📁 Project Structure

```
├── app/
│   ├── api/
│   │   ├── contact/
│   │   └── careers/
│   ├── genai-trainings/
│   └── layout.tsx
├── components/
│   ├── sections/
│   ├── ui/
│   └── genai-trainings/
├── lib/
│   ├── db.ts
│   ├── googlesheets.ts
│   └── utils.ts
├── prisma/
│   └── schema.prisma
└── public/
```

## 🚀 Deployment

The application is optimized for deployment on Vercel:

```bash
npm run build
npm run start
```

## 🔧 Development

### Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production  
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npx prisma studio` - Database GUI

### Environment Variables

All sensitive configuration is handled through environment variables. See `.env.example` for required variables.

## 📝 License

Proprietary - Clearshot Technologies

---

Built with ❤️ by the Clearshot team
