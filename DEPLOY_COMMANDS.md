# Quick Deployment Commands

## 1. Login to Vercel (First Time Only)
```bash
vercel login
```

## 2. Deploy the Application
```bash
cd C:\Users\philv\bible-study-app
vercel --yes
```

## 3. Add Environment Variable
```bash
vercel env add REACT_APP_BLOG_ADMIN_PASSWORD
# When prompted, enter: Elijah18vh!
```

## 4. Deploy to Production
```bash
vercel --prod
```

## Alternative: Use the Deploy Script
```bash
# Run the automated script
deploy.bat
```

## Verification Steps
1. Visit your Vercel project URL
2. Navigate to `/blog` 
3. Test admin login with password: `Elijah18vh!`
4. Verify you can create/edit blog posts

## Environment Variable Setup via Dashboard
1. Go to vercel.com → Your Project → Settings
2. Click "Environment Variables"
3. Add: `REACT_APP_BLOG_ADMIN_PASSWORD` = `Elijah18vh!`
4. Select: Production, Preview, Development
5. Redeploy: `vercel --prod`

Your Bible study platform will be live and ready for ministry use! 🙏