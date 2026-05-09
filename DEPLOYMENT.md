# Deployment Guide

## Backend on Render

1. Push this folder to GitHub.
2. In Render, choose **New > Blueprint** and select the repository.
3. Render reads `render.yaml`.
4. Set these environment variables:

```text
MONGO_URI=mongodb+srv://USER:PASSWORD@cluster.mongodb.net/airexpresservices
CLIENT_URL=https://your-frontend-domain.vercel.app
JWT_SECRET=use-a-long-random-production-secret
```

Optional email variables:

```text
SMTP_HOST=
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=
SMTP_PASS=
MAIL_FROM=AIREXPRESSERVICES <no-reply@airexpresservices.com>
```

Backend health URL:

```text
https://your-render-service.onrender.com/api/health
```

## Backend on Railway

1. Create a Railway project from the GitHub repository.
2. Set the service root to `backend`.
3. Railway reads `backend/railway.json`.
4. Add the same backend environment variables listed above.

## Frontend on Vercel

1. Create a Vercel project from the GitHub repository.
2. Set **Root Directory** to `frontend`.
3. Set environment variable:

```text
VITE_API_URL=https://your-backend-domain.onrender.com/api
```

4. Deploy. Vercel reads `frontend/vercel.json`.

## Frontend on Netlify

1. Create a Netlify site from the GitHub repository.
2. Set **Base directory** to `frontend`.
3. Build command: `npm run build`
4. Publish directory: `frontend/dist`
5. Set environment variable:

```text
VITE_API_URL=https://your-backend-domain.onrender.com/api
```

Netlify reads `frontend/netlify.toml` for SPA routing.

## Important Order

Deploy backend first, copy the backend URL, then deploy frontend with `VITE_API_URL`. After frontend is live, update backend `CLIENT_URL` to the frontend URL and redeploy/restart the backend.
