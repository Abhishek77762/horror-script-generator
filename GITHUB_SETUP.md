# How to Push to GitHub (Monorepo Approach)

For this project, the best approach is to keep both **Frontend** and **Backend** in the **same repository** (Monorepo).

This is easier to manage and is fully supported by both Render and Netlify.

## 1. Verify Structure

Ensure your folder looks like this:
```
/horror-script       <-- Root (we are here)
  ├── .gitignore     <-- I just created this
  ├── render.yaml    <-- For Render
  ├── backend/       <-- Python code
  └── frontend/      <-- React code
```

## 2. Initialize Git (If not already done)

Open your terminal in the **root** folder (`d:\projects\horror script`) and run:

```bash
git init
```

## 3. Commit Your Code

```bash
git add .
git commit -m "Initial commit - horror script generator"
```
*Note: The `.gitignore` file I created will automatically prevent `node_modules`, `venv`, and `.env` files from being uploaded. This is important for security and size.*

## 4. Push to GitHub

1.  Go to [GitHub.com](https://github.com) and create a **New Repository** (e.g., named `horror-script-generator`).
2.  **Do not** check "Initialize with README" or "Add .gitignore". Create an empty repo.
3.  Copy the commands GitHub gives you under **"…or push an existing repository from the command line"**.
4.  Run them in your terminal:

```bash
git remote add origin https://github.com/YOUR_USERNAME/horror-script-generator.git
git branch -M main
git push -u origin main
```

## 5. Connecting to Deployment

-   **Render (Backend)**: When you connect this repo, Render will read the `render.yaml` file. If manual, just specify the Root Directory as `backend`.
-   **Netlify (Frontend)**: When you connect this repo, specify the Base Directory as `frontend`.
