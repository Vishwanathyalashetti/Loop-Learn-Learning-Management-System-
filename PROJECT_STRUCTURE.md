# Loop Learn – Project Structure

This document details the file and directory layout for **Loop Learn**, explaining the role and purpose of each codebase component.

```
LoopLearn/
├── backend/                       # Express server and database logic
│   ├── configs/                   # Configuration adapters (DB, Mail, Cloudinary, JWT)
│   │   ├── db.js                  # MongoDB database connection
│   │   ├── Mail.js                # Nodemailer SMTP transporter & email templates
│   │   ├── cloudinary.js          # Cloudinary SDK file upload helper
│   │   └── token.js               # JWT generator module
│   ├── controllers/               # Business logic / controller layers
│   │   ├── aiController.js        # Gemini AI-powered course search
│   │   ├── authController.js      # User auth (register, login, password reset)
│   │   ├── courseController.js    # Course CRUD and content management
│   │   ├── orderController.js     # Razorpay orders and payment verification
│   │   ├── reviewController.js    # Student course reviews and ratings
│   │   └── userController.js      # Student/Educator profile details
│   ├── middlewares/               # Custom Express middlewares
│   │   └── isAuth.js              # JWT security access-control layer
│   ├── models/                    # Mongoose database models
│   │   ├── courseModel.js         # Course schema (title, creator, enrolled students)
│   │   ├── lectureModel.js        # Lecture schema (video URLs, notes, titles)
│   │   ├── orderModel.js          # Razorpay orders schema (price, currency, status)
│   │   ├── reviewModel.js         # Ratings schema (score, review comment)
│   │   └── userModel.js           # User schema (roles, auth details, progress)
│   ├── routes/                    # API endpoints mapping
│   │   ├── aiRoute.js             # AI Search endpoints
│   │   ├── authRoute.js           # Signup, login, logout, OTP routes
│   │   ├── courseRoute.js         # Course editing, lectures list, publishes
│   │   ├── paymentRoute.js        # Razorpay creation and verification
│   │   ├── reviewRoute.js         # Add and retrieve reviews
│   │   └── userRoute.js           # Get current user and profile updates
│   ├── .env.example               # Reference environment variables template
│   ├── .gitignore                 # Backend git ignores
│   ├── index.js                   # Application entry point
│   ├── package.json               # Backend script definitions & libraries
│   └── package-lock.json          # Dependency lockfile
│
├── frontend/                      # React SPA (Vite)
│   ├── public/                    # Static browser assets
│   ├── src/                       # Main source tree
│   │   ├── assets/                # Images, brand logos, UI graphics
│   │   ├── components/            # Shared reusable UI elements
│   │   │   ├── About.jsx          # Platform about section component
│   │   │   ├── Card.jsx           # Individual course preview card
│   │   │   ├── Cardspage.jsx      # Flex container of course cards
│   │   │   ├── ExploreCourses.jsx # Catalog visual display component
│   │   │   ├── Footer.jsx         # Footer layout
│   │   │   ├── Logos.jsx          # Partner/feature logos carousel component
│   │   │   ├── Nav.jsx            # Dynamic navigation bar (Responsive)
│   │   │   ├── ReviewCard.jsx     # Individual student testimonial card
│   │   │   ├── ReviewPage.jsx     # List of course reviews
│   │   │   ├── ScrollToTop.jsx    # React Router history helper
│   │   │   └── VideoPlayer.jsx    # Lecture HTML5 player wrap
│   │   ├── customHooks/           # Reusable data-fetching React Hooks
│   │   │   ├── getAllReviews.js   # Fetches database testimonials
│   │   │   ├── getCurrentUser.js  # Reloads user context via session cookie
│   │   │   ├── getCouseData.js    # Fetches catalog lists
│   │   │   └── getCreatorCourseData.js # Fetches courses for instructor admin
│   │   ├── pages/                 # Full screen page views
│   │   │   ├── admin/             # Educator Dashboard views
│   │   │   │   ├── AddCourses.jsx # Adding and managing details of a course
│   │   │   │   ├── Courses.jsx    # List of owned courses
│   │   │   │   ├── CreateCourse.jsx # Creation form for new course
│   │   │   │   ├── CreateLecture.jsx # Form to add lectures to courses
│   │   │   │   ├── Dashboard.jsx  # Student enrollment stats and earning graphics
│   │   │   │   └── EditLecture.jsx # Lecture description / link editor
│   │   │   ├── AllCouses.jsx      # Dynamic courses grid listing
│   │   │   ├── EditProfile.jsx    # User details/avatar update page
│   │   │   ├── EnrolledCourse.jsx # List of student enrolled courses
│   │   │   ├── ForgotPassword.jsx # Password recovery UI
│   │   │   ├── Home.jsx           # Main marketing homepage
│   │   │   ├── Login.jsx          # Login screen (Email/Google Popup)
│   │   │   ├── Profile.jsx        # Account overview screen
│   │   │   ├── SearchWithAi.jsx   # Natural language search query window
│   │   │   ├── SignUp.jsx         # Registrations page (roles select)
│   │   │   ├── ViewCourse.jsx     # Course details page
│   │   │   └── ViewLecture.jsx    # Learning video panel interface
│   │   ├── redux/                 # State management layer
│   │   │   ├── courseSlice.js     # Redux course actions & selectors
│   │   │   ├── lectureSlice.js    # Redux lecture actions & state
│   │   │   ├── reviewSlice.js     # Testimonials state container
│   │   │   ├── store.js           # Central Redux store setup
│   │   │   └── userSlice.js       # Current active user profile state
│   │   ├── utils/                 # Utility libraries
│   │   │   └── Firebase.js        # Firebase SDK integration module
│   │   ├── App.css                # Global components override CSS
│   │   ├── App.jsx                # Router config and global bootstrap
│   │   ├── index.css              # Global styling variables & Tailwind definitions
│   │   └── main.jsx               # React virtual DOM renderer
│   ├── .env.example               # Reference frontend configuration template
│   ├── .gitignore                 # Frontend git ignores
│   ├── eslint.config.js           # ESLint codebase quality configuration
│   ├── index.html                 # App HTML entrypoint
│   ├── jsconfig.json              # VSCode config helper
│   ├── package.json               # Node dependencies & package scripts
│   ├── package-lock.json          # Dependency lockfile
│   └── vite.config.js             # Vite configuration with Tailwind CSS support
│
├── screenshots/                   # Application preview screenshots
└── README.md                      # Professional portfolio presentation documentation
```
