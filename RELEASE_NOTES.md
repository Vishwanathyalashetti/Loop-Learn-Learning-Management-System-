# Release Notes - Loop Learn v1.0.0

We are excited to release **v1.0.0** of **Loop Learn** – a modern, full-stack Learning Management System (LMS) designed for instructors to manage, publish, and monetize courses, and for students to purchase, stream, and track their educational progress.

## Key Features in this Release
* **JWT-Based Authentication**: Secure cookie-based user session handling (student and educator roles supported).
* **Firebase Social Integration**: Seamless sign-in and registration using Google account popups.
* **Course CRUD Operations**: Full course lifecycle management including editing details, thumbnail uploads via Cloudinary, and lecture publishing.
* **Razorpay Payment Integration**: Integrated checkout overlay support with webhook-style signature verification on the backend to enroll students securely.
* **AI-Powered Natural Language Search**: Integrates Google Gemini Flash model to map loose search queries (e.g., "how to build web apps") into strict LMS categories and levels.
* **Interactive Dashboards**:
  - **Educator Dashboard**: Course listings, revenue charts, and enrollment counters.
  - **Student Dashboard**: Completed, in-progress, and newly purchased courses tracking.
* **Responsive Frontend Layout**: Stunning glassmorphism UI styled with Tailwind CSS, supporting multiple viewports.

## Dependencies and Environment
* **Frontend**: React (Vite), Redux Toolkit, React Router v7, React Icons, Recharts.
* **Backend**: Node.js, Express, Mongoose (MongoDB), Nodemailer (for OTPs), Cloudinary SDK, Razorpay SDK, Google GenAI SDK.
