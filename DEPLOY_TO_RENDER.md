# Deployment Guide: Backend to Render + Frontend to Netlify

This guide explains how to deploy the backend to Render and link it with the Netlify frontend.

## Architecture Overview

```
┌─────────────────────────────────────────┐
│   Netlify Frontend (dag-app.netlify.app) │
└────────────────┬────────────────────────┘
                 │
         API calls to /api/*
                 │
                 ▼
┌──────────────────────────────────────────┐
│  Render Backend (dag-backend.onrender.com) │
│  - Express.js server                      │
│  - User authentication                    │
│  - Data persistence                       │
└──────────────────────────────────────────┘
```

## Prerequisites

1. GitHub account with repo linked
2. Render account (https://render.com)
3. Netlify account (already set up)
4. Environment variables ready:
   - `JWT_SECRET` - Generate a strong random string
   - `RESEND_API_KEY` - From Resend account
   - `ADMIN_EMAIL` - Your admin email
   - `SENDER_EMAIL` - Verified sender email from Resend

## Step 1: Deploy Backend to Render

### 1.1 Create Backend Service

1. Go to https://dashboard.render.com
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository (DDAGS)
4. Fill in settings:
   - **Name:** `dag-backend`
   - **Runtime:** Node
   - **Build Command:** `cd backend && npm install`
   - **Start Command:** `cd backend && npm start`
   - **Plan:** Free (or upgrade for persistent uptime)

### 1.2 Add Environment Variables

In the Render dashboard for your service, go to **Environment** and add:

| Key | Value | Notes |
|-----|-------|-------|
| `NODE_ENV` | `production` | Production mode |
| `JWT_SECRET` | *(generate secure random string)* | Use a strong 32+ char string |
| `RESEND_API_KEY` | *(from your Resend account)* | For sending emails |
| `ADMIN_EMAIL` | *(your email)* | Where signup notifications go |
| `SENDER_EMAIL` | *(verified in Resend)* | Email sender address |

**Generate JWT_SECRET:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 1.3 Deploy

1. Click **"Create Web Service"**
2. Render will build and deploy automatically
3. Wait for "Deploy live" notification (usually 2-3 minutes)
4. Note your backend URL: `https://dag-backend.onrender.com`

### Troubleshooting Backend:
- Check **Logs** tab if deployment fails
- Ensure all environment variables are set
- Verify Node version supports your code (14+)

---

## Step 2: Configure Frontend for Backend

### 2.1 Update Frontend Environment

Edit `dag-app/.env.production`:
```env
VITE_RENDER_BACKEND_URL=https://dag-backend.onrender.com
```

(Replace with your actual Render backend URL if different)

### 2.2 Redeploy Frontend to Netlify

```bash
cd c:\Users\USER\OneDrive\Desktop\DDAGS
netlify deploy --prod --dir=dag-app/dist
```

Or manually in Netlify dashboard:
1. Go to https://app.netlify.com/sites/dag-app
2. Redeploy the site with new environment

---

## Step 3: Test the Integration

### 3.1 Test Signup
1. Go to https://dag-app.netlify.app
2. Sign up with a test email
3. Should receive confirmation email
4. Check Render backend logs for success

### 3.2 Test Login
1. Log in with your test account
2. Should see dashboard
3. Check auth tokens working

### 3.3 Monitor Logs
- **Backend logs:** https://dashboard.render.com/web/dag-backend → **Logs**
- **Frontend logs:** Browser DevTools → Network tab

---

## Configuration Reference

### Backend (backend/server.js)
- Listens on `PORT` (default 3001, Render sets via env)
- Uses Express CORS middleware
- Stores user data in `backend/data/users.json`
- Sends emails via Resend API

### Frontend (dag-app/src/utils/api.js)
- Detects environment automatically
- Dev: uses `http://localhost:3001/api`
- Prod: uses `VITE_RENDER_BACKEND_URL/api` (or falls back to Netlify Functions)

### API Endpoints

All endpoints expect Bearer token in `Authorization` header (except login/signup)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/signup` | Create new user |
| POST | `/api/login` | Authenticate user |
| GET | `/api/verify-token` | Check token validity |
| POST | `/api/forgot-password` | Request password reset |
| POST | `/api/reset-password` | Reset password |

---

## Deployment Checklist

- [ ] Backend deployed to Render
- [ ] All env variables set on Render
- [ ] Backend URL verified (check `/api/verify-token`)
- [ ] `.env.production` updated with backend URL
- [ ] Frontend redeployed to Netlify
- [ ] Signup test passed
- [ ] Login test passed
- [ ] Email notifications working

---

## Troubleshooting

### Backend returns 502 error
- Check Render logs for errors
- Verify all environment variables are set
- Restart the service

### Frontend can't reach backend
- Check browser Network tab for actual URL being called
- Verify `VITE_RENDER_BACKEND_URL` is correct
- Check CORS settings on backend (should allow all origins)

### Emails not sending
- Verify `RESEND_API_KEY` is valid
- Check Resend account for quota
- Verify `SENDER_EMAIL` is verified in Resend

### User data not persisting
- Backend must write to `backend/data/users.json`
- On Render, this persists between restarts (as long as no code changes)
- For production, consider migrating to a database

---

## Next Steps (Optional)

For production robustness, consider:
1. **Database:** Migrate from file storage to PostgreSQL on Render
2. **Custom domain:** Set up custom domain on Netlify
3. **SSL/TLS:** Automatic with Render (included)
4. **Monitoring:** Set up alerting for backend errors
5. **Backup:** Regular backups of user data

---

## Support

If deployment fails:
1. Check Render logs: https://dashboard.render.com
2. Check Netlify logs: https://app.netlify.com
3. Verify environment variables are correct
4. Ensure GitHub repository is up to date
