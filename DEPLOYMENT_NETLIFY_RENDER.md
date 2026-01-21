# Deployment Guide: Netlify (Frontend) & Render (Backend)

This guide details how to deploy your **Horror Script Generator** stack.

## 1. Backend Deployment (Render)

We will use **Render** to host the Python FastAPI backend.

### Option A: "Blueprints" (Recommended - Easiest)

I have created a `render.yaml` file in your project root. This automates the setup.

1.  Push your code to **GitHub** (or GitLab/Bitbucket).
2.  Log in to [Render Dashboard](https://dashboard.render.com/).
3.  Click **New +** -> **Blueprint**.
4.  Connect your repository.
5.  Render will detect the `render.yaml` file.
6.  Click **Apply**.
7.  **Crucial Step**: Go to your new service in the dashboard, click **Environment**, and update the `GEMINI_API_KEY` with your actual key.

### Option B: Manual Setup

1.  Push your code to GitHub.
2.  Log in to [Render Dashboard](https://dashboard.render.com/).
3.  Click **New +** -> **Web Service**.
4.  Connect your repository.
5.  **Settings**:
    -   **Root Directory**: `backend`
    -   **Runtime**: Python 3
    -   **Build Command**: `pip install -r requirements.txt`
    -   **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
6.  **Environment Variables**:
    -   Add `GEMINI_API_KEY` -> `your_actual_api_key_here`.
7.  Click **Create Web Service**.

**Wait for deployment to finish.** Once done, copy the **Service URL** (e.g., `https://horror-backend-xyz.onrender.com`). You will need this for the frontend.

---

## 2. Frontend Deployment (Netlify)

We will use **Netlify** to host the React Frontend.

1.  **Preparation**:
    -   Ensure you have pushed the latest code to GitHub, including the `frontend/public/_redirects` file I created (this fixes page refresh issues).

2.  Log in to [Netlify](https://app.netlify.com/).

3.  Click **Add new site** -> **Import from existing project**.

4.  Connect with **GitHub** and pick your repository.

5.  **Configure Build Settings**:
    -   **Base directory**: `frontend`
    -   **Build command**: `npm run build`
    -   **Publish directory**: `dist` (Netlify might auto-detect `frontend/dist`, but ensure it's correct relative to the base directory).

6.  **Environment Variables**:
    -   Click on **"Advanced"** or **"Environment variables"**.
    -   Add a new variable:
        -   **Key**: `VITE_API_URL`
        -   **Value**: Your Render Backend URL (e.g., `https://horror-backend-xyz.onrender.com`).
        -   *Note: Do not add a trailing slash `/`.*

7.  Click **Deploy site**.

## 3. Final Verification

1.  Open your Netlify URL (e.g., `https://your-site.netlify.app`).
2.  Try generating topics.
3.  If it works, congratulations! Your app is live.
4.  If it fails (CORS errors, network errors):
    -   Check the Network tab in browser developer console (F12).
    -   Ensure `VITE_API_URL` in Netlify is correct (HTTPS, no typo).
    -   Ensure Backend is "Live" in Render dashboard.
