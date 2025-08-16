@echo off
echo ========================================
echo  Bible Study Community - Vercel Deploy
echo ========================================

echo.
echo Step 1: Building the application...
cd client
call npm run build
cd ..

echo.
echo Step 2: Deploying to Vercel...
echo (You may need to login to Vercel first)
vercel --yes

echo.
echo Step 3: Setting up environment variables...
echo Please run this command after deployment:
echo vercel env add REACT_APP_BLOG_ADMIN_PASSWORD
echo And enter: Elijah18vh!

echo.
echo Step 4: Production deployment...
echo After setting env vars, run:
echo vercel --prod

echo.
echo ========================================
echo Deployment process initiated!
echo Check vercel.com for your project URL
echo ========================================
pause