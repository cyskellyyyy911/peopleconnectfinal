# Garena People Connect

A modern enterprise event management platform with user authentication, data analytics dashboard, and admin panel functionality.

## ✨ Features

- 🔐 **User Authentication System** - Secure Session-based login
- 📊 **Interactive Analytics Dashboard** - Real-time data visualization using Chart.js
- 👥 **User Management** - Complete CRUD operations and role-based permissions
- 🛠️ **Admin Panel** - User credential management and system statistics
- 📱 **Responsive Design** - Compatible with desktop and mobile devices
- 🔒 **Security Features** - Helmet security headers, Session management, permission control

## 🚀 Quick Start

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

### Start Production Server

```bash
npm start
```

Visit http://localhost:3000 to view the application

## 🔑 Default Login Credentials

### Administrator Account
- **Username:** admin
- **Password:** garena2025
- **Permissions:** Administrator (can access all features)

### Regular User Accounts
- **Username:** user | **Password:** connect2025
- **Username:** manager | **Password:** people2025  
- **Username:** guest | **Password:** demo2025

## 📁 Project Structure

```
People Connect/
├── public/                 # Static files directory
│   ├── index.html         # Main page
│   ├── login.html         # Login page
│   ├── graphs.html        # Analytics dashboard
│   ├── admin.html         # Admin panel
│   ├── style.css          # Style files
│   ├── script.js          # Main page scripts
│   ├── auth.js            # Authentication scripts
│   ├── admin.js           # Admin functionality scripts
│   └── assets/            # Resource files
├── server.js              # Express server main file
├── package.json           # Project configuration and dependencies
├── .env                   # Environment variables configuration
└── README.md              # Project documentation
```

## 🔌 API Endpoints

### Authentication Related
- `POST /api/login` - User login
- `POST /api/logout` - User logout
- `GET /api/user` - Get current user information
- `GET /api/auth/check` - Check authentication status

### Admin Functions
- `GET /api/admin/users` - Get all users
- `POST /api/admin/users` - Create new user
- `PUT /api/admin/users/:username` - Update user information
- `DELETE /api/admin/users/:username` - Delete user
- `GET /api/admin/stats` - Get user statistics

## 🛠️ Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **express-session** - Session management
- **bcryptjs** - Password encryption
- **helmet** - Security middleware
- **cors** - Cross-Origin Resource Sharing

### Frontend
- **HTML5** - Page structure
- **CSS3** - Styling and animations
- **Vanilla JavaScript** - Interactive logic
- **Chart.js** - Data visualization

## 🔧 Development Tools

- **nodemon** - Auto-restart server during development
- **dotenv** - Environment variable management

## 📝 Environment Configuration

Copy the `.env` file and modify the configuration as needed:

```env
PORT=3000
NODE_ENV=development
SESSION_SECRET=your-secret-key-here
```

## 🚢 Deployment

### Production Environment Setup

1. Set environment variables:
   ```bash
   export NODE_ENV=production
   export PORT=80
   export SESSION_SECRET=your-production-secret
   ```

2. Start the application:
   ```bash
   npm start
   ```

### Docker Deployment (Optional)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## 🤝 Contributing

Welcome to submit Issues and Pull Requests to improve the project!

## 📄 License

MIT License - See [LICENSE](LICENSE) file for details

## 📞 Support

If you have any questions, please contact the development team or submit an Issue.

---

© 2024 Garena People Connect Team