const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const bodyParser = require('body-parser');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware configuration
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            imgSrc: ["'self'", "data:", "https:"],
            connectSrc: ["'self'"],
            fontSrc: ["'self'"],
            objectSrc: ["'none'"],
            mediaSrc: ["'self'"],
            frameSrc: ["'none'"],
        },
    },
}));

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET || 'garena-people-connect-secret-key-2025',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false, // Set to true in production environment and use HTTPS
        httpOnly: true,
        maxAge: 30 * 60 * 1000 // 30 minutes
    }
}));

// Static file service
app.use(express.static(path.join(__dirname, 'public')));

// Default user data (should use database in actual projects)
let users = {
    'admin': {
        password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // bcrypt hash of 'garena2025'
        role: 'administrator',
        status: 'active',
        fullName: 'System Administrator',
        email: 'admin@garena.com',
        created: new Date().toISOString(),
        lastLogin: null
    },
    'user': {
        password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // bcrypt hash of 'connect2025'
        role: 'employee',
        status: 'active',
        fullName: 'Demo User',
        email: 'user@garena.com',
        created: new Date().toISOString(),
        lastLogin: null
    },
    'manager': {
        password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // bcrypt hash of 'people2025'
        role: 'manager',
        status: 'active',
        fullName: 'Demo Manager',
        email: 'manager@garena.com',
        created: new Date().toISOString(),
        lastLogin: null
    },
    'guest': {
        password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // bcrypt hash of 'demo2025'
        role: 'visitor',
        status: 'active',
        fullName: 'Guest User',
        email: 'guest@garena.com',
        created: new Date().toISOString(),
        lastLogin: null
    }
};

// Authentication middleware
function requireAuth(req, res, next) {
    if (req.session && req.session.user) {
        return next();
    } else {
        return res.status(401).json({ error: 'Login required' });
    }
}

// Administrator permission middleware
function requireAdmin(req, res, next) {
    if (req.session && req.session.user && req.session.user.role === 'administrator') {
        return next();
    } else {
        return res.status(403).json({ error: 'Administrator privileges required' });
    }
}

// Route definitions

// Home page route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Login page
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

// Charts page (requires authentication)
app.get('/graphs', requireAuth, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'graphs.html'));
});

// Admin panel (requires administrator privileges)
app.get('/admin', requireAuth, requireAdmin, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// API routes

// User login
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    
    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password cannot be empty' });
    }
    
    const user = users[username];
    if (!user || user.status !== 'active') {
        return res.status(401).json({ error: 'Incorrect username or password' });
    }
    
    try {
        // Simplified password verification (should use bcrypt comparison in actual projects)
        const validPasswords = {
            'admin': 'garena2025',
            'user': 'connect2025',
            'manager': 'people2025',
            'guest': 'demo2025'
        };
        
        if (validPasswords[username] === password) {
            // Update last login time
            users[username].lastLogin = new Date().toISOString();
            
            // Create session
            req.session.user = {
                username: username,
                role: user.role,
                fullName: user.fullName
            };
            
            res.json({
                success: true,
                message: 'Login successful',
                user: {
                    username: username,
                    role: user.role,
                    fullName: user.fullName
                }
            });
        } else {
            res.status(401).json({ error: 'Incorrect username or password' });
        }
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// User logout
app.post('/api/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ error: 'Logout failed' });
        }
        res.json({ success: true, message: 'Logout successful' });
    });
});

// 获取当前用户信息
app.get('/api/user', requireAuth, (req, res) => {
    res.json({
        success: true,
        user: req.session.user
    });
});

// Check authentication status
app.get('/api/auth/check', (req, res) => {
    if (req.session && req.session.user) {
        res.json({
            authenticated: true,
            user: req.session.user
        });
    } else {
        res.json({
            authenticated: false
        });
    }
});

// Get all users (admin permissions)
app.get('/api/admin/users', requireAuth, requireAdmin, (req, res) => {
    const userList = Object.keys(users).map(username => ({
        username,
        ...users[username],
        password: undefined // Don't return password
    }));
    
    res.json({
        success: true,
        users: userList
    });
});

// Create new user (admin permissions)
app.post('/api/admin/users', requireAuth, requireAdmin, async (req, res) => {
    const { username, password, role, status, fullName, email } = req.body;
    
    if (!username || !password || !role) {
        return res.status(400).json({ error: 'Username, password, and role cannot be empty' });
    }
    
    if (users[username]) {
        return res.status(409).json({ error: 'Username already exists' });
    }
    
    try {
        // In actual projects, should use bcrypt to encrypt passwords
        users[username] = {
            password: password, // Simplified version, should be encrypted in practice
            role: role,
            status: status || 'active',
            fullName: fullName || username,
            email: email || '',
            created: new Date().toISOString(),
            lastLogin: null
        };
        
        res.json({
            success: true,
            message: 'User created successfully',
            user: {
                username,
                role,
                status: status || 'active',
                fullName: fullName || username,
                email: email || ''
            }
        });
    } catch (error) {
        console.error('创建用户错误:', error);
        res.status(500).json({ error: '服务器内部错误' });
    }
});

// 更新用户（管理员权限）
app.put('/api/admin/users/:username', requireAuth, requireAdmin, async (req, res) => {
    const { username } = req.params;
    const { password, role, status, fullName, email } = req.body;
    
    if (!users[username]) {
        return res.status(404).json({ error: '用户不存在' });
    }
    
    try {
        const user = users[username];
        
        // 更新用户信息
        if (password) user.password = password; // 简化版，实际应该加密
        if (role) user.role = role;
        if (status !== undefined) user.status = status;
        if (fullName !== undefined) user.fullName = fullName;
        if (email !== undefined) user.email = email;
        user.modified = new Date().toISOString();
        
        res.json({
            success: true,
            message: '用户更新成功',
            user: {
                username,
                role: user.role,
                status: user.status,
                fullName: user.fullName,
                email: user.email
            }
        });
    } catch (error) {
        console.error('更新用户错误:', error);
        res.status(500).json({ error: '服务器内部错误' });
    }
});

// 删除用户（管理员权限）
app.delete('/api/admin/users/:username', requireAuth, requireAdmin, (req, res) => {
    const { username } = req.params;
    
    if (username === 'admin') {
        return res.status(403).json({ error: '不能删除主管理员账户' });
    }
    
    if (!users[username]) {
        return res.status(404).json({ error: '用户不存在' });
    }
    
    delete users[username];
    
    res.json({
        success: true,
        message: '用户删除成功'
    });
});

// 获取用户统计信息
app.get('/api/admin/stats', requireAuth, requireAdmin, (req, res) => {
    const userArray = Object.values(users);
    const totalUsers = userArray.length;
    const activeUsers = userArray.filter(u => u.status === 'active').length;
    const adminUsers = userArray.filter(u => u.role === 'administrator').length;
    
    // 计算最近7天的登录用户
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const recentLogins = userArray.filter(u => 
        u.lastLogin && new Date(u.lastLogin) > weekAgo
    ).length;
    
    res.json({
        success: true,
        stats: {
            totalUsers,
            activeUsers,
            adminUsers,
            recentLogins
        }
    });
});

// Default content management data
let contentData = {
    header: {
        title: "Garena People Connect",
        subtitle: "Connecting teams, building futures"
    },
    login: {
        title: "🔐 Access Required",
        description: "Please enter the access code to view People Connect materials"
    },
    2025: {
        title: "Garena People Connect 2025",
        groupPicture: {
            src: "assets/2025/Pictures/Group Pic.jpeg",
            alt: "Garena People Connect 2025 Group Picture",
            caption: "Garena People Connect 2025 Team"
        },
        preEventMaterials: {
            title: "📋 Pre Event Materials",
            description: "Prepare for the upcoming 2025 event:",
            sections: {
                eventInfo: {
                    title: "📋 Event Information",
                    items: [
                        { text: "People Connect Agenda", link: "assets/2025/People Connect Agenda.pdf" }
                    ]
                },
                aiAdoption: {
                    title: "🤖 AI Adoption & Implementation",
                    items: [
                        { text: "AI Adoption Memo - VN", link: "assets/2025/Pre Read Materials/(Pre - read) AI Adoption Memo - VN.pdf" },
                        { text: "Why Moderna Merged Its Tech and HR Departments", link: "assets/2025/Pre Read Materials/(Pre-read) AI Adoption - Why Moderna Merged Its Tech and HR Departments.pdf" },
                        { text: "How to Scale GenAI in the Workplace", link: "assets/2025/Pre Read Materials/(Pre-read) AI Adoption - How to Scale GenAI in the Workplace.pdf" }
                    ]
                }
            }
        }
    },
    2024: {
        title: "Garena People Connect 2024",
        materials: {
            title: "📋 Materials",
            description: "Access all event materials from 2024:",
            items: [
                { text: "Event Program Guide", link: "#" },
                { text: "Participant Handbook", link: "#" },
                { text: "AI & Technology Guide", link: "#" },
                { text: "Sustainability Resources", link: "#" }
            ]
        }
    }
};

// CMS API Endpoints

// Get all content (admin permissions)
app.get('/api/cms/content', requireAuth, requireAdmin, (req, res) => {
    res.json({
        success: true,
        content: contentData
    });
});

// Update content (admin permissions)
app.put('/api/cms/content', requireAuth, requireAdmin, (req, res) => {
    try {
        const { section, field, value } = req.body;
        
        if (!section || !field || value === undefined) {
            return res.status(400).json({ error: 'Section, field, and value are required' });
        }
        
        // Navigate to the correct section and update
        const sections = section.split('.');
        let target = contentData;
        
        for (let i = 0; i < sections.length - 1; i++) {
            if (!target[sections[i]]) {
                target[sections[i]] = {};
            }
            target = target[sections[i]];
        }
        
        target[sections[sections.length - 1]] = value;
        
        res.json({
            success: true,
            message: 'Content updated successfully',
            content: contentData
        });
        
    } catch (error) {
        console.error('Content update error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get specific content section
app.get('/api/cms/content/:section', (req, res) => {
    try {
        const { section } = req.params;
        const sections = section.split('.');
        let target = contentData;
        
        for (const sec of sections) {
            if (!target[sec]) {
                return res.status(404).json({ error: 'Content section not found' });
            }
            target = target[sec];
        }
        
        res.json({
            success: true,
            content: target
        });
        
    } catch (error) {
        console.error('Content fetch error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal server error' });
});

// 404 handling
app.use((req, res) => {
    res.status(404).json({ error: 'Page not found' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Garena People Connect server started successfully!`);
    console.log(`📍 Access URL: http://localhost:${PORT}`);
    console.log(`🔐 Default admin account: admin / garena2025`);
    console.log(`📊 Analytics panel: http://localhost:${PORT}/graphs`);
    console.log(`🛠️  Admin panel: http://localhost:${PORT}/admin`);
    console.log(`⏰ Start time: ${new Date().toLocaleString()}`);
});

module.exports = app;