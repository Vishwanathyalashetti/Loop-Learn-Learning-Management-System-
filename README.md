# Loop Learn – Full-Stack Online Learning Platform

[![Tech Stack](https://img.shields.io/badge/Stack-MERN-blue.svg)](https://mongodb.com)
[![Vite](https://img.shields.io/badge/Frontend-React%20%2F%20Vite-brightgreen.svg)](https://vite.dev)
[![NodeJS](https://img.shields.io/badge/Backend-Node%20%2F%20Express-green.svg)](https://nodejs.org)
[![License](https://img.shields.io/badge/License-ISC-red.svg)](./LICENSE)

Loop Learn is a highly interactive, production-ready Full-Stack Learning Management System (LMS) designed for modern educators and learners. It provides a robust, monetization-ready ecosystem for creators to publish media-rich course content, and a seamless visual workspace for students to search, purchase, and learn.

---

## 📖 Problem Statement
Traditional online learning portals often suffer from disjointed checkout pipelines, clunky course administration pages, and rigid search algorithms that fail to match student intent. Students face obstacles when attempting to discover relevant resources in large catalogs, while instructors struggle with manual media hosting and lack structured earnings dashboards. 

**Loop Learn** addresses these challenges by offering:
1. **AI-Driven Intelligent Search**: Understanding natural language queries (e.g., "I want to design websites") and matching them to specific course categories ("UI UX Designing") or levels ("Beginner") using Google's Gemini models.
2. **Unified Payments Infrastructure**: Seamless in-context checkout using Razorpay API integration with secure backend verification.
3. **Optimized Media Delivery**: Direct upload pipeline to Cloudinary for instant thumbnail and video management.
4. **Clean Role Isolation**: Distinct pathways for Students and Educators with tailored interactive dashboards.

---

## 🛠️ Technology Stack
* **Frontend**: React.js, Vite (Fast HMR), Redux Toolkit (State Management), React Router v7 (Client Routing), Recharts (Earnings Charts), Tailwind CSS (Aesthetics).
* **Backend**: Node.js, Express.js (REST API server), Mongoose (ODM).
* **Database**: MongoDB Atlas (NoSQL Document Cloud Store).
* **Authentication**: JSON Web Token (JWT) with HTTP-only cookies + Google Firebase Social Login.
* **Integrations**:
  - **Razorpay**: Sandbox API payments checkout and backend signature authentication.
  - **Cloudinary**: Cloud-based storage and asset transformations for thumbnails.
  - **Google Gemini**: Gemini 2.5 Flash model API via the `@google/genai` SDK for category taxonomy extraction.
  - **Nodemailer**: SMTP provider for student verification and OTP password recovery.

---

## 🏗️ System Architecture
The system follows a decoupling model where the React client interacts with the Express server via JSON-over-HTTP API requests. Below is a representation of the Loop Learn system components:

```mermaid
graph TD
    %% Frontend Components
    subgraph Client [React Frontend - Port 5173]
        UI[Tailwind CSS SPA UI]
        RT[Redux Toolkit Store]
        FA[Firebase OAuth client]
        RZ[Razorpay Checkout Script]
    end

    %% Backend Components
    subgraph Server [Express Backend - Port 8000]
        API[Express Routing Engine]
        MW[JWT Authentication Middleware]
        AC[Authentication Controller]
        CC[Course Controller]
        OC[Order & Payment Controller]
        AIC[Gemini AI Controller]
    end

    %% External Services
    subgraph Cloud [External Integrations]
        DB[(MongoDB Database)]
        CLD[Cloudinary Media Storage]
        RZP[Razorpay Sandbox Gateway]
        GEM[Google Gemini AI Engine]
        SMTP[Gmail SMTP Server]
    end

    %% Data Flow Connections
    UI -->|API Requests with HTTP-only Cookie| API
    UI -.->|OAuth Pop-up| FA
    UI -.->|Checkout overlay| RZP
    RT -->|Read State| UI
    
    API --> MW
    MW --> AC
    MW --> CC
    MW --> OC
    MW --> AIC
    
    AC -->|Encrypt & Query| DB
    AC -->|Send Reset OTP| SMTP
    CC -->|Store Metadata| DB
    CC -->|Upload Image| CLD
    OC -->|Initiate/Verify Orders| RZP
    OC -->|Record Enrollment| DB
    AIC -->|Categorize Queries| GEM
    AIC -->|Fetch Matching Courses| DB
```

---

## 🗄️ Database Design Overview
Loop Learn implements 5 primary interrelated MongoDB collections:

### 1. User Schema (`User`)
Stores authentication data, profile details, roles, and course enrollment arrays.
* `name` (String, Required)
* `email` (String, Required, Unique)
* `password` (String, Optional for OAuth accounts)
* `role` (String: `educator` or `student`)
* `photoUrl` (String, Default avatar)
* `enrolledCourses` (Array of ObjectId references to `Course`)
* `resetOtp` / `otpExpires` / `isOtpVerifed` (Password recovery controls)

### 2. Course Schema (`Course`)
Stores metadata about the learning material, price, category, level, and structural lists.
* `title` (String, Required)
* `subTitle` (String)
* `description` (String)
* `category` (String, e.g., "Web Development", "AI/ML")
* `level` (String: `Beginner`, `Intermediate`, `Advanced`)
* `price` (Number, INR)
* `thumbnail` (String, Cloudinary secure URL)
* `enrolledStudents` (Array of ObjectId references to `User`)
* `lectures` (Array of ObjectId references to `Lecture`)
* `creator` (ObjectId reference to `User` educator)
* `isPublished` (Boolean, Catalog control flag)
* `reviews` (Array of ObjectId references to `Review`)

### 3. Lecture Schema (`Lecture`)
Stores content elements belonging to specific courses.
* `lectureTitle` (String, Required)
* `videoUrl` (String, Secure URL hosting the video file)
* `isPreview` (Boolean, Determines if free preview is enabled)

### 4. Review Schema (`Review`)
Manages ratings and student feedback for courses.
* `user` (ObjectId reference to `User`)
* `course` (ObjectId reference to `Course`)
* `rating` (Number, 1-5 scale)
* `comment` (String)

### 5. Order Schema (`Order`)
Tracks payment status.
* `courseId` (ObjectId reference to `Course`)
* `userId` (ObjectId reference to `User`)
* `amount` (Number)
* `status` (String: `pending`, `paid`, `failed`)
* `paymentId` (String)

---

## 🔒 Authentication Flow
1. **Traditional Registration & Login**:
   - User inputs email and credentials.
   - Backend hashes password using `bcryptjs` and signs a JSON Web Token containing the `userId`.
   - The token is sent to the client and stored in an secure `HTTP-only Cookie` named `token`, protecting the session from XSS attacks.
2. **Google OAuth Integration**:
   - User signs in via Firebase Client SDK pop-up.
   - Client extracts profile parameters (`name`, `email`) and sends them to the backend `/api/auth/googlesignup`.
   - Backend creates/authenticates the account and issues the JWT HTTP-only cookie.
3. **Password Reset (OTP)**:
   - User requests OTP. Backend mails a 4-digit code using `nodemailer` and sets validation expiry.
   - User verifies OTP, gaining permissions to reset their credential securely.

---

## 🧑‍💻 User Workflows

### Student Learning Workflow
```
[Explore Catalog] ──> [View Details] ──> [Razorpay Checkout] ──> [Start Stream] ──> [Leave Review]
```
1. **Catalog Exploration**: Students search courses using keyword matching or the Gemini-powered AI input.
2. **Checkout Overlay**: Clicking "Enroll Now" calls the backend to establish a Razorpay Order ID, opening the payment module.
3. **Instant Enrollment**: Upon transaction verification on the backend, the course ID is appended to the student's `enrolledCourses` array.
4. **Learning Console**: HTML5 video rendering interface with sidebar lecture switching.

### Instructor (Educator) Workflow
```
[Create Course Outline] ──> [Upload Thumbnail] ──> [Add Lectures] ──> [Publish Course] ──> [Track Analytics]
```
1. **Course Creation**: Create a course draft specifying titles, price, level, and category.
2. **Lecture Management**: Create and append multiple lectures to the course.
3. **Publishing**: Toggle the publishing switch to make it live in the catalog.
4. **Analytics**: The Educator Dashboard displays real-time statistics of enrolled students and total earnings using responsive graph widgets.

---

## 🤖 AI-Powered Search
Instead of strict string queries, the search bar integrates Google Gemini 2.5 Flash. 
- **Intent Extraction**: If a user searches for *"I want to learn how to deploy neural networks"*, the query is sent to `/api/ai/search`.
- **Classification**: Gemini analyzes the prompt and returns a single token (e.g. `AI/ML` or `Advanced`).
- **Query Resolution**: The database is queried for records containing these classified concepts. If none are found, it falls back to standard text indexing, ensuring no blank screens.

---

## 🌐 API Overview

### Auth Route (`/api/auth`)
* `POST /signup` - Register traditional account.
* `POST /login` - Login traditional account, issues JWT cookie.
* `POST /googlesignup` - Verify and register/login Firebase OAuth user.
* `POST /sendotp` - Email password recovery OTP.
* `POST /verifyotp` - Validate OTP token.
* `POST /resetpassword` - Apply new password credential.
* `POST /logout` - Clear HTTP-only cookie.

### Course Route (`/api/course`)
* `POST /create` - Create a course draft (Educator only).
* `GET /getcreator` - List educator's owned courses (Educator only).
* `POST /edit/:courseId` - Update course metadata (Educator only).
* `POST /addlecture/:courseId` - Add a lecture video/details (Educator only).
* `GET /getcourses` - Retrieve all published courses.
* `GET /viewcourse/:courseId` - Retrieve course details and student verification.
* `POST /editlecture/:courseId/:lectureId` - Modify lecture parameters (Educator only).

### Payment Route (`/api/payment`)
* `POST /createorder` - Generate Razorpay Order ID.
* `POST /verifypayment` - Verify transaction authenticity and auto-enroll student.

### AI Route (`/api/ai`)
* `POST /search` - Natural language query classification via Google Gemini Flash.

---

## ⚙️ Setup Instructions

### Prerequisites
* **Node.js** (v18 or higher)
* **MongoDB** (Atlas account or local daemon)
* **Razorpay** Account (Test Keys)
* **Cloudinary** Account (Free tier)
* **Firebase Console** (App configuration setup)

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/LoopLearn.git
   cd LoopLearn
   ```
2. Configure Environment Variables:
   - Create `.env` inside `backend/` using the [.env.example](file:///c:/Users/VISHWANATH%20M%20Y/Desktop/LMS/LMS%20PROJECT%203SEM/backend/.env.example) template.
   - Create `.env` inside `frontend/` using the [.env.example](file:///c:/Users/VISHWANATH%20M%20Y/Desktop/LMS/LMS%20PROJECT%203SEM/frontend/.env.example) template.

3. Install dependencies and run locally:
   ```bash
   # Terminal 1: Backend Server
   cd backend
   npm install
   npm run dev

   # Terminal 2: Frontend Client
   cd ../frontend
   npm install
   npm run dev
   ```
4. Access the application in your browser at `http://localhost:5173`.

---

## 🚀 Deployment Instructions
* **Backend**: Easily hostable on **Render**, **Heroku**, or **AWS Elastic Beanstalk**. Configure environmental secrets in the host dashboard.
* **Frontend**: Deployable to **Vercel**, **Netlify**, or **GitHub Pages**. Ensure you configure `VITE_FIREBASE_APIKEY` and `VITE_RAZORPAY_KEY_ID`.
* **Database**: MongoDB Atlas cloud cluster. Make sure to whitelist target backend production IP addresses.

---

## 📸 Screenshots
The following section showcases Loop Learn's functional interface screens:

### 1. Home Page
![Home Page](./screenshots/home.png)

### 2. Login Page
![Login Page](./screenshots/login.png)

### 3. Registration Page
![Registration Page](./screenshots/register.png)

### 4. Course Catalog
![Course Catalog](./screenshots/courses.png)

### 5. Course Details Page
![Course Details Page](./screenshots/course-details.png)

### 6. Instructor Dashboard
![Instructor Dashboard](./screenshots/instructor-dashboard.png)

### 7. Student Dashboard
![Student Dashboard](./screenshots/student-dashboard.png)

### 8. Course Creation Page
![Course Creation Page](./screenshots/create-course.png)

### 9. Payment Checkout Page
![Payment Checkout Page](./screenshots/payment.png)

### 10. User Profile Page
![User Profile Page](./screenshots/profile.png)

---

## 🔮 Future Enhancements
* **Interactive Coding Playgrounds**: Integrated compiler/sandbox for real-time practice.
* **Live Q&A Chat**: WebSocket support for direct chat between students and instructors during active courses.
* **PDF Certificate Autogeneration**: Automating certificate issues upon course progress hitting 100%.
* **Dark Mode Toggle**: Sleek visual mode switching.
