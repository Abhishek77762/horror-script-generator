# Deployment Guide for Horror Script Generator

For AWS Amplify full-stack deployment, see [DEPLOYMENT_AMPLIFY.md](DEPLOYMENT_AMPLIFY.md). The instructions below describe local or self-managed hosting.

This guide provides step-by-step instructions to deploy the Horror Script Generator application, including both the Python FastAPI backend and the React frontend.

## Prerequisites

- **Python 3.9+** installed.
- **Node.js** (v16 or higher) and **npm** installed.
- **Google Gemini API Key** (for the backend).

---

## 1. Backend Deployment

The backend is a FastAPI application that serves the AI generation logic.

### Steps:

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Create a virtual environment:**
    ```bash
    python -m venv venv
    ```

3.  **Activate the virtual environment:**
    - **Windows:**
        ```bash
        .\venv\Scripts\activate
        ```
    - **macOS/Linux:**
        ```bash
        source venv/bin/activate
        ```

4.  **Install dependencies:**
    ```bash
    pip install -r requirements.txt
    ```

5.  **Configure Environment Variables:**
    - Copy `.env.example` to `.env`:
        ```bash
        cp .env.example .env
        ```
        *(On Windows, just copy and rename the file)*
    - Open `.env` and set your `GEMINI_API_KEY`.

6.  **Run the Server:**
    for development:
    ```bash
    uvicorn main:app --reload
    ```
    For production, run without reload and bind to 0.0.0.0:
    ```bash
    uvicorn main:app --host 0.0.0.0 --port 8000
    ```

---

## 2. Frontend Deployment

The frontend is a Vite + React application.

### Steps:

1.  **Navigate to the frontend directory:**
    ```bash
    cd frontend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    - Create a `.env` file in the `frontend` directory. You can use `.env.example` as a reference.
    - Set the `VITE_API_URL` to point to your deployed backend URL.
    - **Example `.env`:**
        ```env
        VITE_API_URL=http://your-backend-ip-or-domain:8000
        ```
    - *If running locally, you can skip this or set it to `http://localhost:8000`.*

4.  **Build the application:**
    ```bash
    npm run build
    ```
    This will create a `dist` folder containing the static files.

5.  **Serve the application:**
    You can use any static file server to serve the `dist` folder.
    
    **Option A: Using `serve` (simple):**
    ```bash
    npm install -g serve
    serve -s dist
    ```

    **Option B: Using Nginx (production):**
    Configure Nginx to serve the `dist` folder and proxy API requests if necessary (though the current setup uses CORS so pointing the frontend to the backend URL is sufficient).

---

## 3. Running Both Locally (Development)

1.  **Terminal 1 (Backend):**
    ```bash
    cd backend
    .\venv\Scripts\activate
    uvicorn main:app --reload
    ```

2.  **Terminal 2 (Frontend):**
    ```bash
    cd frontend
    npm run dev
    ```
    Open the URL shown (usually `http://localhost:5173`).
