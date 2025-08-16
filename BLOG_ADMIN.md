# Blog Admin Authentication Setup

## Overview
The "My Daily Blog" section now includes admin authentication to protect blog creation and editing capabilities while allowing public read access.

## Admin Setup

### 1. Environment Configuration
The admin password is stored in environment variables for security:

**For Development:**
- File: `client/.env.local` (already created)
- Variable: `REACT_APP_BLOG_ADMIN_PASSWORD=Elijah18vh!`

**For Production Deployment:**
- Set environment variable: `REACT_APP_BLOG_ADMIN_PASSWORD=Elijah18vh!`
- Use your hosting platform's environment variable settings
- **Important:** Keep this password secure and private

### 2. Admin Access
1. Navigate to `/blog` page
2. Click "Admin Login" button
3. Enter the admin password: `Elijah18vh!`
4. Session persists until logout or browser close

### 3. Admin Features
**Admin View:**
- Create new blog posts
- Edit existing posts
- Publish/unpublish posts
- See admin indicator in header
- Logout functionality

**Public View:**
- Read published blog posts
- Follow along with Bible studies
- No creation/editing capabilities

## Security Features
- **Session-based authentication** - No persistent storage of credentials
- **Environment variable protection** - Admin password not in code
- **Simple but secure** - Focused on blog protection, not complex user management
- **Clear permissions** - Admin vs public capabilities clearly separated

## Admin Password
Current admin password: `Elijah18vh!`
**⚠️ Keep this password secure and private!**

## Usage for Ministry
1. **Admin creates posts** - You write and publish daily Bible studies
2. **Community reads** - Visitors can read and follow along
3. **Easy workflow** - Simple interface for your daily study sharing
4. **Secure access** - Only you can create/edit content

Perfect for sharing your daily Bible study insights while maintaining control over content creation.

## Quick Reference

**Admin Login Steps:**
1. Go to `/blog` page
2. Click "Admin Login" button 
3. Enter password: `Elijah18vh!`
4. Create, edit, and publish blog posts
5. Click "Logout" when finished

**For Visitors:**
- Can read all published blog posts
- Cannot create or edit content
- Clean, read-only Bible study experience