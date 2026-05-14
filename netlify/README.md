# Netlify Functions for DAG Backend

This directory contains the serverless backend functions for the DAG application, deployed on Netlify.

## Directory Structure

```
netlify/
├── functions/
│   ├── package.json          # Dependencies
│   ├── .env.example         # Environment variables template
│   ├── .gitignore
│   ├── utils/
│   │   ├── dataStore.js    # In-memory data store
│   │   └── email.js        # Email utilities
│   └── *.js                # Netlify Functions
│       ├── verify-token.js
│       ├── signup.js
│       ├── login.js
│       ├── forgot-password.js
│       ├── reset-password.js
│       ├── save-user.js
│       ├── create-payment.js
│       └── payment-status.js
└── functions/              # Netlify config
    └── *.toml
```

## API Endpoints

All functions are exposed at `/.netlify/functions/{function-name}`

| Function | Endpoint | Method | Description |
|----------|----------|--------|-------------|
| verify-token | `/.netlify/functions/verify-token` | POST | Verify JWT token |
| signup | `/.netlify/functions/signup` | POST | Register new user |
| login | `/.netlify/functions/login` | POST | User login |
| forgot-password | `/.netlify/functions/forgot-password` | POST | Request password reset |
| reset-password | `/.netlify/functions/reset-password` | POST | Reset password |
| save-user | `/.netlify/functions/save-user` | POST | Save user details |
| create-payment | `/.netlify/functions/create-payment` | GET | Create payment wallet |
| payment-status | `/.netlify/functions/payment-status` | GET | Check payment status |

## Environment Variables ( Required)

Set these in Netlify Dashboard > Site Settings > Environment Variables:

| Variable | Description | Example |
|----------|-------------|---------|
| JWT_SECRET | Secret key for JWT tokens | (generate a strong random string) |
| RESEND_API_KEY | API key from Resend | re_123456789 |
| ADMIN_EMAIL | Admin email for notifications | admin@example.com |
| SENDER_EMAIL | Verified sender email | DAG System <onboarding@yourdomain.com> |

## Local Development

1. Install dependencies:
   ```bash
   cd netlify/functions
   npm install
   ```

2. Create a `.env` file with the required variables

3. Start the local dev server:
   ```bash
   npx netlify dev
   ```

This will start both the frontend dev server and the functions at `localhost:8888/.netlify/functions/*`

## Deployment

1. Push changes to GitHub

2. Connect the repository to Netlify

3. Set environment variables in Netlify dashboard

4. Deploy!

## Important Notes

⚠️ **Data Persistence**: The current implementation uses in-memory storage. This means:
- User data resets when functions go "cold" (after ~10 minutes of inactivity)
- Each function invocation may have a different memory instance

For production, consider using:
- Netlify KV (key-value store)
- An external database (MongoDB, PostgreSQL, etc.)
- A third-party auth provider (Auth0, Clerk, etc.)

⚠️ **Email**: Emails are sent via Resend. Make sure to:
- Get a Resend API key from https://resend.com
- Verify your sender email domain in Resend

## Frontend Configuration

The frontend is configured to use `/.netlify/functions` as the API base URL. This works automatically because of the `netlify.toml` configuration that specifies the functions directory.
