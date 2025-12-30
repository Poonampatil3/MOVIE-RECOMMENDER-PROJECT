# TMDB API Setup Guide

Get your FREE TMDB (The Movie Database) API key in 2 minutes!

## Step 1: Create TMDB Account
1. Go to: https://www.themoviedb.org/signup
2. Fill in your details:
   - Username
   - Email
   - Password
3. Click "Sign Up"
4. Verify your email (check inbox)

## Step 2: Request API Key
1. Login to TMDB
2. Go to: https://www.themoviedb.org/settings/api
3. Click "Request an API Key"
4. Choose "Developer" option
5. Accept the terms

## Step 3: Fill Application Form
Fill in the form with these details:

**Type of Use:** Website

**Application Name:** CineMatch Movie Recommender

**Application URL:** http://localhost:3000

**Application Summary:**
```
A personality-driven movie recommendation website that suggests movies based on user preferences and mood detection. Uses TMDB API to fetch movie trailers.
```

Click "Submit"

## Step 4: Copy Your API Key
1. Your API key will be displayed immediately
2. Copy the "API Key (v3 auth)" - looks like:
   ```
   a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6
   ```

## Step 5: Add to Your Project
1. Open `.env` file in your project
2. Replace `YOUR_TMDB_API_KEY` with your actual key:
   ```
   TMDB_API_KEY=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6
   ```
3. Save the file

## Step 6: Restart Server
```bash
npm start
```

## ✅ Done! Test Your Trailers

1. Open: http://localhost:3000
2. Complete the quiz or use face detection
3. Click "Watch Trailer" button
4. Trailer should open in YouTube!

## API Limits (FREE Forever)

- ✅ **1,000 requests per day** - FREE
- ✅ **No credit card required**
- ✅ **Official movie trailers**
- ✅ **Movie posters, ratings, descriptions**
- ✅ **Never expires**

## Benefits of TMDB API

1. **More accurate** - Searches TMDB database first, then gets official trailer
2. **Better quality** - Official trailers only
3. **More data** - Can also get movie posters, ratings, cast, etc.
4. **Reliable** - TMDB is the industry standard for movie data
5. **FREE forever** - No payment required

## Troubleshooting

### "Trailer not available" error
- Make sure you added your API key to `.env`
- Restart the server after updating `.env`
- Check if the API key is correct (no extra spaces)

### "Invalid API key" error
- Copy the API Key (v3 auth), not the API Read Access Token
- Make sure you verified your email
- Check if the key is active in TMDB settings

### "Movie not found" error
- The movie might not be in TMDB database
- Try a different movie or use the quiz

## Need Help?

- TMDB API Docs: https://developers.themoviedb.org/3
- TMDB Support: https://www.themoviedb.org/talk
- Check server console for error messages
