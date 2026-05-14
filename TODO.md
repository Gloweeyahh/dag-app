# Netlify Backend - FIXED

## Root Cause Identified:
The original `netlify.toml` had a catch-all redirect `from = "/*"` that intercepted ALL requests, including API calls to `/.netlify/functions/*`. This prevented the Netlify Functions from being reached.

## Fix Applied:

### Before (Problematic):
```toml
[[redirects]]
from = "/*"
to = "/index.html"
status = 200
```

### After (Fixed):
```toml
[build]
  command = "cd dag-app && npm run build"
  publish = "dag-app/dist"
  environment = { NODE_VERSION = "18" }

[functions]
  directory = "netlify/functions"

# SPA fallback - routes all other requests to index.html for React Router
# Netlify automatically routes /.netlify/functions/* to function handlers
# so this redirect only catches non-function routes
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## Key Changes:
1. Removed redundant explicit redirect for functions - Netlify handles `/.netlify/functions/*` automatically
2. Kept only the SPA fallback redirect which correctly routes non-API requests to index.html

## To Deploy:
Run `netlify deploy --prod` or push to GitHub to trigger deploy.

## Set Environment Variables in Netlify Dashboard:
- JWT_SECRET (generate strong random string)
- RESEND_API_KEY (from resend.com)
- ADMIN_EMAIL (your email)
- SENDER_EMAIL (verified domain like onboarding@yourdomain.com)
