# 📝 Content Management System (CMS) Guide

## Overview

The Garena People Connect website now includes a powerful Content Management System that allows administrators to edit website content directly from the admin panel without needing to modify code files.

## 🚀 Features

### ✅ **What's Implemented:**

1. **Dynamic Content Management**
   - Edit website headers, titles, and descriptions
   - Rich text editing with formatting options
   - Real-time content updates
   - Secure admin-only access

2. **Content Areas Available for Editing:**
   - Website header (title and subtitle)
   - Login section (title and description)
   - 2025 tab content (title, image caption, pre-event materials)
   - 2024 tab content (title and materials description)

3. **Rich Text Editor Features:**
   - Bold, italic, underline formatting
   - Hyperlinks
   - Bulleted and numbered lists
   - Clean paste functionality

4. **Admin Interface:**
   - Tabbed admin panel design
   - User management
   - Content management
   - System statistics
   - Activity monitoring

## 🛠️ How to Use the CMS

### Step 1: Access the Admin Panel
1. Navigate to your website's admin panel: `http://localhost:3000/admin`
2. Log in with administrator credentials:
   - **Username:** `admin`
   - **Password:** `garena2025`

### Step 2: Navigate to Content Management
1. Once logged in, you'll see three tabs at the top
2. Click on the **"📝 Content Management"** tab
3. The CMS interface will load with all editable content sections

### Step 3: Edit Content
1. **Website Header:**
   - Edit the main site title and subtitle
   - Changes appear immediately on the main page

2. **Login Section:**
   - Modify the login page title and description
   - Use the rich text editor for formatted descriptions

3. **2025 Tab Content:**
   - Update the tab title
   - Change the group picture caption
   - Edit pre-event materials title and description

4. **2024 Tab Content:**
   - Modify the tab title
   - Update materials section title and description

### Step 4: Save Changes
1. After editing content in any section, click the **"💾 Save"** button
2. You'll see a success message confirming the save
3. Changes are immediately reflected on the main website

## 🔧 Technical Implementation

### Backend Components

1. **Content Data Structure** (`server.js`)
   ```javascript
   let contentData = {
       header: { title: "...", subtitle: "..." },
       login: { title: "...", description: "..." },
       2025: { title: "...", preEventMaterials: {...} },
       2024: { title: "...", materials: {...} }
   };
   ```

2. **API Endpoints:**
   - `GET /api/cms/content` - Retrieve all content
   - `PUT /api/cms/content` - Update specific content
   - `GET /api/cms/content/:section` - Get specific section

### Frontend Components

1. **Admin Interface** (`admin.html`)
   - Tabbed interface with CMS tab
   - Rich text editors using Quill.js
   - Form handling and API integration

2. **Dynamic Content Loading** (`cms-content.js`)
   - Fetches content from CMS API
   - Updates page elements dynamically
   - Handles fallback to static content

3. **Main Page Integration** (`index.html`)
   - Loads CMS content script
   - Elements are updated with CMS data

## 🔒 Security Features

1. **Admin-Only Access:**
   - CMS endpoints require administrator authentication
   - Content editing restricted to admin users only

2. **Session Management:**
   - Secure session-based authentication
   - Automatic timeout for inactive sessions

3. **Input Validation:**
   - Content validation on server side
   - Secure data handling and storage

## 🎯 Usage Examples

### Example 1: Updating the Website Title
1. Go to Admin Panel → Content Management
2. In the "🏠 Website Header" section
3. Change "Site Title" from "Garena People Connect" to "Garena People Connect 2025"
4. Click "💾 Save Header"
5. Main website title updates immediately

### Example 2: Adding Rich Text to Login Description
1. Navigate to "🔐 Login Section"
2. Use the rich text editor to format the description:
   - Add **bold** text for emphasis
   - Create bulleted lists for requirements
   - Add links to additional resources
3. Click "💾 Save Login Content"

### Example 3: Updating Event Information
1. Go to "🎯 2025 Tab Content"
2. Update the "Pre Event Materials Title"
3. Use rich text editor to add formatted description with:
   - Important dates in **bold**
   - Links to external resources
   - Organized bullet points
4. Click "💾 Save 2025 Content"

## 📊 Monitoring and Statistics

The CMS includes monitoring features:

1. **Activity Tracking:**
   - Content update counts
   - Last modification timestamps
   - User activity logs

2. **Statistics Dashboard:**
   - Total content updates
   - System uptime
   - User management stats

## 🔧 Troubleshooting

### Common Issues:

1. **Can't Access CMS Tab:**
   - Ensure you're logged in as an administrator
   - Check that your user role is set to "administrator"

2. **Content Not Saving:**
   - Check browser console for errors
   - Verify server is running
   - Ensure admin session is still active

3. **Rich Text Editor Not Loading:**
   - Check internet connection (Quill.js loads from CDN)
   - Verify browser JavaScript is enabled
   - Try refreshing the page

4. **Changes Not Appearing on Main Site:**
   - Hard refresh the main page (Ctrl+F5)
   - Check that content was actually saved
   - Verify CMS content script is loading

## 🚀 Future Enhancements

Potential improvements for the CMS:

1. **Media Management:**
   - Image upload and management
   - File organization system
   - Media library integration

2. **Advanced Editing:**
   - Full WYSIWYG editor
   - Template management
   - Revision history

3. **User Permissions:**
   - Role-based content editing
   - Approval workflows
   - Content scheduling

4. **Backup and Recovery:**
   - Automatic content backups
   - Version control
   - Rollback functionality

## 📞 Support

For technical support or questions about the CMS:

1. Check this guide first
2. Review server logs for errors
3. Contact the development team
4. Submit issues through the project repository

---

**© 2024 Garena People Connect - CMS Documentation**