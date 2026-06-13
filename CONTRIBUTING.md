# Contributing to Loop Learn

First off, thank you for checking out Loop Learn! Contributions are welcome and highly appreciated. 

To maintain clean and recruiter-friendly codebase standards, please follow the guidelines below when proposing changes.

## Code of Conduct
This project is dedicated to providing an open, welcoming, and professional environment. Please be respectful and supportive of all contributors.

## How to Contribute
1. **Fork the Repository** on GitHub.
2. **Clone the Fork** to your local machine:
   ```bash
   git clone https://github.com/your-username/LoopLearn.git
   cd LoopLearn
   ```
3. **Set Up the Local Environment**:
   - Copy `.env.example` in both `frontend` and `backend` folders to `.env`.
   - Add your local configurations (MongoDB Connection, Firebase client keys, Razorpay Sandbox API keys, Cloudinary upload folders, Gemini API credentials).
   - Install dependencies in both folders:
     ```bash
     # Backend Setup
     cd backend
     npm install

     # Frontend Setup
     cd ../frontend
     npm install
     ```
4. **Create a Feature Branch**:
   ```bash
   git checkout -b feature/awesome-improvement
   ```
5. **Implement and Test Your Changes**:
   - Ensure your code follows existing patterns.
   - Run linter in frontend using `npm run lint`.
6. **Commit with Conventional Messages**:
   - Use clear prefixes such as `feat:`, `fix:`, `docs:`, or `refactor:`.
   - Keep commits logical and granular.
7. **Push to Your Fork**:
   - Push your branch:
     ```bash
     git push origin feature/awesome-improvement
     ```
8. **Submit a Pull Request (PR)**:
   - Provide a clear description of the problem solved and the implementation details.
   - Attach screenshots for UI changes.

## Styling & Coding Standards
- **Frontend**: Clean functional React components, modular Tailwind CSS styles, Redux Toolkit slices for state, and appropriate Axios error handling.
- **Backend**: Express modular routing with controllers, Mongoose schemas, and environment variables for configuration. Never hardcode credentials.
