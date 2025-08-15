# 🚀 Garena People Connect - Node.js Project Installation Guide

## 📋 Prerequisites

Before getting started, you need to install the following software:

### 1. Install Node.js

#### Windows Users:
1. Visit [Node.js Official Website](https://nodejs.org/)
2. Download and install the latest LTS version (recommended v18.x or higher)
3. Restart the command prompt after installation

#### Verify Installation:
```bash
node --version
npm --version
```

## 🔧 Project Installation Steps

### 1. Install Dependencies
Run in the project root directory:
```bash
npm install
```

This will install the following dependency packages:
- **express** - Web application framework
- **express-session** - Session management
- **bcryptjs** - Password encryption
- **body-parser** - Request body parsing
- **cors** - Cross-origin support
- **helmet** - Security middleware
- **dotenv** - Environment variable management
- **nodemon** - Auto-restart during development (dev dependency)

### 2. Environment Configuration
The project includes a `.env` file with the following default configuration:
```env
PORT=3000
NODE_ENV=development
SESSION_SECRET=garena-people-connect-super-secret-key-2025
```

## 🚀 Start the Project

### Development Mode (Recommended)
```bash
npm run dev
```
Uses nodemon to automatically monitor file changes and restart the server

### Production Mode
```bash
npm start
```
Directly starts the server using node

## 🌐 Access the Application

After successful startup, you will see the following information:
```
🚀 Garena People Connect server started successfully!
📍 Access URL: http://localhost:3000
🔐 Default admin account: admin / garena2025
📊 Analytics panel: http://localhost:3000/graphs
🛠️  Admin panel: http://localhost:3000/admin
```

### Main Pages:
- **Home**: http://localhost:3000
- **Login**: http://localhost:3000/login
- **Analytics Dashboard**: http://localhost:3000/graphs (requires login)
- **Admin Panel**: http://localhost:3000/admin (requires admin privileges)

## 🔑 Default Login Credentials

### Administrator Account (can access all features)
- **Username**: admin
- **Password**: garena2025

### Regular User Accounts
- **Username**: user, **Password**: connect2025
- **Username**: manager, **Password**: people2025  
- **Username**: guest, **Password**: demo2025

## 🛠️ Development Tools

### Live Reload
In development mode, nodemon automatically restarts the server when files are modified

### Log Viewing
Server logs will display:
- Request information
- Error information
- Authentication status
- API calls

## 🔧 Common Issue Solutions

### Port Already in Use
If port 3000 is occupied, modify the PORT value in the `.env` file:
```env
PORT=3001
```

### Permission Issues
Windows users encountering permission issues should run the command prompt as administrator

### Dependency Installation Failure
Try clearing the cache and reinstalling:
```bash
npm cache clean --force
npm install
```

## 📁 Project Structure Explanation

```
People Connect/
├── server.js              # Express server main file
├── package.json           # Project configuration and dependencies
├── .env                   # Environment variables configuration
├── README.md              # Project documentation
├── SETUP.md               # This installation guide
├── .gitignore             # Git ignore file
└── public/                # Static files directory
    ├── index.html         # Main page
    ├── login.html         # Login page
    ├── graphs.html        # Analytics dashboard
    ├── admin.html         # Admin panel
    ├── *.css              # Style files
    ├── *.js               # Frontend script files
    └── assets/            # Resource files
```

## 🔄 Project Command Explanation

```bash
# Install dependencies
npm install

# Start in development mode (auto-restart)
npm run dev

# Start in production mode
npm start

# View help
npm run
```

## 🎯 Next Steps

1. After starting the project, visit http://localhost:3000
2. Use the admin account to login and experience all features
3. View interactive charts in the analytics dashboard
4. Manage user credentials in the admin panel
5. Modify code and configuration as needed

## 💡 Technical Features

- ✅ RESTful API based on Express.js
- ✅ Session management and user authentication
- ✅ Role-based permission control
- ✅ Responsive frontend design
- ✅ Interactive data visualization
- ✅ Complete user management system
- ✅ Security middleware protection

---

If you have any questions, please check README.md or contact the development team!