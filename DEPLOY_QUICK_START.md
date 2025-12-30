# Quick Deploy to Render - 5 Steps

## Step 1: Push to GitHub (5 minutes)

```bash
git init
git add .
git commit -m "Initial commit"
```

Create repo at: https://github.com/new

```bash
git remote add origin https://github.com/YOUR_USERNAME/cinematch.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy on Render (3 minutes)

1. Go to: https://dashboard.render.com/
2. Click "New +" → "Web Service"
3. Connect GitHub → Select your repo
4. Configure:
   - **Name:** cinematch
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free

## Step 3: Add Environment Variables

Click "Advanced" → Add:

```
MONGODB_URI = mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/cinematch
TMDB_API_KEY = 488d69b6f553507110b021deaa2381bf
NODE_ENV = production
```

Click "Create Web Service"

## Step 4: Update URLs (2 minutes)

After deployment, copy your Render URL (e.g., `https://cinematch.onrender.com`)

Edit `update-urls.js`:
```javascript
const RENDER_URL = 'https://cinematch.onrender.com'; // Your actual URL
```

Run:
```bash
node update-urls.js
git add .
git commit -m "Update URLs for production"
git push
```

## Step 5: Test! 🎉

Open: `https://cinematch.onrender.com`

Test:
- ✅ Quiz
- ✅ Face detection
- ✅ Trailers
- ✅ Contact form
- ✅ Login/Signup

**Done!** Your app is live! 🚀

---

## Important Notes

⚠️ **Free tier sleeps after 15 min** - First request takes 30-60 seconds
✅ **MongoDB Atlas** - Make sure Network Access allows `0.0.0.0/0`
✅ **Auto-deploy** - Every git push triggers new deployment

Full guide: See `RENDER_DEPLOYMENT.md`
