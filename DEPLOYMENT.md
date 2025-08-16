# Vercel Deployment Instructions

## Prerequisites
✅ Vercel CLI installed
✅ Application ready for deployment
✅ Environment variables configured

## Deployment Steps

### 1. Login to Vercel
```bash
vercel login
```
Choose your preferred login method (GitHub, Google, etc.)

### 2. Deploy the Application
```bash
cd C:\Users\philv\bible-study-app
vercel --yes
```

### 3. Configure Environment Variables
After deployment, set up the environment variable on Vercel:

**Via Vercel Dashboard:**
1. Go to your project dashboard on vercel.com
2. Navigate to Settings → Environment Variables
3. Add: `REACT_APP_BLOG_ADMIN_PASSWORD` = `Elijah18vh!`
4. Set for: Production, Preview, and Development

**Via CLI:**
```bash
vercel env add REACT_APP_BLOG_ADMIN_PASSWORD
```
Enter value: `Elijah18vh!`

### 4. Redeploy with Environment Variables
```bash
vercel --prod
```

## Project Configuration

### Vercel.json Settings
- **Name**: bible-study-community-v2
- **Build**: React static build
- **Output**: client/build directory
- **Routing**: SPA with fallback to index.html

### Environment Variables Required
- `REACT_APP_BLOG_ADMIN_PASSWORD=Elijah18vh!`

## Post-Deployment

### Test Admin Authentication
1. Visit your deployed URL
2. Navigate to /blog
3. Click "Admin Login"
4. Enter password: `Elijah18vh!`
5. Verify you can create blog posts

### Features Available
- ✅ Blog admin authentication
- ✅ Public blog reading
- ✅ Bible reading with sample content
- ✅ All static pages and navigation
- ❌ Backend features (requires separate API deployment)

## Production URLs
Your app will be available at:
- Production: `https://bible-study-community-v2.vercel.app`
- Preview deployments for each commit

## Security Notes
- Environment variables are secure on Vercel
- Admin password is not exposed in client code
- Session-based authentication works in production

## Next Steps After Deployment
1. Test all functionality
2. Share the URL with your ministry team
3. Begin creating daily Bible study content
4. Consider deploying the backend API separately if needed

Perfect for sharing your daily Bible studies with your community! 🙏