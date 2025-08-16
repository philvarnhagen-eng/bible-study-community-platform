# Bible Study Community Platform

A comprehensive web application that combines personal discipleship with authentic community connection, grounded in biblical truth and sound doctrine.

## 🙏 Vision & Mission

This platform helps believers grow spiritually through personal Bible study while connecting them with others on the same journey. Built with grace and encouragement at the center, it emphasizes spiritual growth through grace rather than performance metrics.

### Biblical Foundation

Based on historic, evangelical interpretation of Scripture, following the doctrinal framework that emphasizes:
- The authority and inspiration of Scripture
- The Trinity and deity of Christ
- Salvation by grace through faith
- The importance of spiritual community and discipleship
- Grace-centered growth over performance-based spirituality

## ✨ Core Features

### Personal Discipleship
- **Daily Bible Reading**: Guided reading plans with AI-generated reflection questions
- **Personal Journaling**: Private spiritual reflection with optional community sharing
- **Progress Tracking**: Grace-centered spiritual growth monitoring
- **Prayer Reminders**: Gentle accountability focused on encouragement

### Community Connection
- **Small Groups**: Discussion spaces for authentic spiritual conversation
- **Prayer Requests**: Secure sharing with trusted community members
- **Testimonies**: Celebrating answered prayers and God's faithfulness
- **Encouragement**: Building genuine relationships through shared experiences

### Export & Summary
- **Weekly Summaries**: Exportable Word documents of spiritual growth
- **Progress Reports**: Encouraging views of your spiritual journey
- **Memory Keeping**: Archive of your growth and God's faithfulness

## 🛠 Technology Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **React Router** for navigation
- **React Query** for state management
- **React Hook Form** for form handling
- **Axios** for API communication

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose
- **JWT** for authentication
- **OpenAI API** for reflection questions
- **BCrypt** for password security

### Additional Tools
- **Concurrently** for development
- **ESLint** for code quality
- **Prettier** for code formatting

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- OpenAI API key (for reflection questions)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bible-study-app
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Environment Setup**
   
   Create `.env` file in the server directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/bible-study-app
   JWT_SECRET=your-super-secret-jwt-key-here
   OPENAI_API_KEY=your-openai-api-key-here
   NODE_ENV=development
   CLIENT_URL=http://localhost:3000
   ```

4. **Start the application**
   ```bash
   npm run dev
   ```

   This will start both the frontend (port 3000) and backend (port 5000) servers.

## 📁 Project Structure

```
bible-study-app/
├── client/                 # React frontend
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── types/         # TypeScript types
│   │   ├── utils/         # Utility functions
│   │   └── hooks/         # Custom React hooks
│   ├── package.json
│   └── tailwind.config.js
├── server/                # Node.js backend
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   ├── middleware/       # Custom middleware
│   ├── utils/            # Utility functions
│   ├── package.json
│   └── server.js
├── package.json          # Root package.json
└── README.md
```

## 🎨 Design Philosophy

### Grace-Centered Approach
- **No Shame or Pressure**: Gentle encouragement for missed days
- **Progress Over Perfection**: Celebrating small steps forward
- **Safe Spaces**: Honest spiritual struggles welcomed
- **Authentic Community**: Real relationships over social metrics

### Biblical Soundness
- AI-generated content reviewed for doctrinal accuracy
- Reflection questions based on sound biblical interpretation
- Community guidelines rooted in Scripture
- Emphasis on grace, truth, and love

## 🔧 Development Scripts

```bash
# Development
npm run dev              # Start both frontend and backend
npm run client          # Start only frontend
npm run server          # Start only backend

# Production
npm run build           # Build frontend for production
npm start              # Start production server

# Utilities
npm run install-all    # Install all dependencies
```

## 🌟 Key Components

### Bible Reading Page (`/bible-reading`)
- Daily passage display with navigation
- Personal reflection notes
- Encouraging progress tracking
- Gentle accountability features

### Journal Page (`/journal`)
- Private spiritual journaling
- Mood tracking with grace
- Optional community sharing
- Search and filter capabilities

### Community Page (`/community`)
- Authentic discussion spaces
- Small group management
- Encouraging interaction features
- Biblical community guidelines

### Prayer Page (`/prayer`)
- Secure prayer request sharing
- Community prayer support
- Testimony celebration
- Trust-level privacy controls

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Rate limiting on API endpoints
- Input validation and sanitization
- Privacy controls for sensitive content

## 📱 Mobile Responsiveness

Designed with mobile-first approach for daily spiritual engagement on any device.

## 🤝 Contributing

This project is built with a ministry heart. Contributions should align with the biblical foundation and grace-centered approach outlined above.

## 📧 Support

For technical issues or spiritual encouragement, please reach out through the community platform or create an issue in the repository.

## 🙏 Prayer Requests

Please pray for:
- Wisdom in developing features that truly serve spiritual growth
- Protection from features that might become legalistic or performance-based
- Unity and authentic community among users
- God's blessing on every person who uses this platform

---

*"As iron sharpens iron, so one person sharpens another." - Proverbs 27:17*

Built with ❤️ for the body of Christ
