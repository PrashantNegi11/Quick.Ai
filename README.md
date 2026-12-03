# 🚀 Quick.AI – AI-Powered Content Creation Platform

**Quick.AI** is a full-stack AI-powered SaaS application designed to simplify content creation and image editing through artificial intelligence. It provides multiple AI tools under one platform, allowing users to generate articles, create blog titles, generate images, edit images, and analyze resumes.

The platform combines modern web technologies with AI integrations to deliver an intuitive, responsive, and user-friendly experience.

## ✨ Features

### 🤖 AI-Powered Tools

- **AI Article Generator:** Generate well-structured articles on any given topic.
- **Blog Title Generator:** Create engaging and SEO-friendly blog titles.
- **AI Image Generator:** Generate images using text prompts.
- **Background Remover:** Remove backgrounds from uploaded images.
- **Object Remover:** Remove unwanted objects from images.
- **Resume Analyzer:** Analyze resumes and provide AI-powered feedback and suggestions.

### 👤 User Features

- Secure user authentication and authorization.
- Personalized user dashboard.
- Free and premium subscription-based access.
- Usage tracking and management.
- Responsive and modern user interface.
- Community section to explore shared creations.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL (Neon) |
| Authentication | Clerk |
| AI Integration | AI APIs |
| API Communication | Axios / REST APIs |
| Deployment | Vercel |

## 🏗️ Project Architecture

Quick.AI follows a full-stack client-server architecture.

- **Frontend:** Provides the user interface and handles user interactions.
- **Backend:** Processes API requests, manages application logic, and communicates with AI services.
- **Database:** Stores and manages application-related data.
- **Authentication:** Clerk manages user authentication and secure access.
- **AI Services:** Handle content generation, image processing, and resume analysis.

### Application Workflow

1. Users sign up or log in through Clerk.
2. Users access the dashboard and select an AI tool.
3. The frontend sends requests to the backend.
4. The backend processes the request and interacts with the relevant AI service.
5. The generated results are returned to the frontend.
6. Users can view and manage their AI-generated creations.

## 📁 Project Structure

```text
Quick.Ai/
│
├── backend/          # Node.js and Express backend
│
├── frontend/         # React.js and Vite frontend
│
├── package.json      # Root project configuration
│
└── README.md         # Project documentation
```

## ⚙️ Installation and Setup

Follow these steps to run Quick.AI locally.

### Prerequisites

Make sure you have installed:

- Node.js (LTS version)
- npm
- Git
- A Clerk account
- A Neon PostgreSQL database
- Required AI service API credentials

### 1. Clone the Repository

```bash
git clone https://github.com/PrashantNegi11/Quick.Ai.git

cd Quick.Ai
```

### 2. Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file inside the backend directory and configure the required environment variables.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend

npm install
```

Configure the frontend environment variables in the appropriate `.env` file.

### 4. Run the Application

Start the backend and frontend using the development scripts defined in their respective `package.json` files.

The application will be available at the local development URL displayed by Vite.

## 🔐 Environment Configuration

The application requires environment variables for authentication, database connectivity, and AI services.

Configure the following credentials according to the variable names used in your source code:

**Backend (`backend/.env`)**

```env
PORT=5000
DATABASE_URL=your_neon_database_url

CLERK_SECRET_KEY=your_clerk_secret_key

GEMINI_API_KEY=your_ai_api_key
```

**Frontend (`frontend/.env`)**

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key

VITE_API_URL=your_backend_api_url
```

**Important:** Never commit `.env` files or expose secret API keys in your public repository.

## 🚀 Deployment

Quick.AI can be deployed using modern cloud platforms.

- **Frontend:** Vercel
- **Backend:** Vercel or another Node.js-compatible hosting platform.
- **Database:** Neon Serverless PostgreSQL.
- **Authentication:** Clerk.

Make sure to configure all required environment variables in your deployment platform before deploying.

⭐ If you find this project interesting, consider giving the repository a star!

**Quick.AI – Create Smarter. Create Faster.**
