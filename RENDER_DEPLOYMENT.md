# Deploy CineMatch to Render - Complete Guide

Deploy your full-stack movie recommender website to Render for FREE!

## Prerequisites

✅ GitHub account (free)
✅ Render account (free) - Sign up at https://render.com
✅ MongoDB Atlas account (already set up)

---

## Step 1: Prepare Your Code

### 1.1 Update API URLs for Production

Open `script.js` and `admin.html` - we'll update URLs after deployment.

### 1.2 Verify package.json

Your `package.json` should have:
```json
{
  "scripts": {
    "start": "node server.js"
  }
}
```
✅ Already configured!

---

## Step 2: Push to GitHub

### 2.1 Initialize Git (if not done)
```bash
git init
git add .
git commit -m "Initial commit - CineMatch project"
```

### 2.2 Create GitHub Repository
1. Go to: https://github.com/new
2. Repository name: `cinematch-movie-recommender`
3. Make it **Public** or **Private**
4. Click "Create repository"

### 2.3 Push Your Code
```bash
git remote add origin https://github.com/YOUR_USERNAME/cinematch-movie-recommender.git
git branch -M main
git push -u origin main
```

---

## Step 3: Deploy on Render

### 3.1 Create New Web Service
1. Go to: https://dashboard.render.com/
2. Click "New +" → "Web Service"
3. Connect your GitHub account (if not connected)
4. Select your repository: `cinematch-movie-recommender`
5. Click "Connect"

### 3.2 Configure Web Service

**Basic Settings:**
- **Name:** `cinematch` (or any name you like)
- **Region:** Choose closest to you
- **Branch:** `main`
- **Root Directory:** Leave empty
- **Runtime:** `Node`
- **Build Command:** `npm install`
- **Start Command:** `npm start`

**Instance Type:**
- Select **Free** (0$/month)

### 3.3 Add Environment Variables

Click "Advanced" → Add Environment Variables:

1. **MONGODB_URI**
   - Value: Your MongoDB Atlas connection string
   - Example: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/cinematch?retryWrites=true&w=majority`

2. **TMDB_API_KEY**
   - Value: `488d69b6f553507110b021deaa2381bf`

3. **NODE_ENV**
   - Value: `production`

### 3.4 Deploy!
- Click "Create Web Service"
- Wait 2-5 minutes for deployment
- Your app will be live at: `https://cinematch.onrender.com` (or your chosen name)

---

## Step 4: Update Frontend URLs

After deployment, you'll get a URL like: `https://cinematch.onrender.com`

### 4.1 Update script.js

Replace all `http://localhost:3000` with your Render URL:

**Find and replace:**
```javascript
// OLD
'http://localhost:3000/api/movies/recommend'
'http://localhost:3000/api/contact'
'http://localhost:3000/api/login'
'http://localhost:3000/api/signup'

// NEW (replace with your actual Render URL)
'https://cinematch.onrender.com/api/movies/recommend'
'https://cinematch.onrender.com/api/contact'
'https://cinematch.onrender.com/api/login'
'https://cinematch.onrender.com/api/signup'
```

### 4.2 Update admin.html

Replace:
```javascript
// OLD
'http://localhost:3000/api/admin/users'
'http://localhost:3000/api/admin/contacts'

// NEW
'https://cinematch.onrender.com/api/admin/users'
'https://cinematch.onrender.com/api/admin/contacts'
```

### 4.3 Push Updates
```bash
git add .
git commit -m "Update API URLs for production"
git push
```

Render will automatically redeploy (takes 2-3 minutes).

---

## Step 5: Test Your Deployment

1. **Open your website:** `https://cinematch.onrender.com`
2. **Test features:**
   - ✅ Quiz recommendations
   - ✅ Face detection
   - ✅ Watch trailers
   - ✅ Contact form
   - ✅ User signup/login
3. **Admin dashboard:** `https://cinematch.onrender.com/admin`

---

## Important Notes

### Free Tier Limitations
- ⚠️ **Spins down after 15 minutes of inactivity**
- ⚠️ **First request after sleep takes 30-60 seconds**
- ✅ **750 hours/month free** (enough for personal use)
- ✅ **Automatic HTTPS**
- ✅ **Automatic deployments from GitHub**

### Keep Your App Awake (Optional)
Use a service like UptimeRobot (free) to ping your app every 5 minutes:
1. Go to: https://uptimerobot.com/
2. Add monitor: `https://cinematch.onrender.com`
3. Check interval: 5 minutes

### MongoDB Atlas
- Make sure your MongoDB Atlas allows connections from anywhere:
  - Network Access → Add IP: `0.0.0.0/0`

---

## Troubleshooting

### "Application failed to respond"
- Check Render logs: Dashboard → Your Service → Logs
- Verify environment variables are set correctly
- Make sure MongoDB connection string is correct

### "CORS error"
- Already handled in `server.js` with `app.use(cors())`

### "Trailer not working"
- Trailers use hardcoded database, should work offline
- Check browser console for errors

### "MongoDB connection error"
- Verify MONGODB_URI in Render environment variables
- Check MongoDB Atlas network access (allow 0.0.0.0/0)
- Make sure database user has correct permissions

---

## Your Deployed URLs

After deployment, you'll have:

- **Main Website:** `https://cinematch.onrender.com`
- **Admin Dashboard:** `https://cinematch.onrender.com/admin`
- **API Endpoints:**
  - `POST /api/signup`
  - `POST /api/login`
  - `POST /api/contact`
  - `POST /api/movies/recommend`
  - `GET /api/movies/:movieTitle/trailer`
  - `GET /api/admin/users`
  - `GET /api/admin/contacts`

---

## Next Steps

1. ✅ Share your website URL with friends!
2. ✅ Add custom domain (optional, Render supports this)
3. ✅ Monitor usage in Render dashboard
4. ✅ Check MongoDB Atlas for stored data

---

## Cost Summary

- **Render Web Service:** FREE (750 hours/month)
- **MongoDB Atlas:** FREE (512MB storage)
- **TMDB API:** FREE (1,000 requests/day)
- **Total:** $0/month 🎉

---

## Support

If you encounter issues:
1. Check Render logs
2. Check browser console (F12)
3. Verify all environment variables
4. Test MongoDB connection

Your CineMatch project is now live! 🎬🚀
