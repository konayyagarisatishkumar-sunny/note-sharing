# 📁 Configuration Files Reference

This document explains all the configuration files in your project and what they do.

---

## 🎯 Key Configuration Files

### 1. **Root `package.json`**
**Location**: `./package.json`

**Purpose**: Entry point for the entire project. Tells npm/yarn where to find your services.

**What it does**:
- Defines scripts for starting backend, frontend, both
- Helps deployment services understand your monorepo structure
- Allows `yarn install` from root to work

**Key Scripts**:
```json
{
  "scripts": {
    "start": "cd backend && npm start",
    "backend": "cd backend && npm start",
    "frontend": "cd frontend && npm start",
    "build": "cd frontend && npm run build"
  }
}
```

---

### 2. **`backend/package.json`**
**Location**: `./backend/package.json`

**Purpose**: Define the Express backend dependencies and scripts.

**Key Dependencies**:
- `express` - Web server framework
- `mongoose` - MongoDB library
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT authentication
- `cors` - Cross-Origin Resource Sharing
- `dotenv` - Environment variables

**Scripts**:
- `start` - Starts the Express server on PORT 5000
- `dev` - Starts with nodemon (development mode)

---

### 3. **`frontend/package.json`**
**Location**: `./frontend/package.json`

**Purpose**: Define React frontend dependencies and build scripts.

**Key Dependencies**:
- `react` - UI library
- `react-router-dom` - Routing
- `axios` - HTTP client
- `react-scripts` - Build tools

**Scripts**:
- `start` - Starts React dev server on port 3000
- `build` - Creates production build
- `test` - Runs tests

---

### 4. **`.env` (Backend)**
**Location**: `./backend/.env`

**Purpose**: Store sensitive configuration for backend.

**⚠️ Never commit this file to GitHub!**

**Current values**:
```env
MONGODB_URI=mongodb+srv://sati:password12345@cluster0.mongodb.net/noteshare?retryWrites=true&w=majority
PORT=5000
JWT_SECRET=noteshare_jwt_secret_key_2026_change_in_production
NODE_ENV=development
```

**In Production (Render)**:
- Should NOT include this file
- Set variables in Render Dashboard > Environment tab
- More secure than committing to Git

---

### 5. **`.env` (Frontend)**
**Location**: `./frontend/.env`

**Purpose**: Store API URL for frontend.

**Current value**:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

**In Production**:
```env
REACT_APP_API_URL=https://noteshare-backend.onrender.com/api
```

---

### 6. **`.gitignore`**
**Location**: `./.gitignore`

**Purpose**: Tell Git which files NOT to commit.

**Critical entries**:
```
node_modules/          # Dependencies (install locally)
.env                   # Never commit passwords
.env.local             # Local overrides
```

---

### 7. **`render.yaml`** *(NEW)*
**Location**: `./render.yaml`

**Purpose**: Explicit configuration for Render.com deployment.

**Defines**: 
- What commands to run for building
- What commands to start each service
- Environment variables
- Service names and regions

**Why it's needed**: 
- Render doesn't know about monorepo structure by default
- This file tells Render exactly how to deploy

---

## 🔄 Deployment Flow

### Local Development
```
┌─────────────┐
│  Frontend   │  (port 3000)
│  (React)    │───→ HTTP requests
└─────────────┘
       ↓↓ axios
┌─────────────┐
│  Backend    │  (port 5000)
│ (Express)   │
└─────────────┘
       ↓↓ mongoose
┌─────────────┐
│  MongoDB    │
│   Atlas     │
└─────────────┘
```

### Production (Render)
```
┌──────────────────────────────┐
│  Frontend Service            │
│  URL: frontend.onrender.com  │
│  Runs: cd frontend && npm start
└──────────────────────────────┘
       ↓↓ https requests
       ↓↓ REACT_APP_API_URL
┌──────────────────────────────┐
│  Backend Service             │
│  URL: backend.onrender.com   │
│  Runs: cd backend && npm start
└──────────────────────────────┘
       ↓↓ mongoose
┌──────────────────────────────┐
│  MongoDB Atlas (Cloud)       │
└──────────────────────────────┘
```

---

## 🛠️ Configuration Checklist

### ✅ Backend Setup
- [ ] `backend/package.json` contains all dependencies
- [ ] `backend/.env` has MONGODB_URI, JWT_SECRET, PORT
- [ ] `backend/server.js` runs on configured PORT
- [ ] API endpoints respond (test with Postman/Thunder Client)

### ✅ Frontend Setup
- [ ] `frontend/package.json` has React and dependencies
- [ ] `frontend/.env` has REACT_APP_API_URL pointing to backend
- [ ] `frontend/src/services/api.js` uses that URL
- [ ] Builds without errors: `cd frontend && npm run build`

### ✅ Git Setup
- [ ] `.gitignore` includes `node_modules/` and `.env`
- [ ] 31 files committed
- [ ] Remote added: `git remote -v` shows GitHub URL
- [ ] Ready to push: `git push -u origin main`

### ✅ Render Setup
- [ ] `render.yaml` exists at project root
- [ ] Two services created (backend + frontend)
- [ ] Environment variables set in Render Dashboard
- [ ] Build commands point to correct directories
- [ ] Start commands use correct paths

---

## 📊 File Structure Overview

```
notes-sharing/                  ← Root project directory
├── package.json               ← Root config (monorepo)
├── render .yaml               ← Render deployment config
├── .gitignore                 ← Git ignore file
├── .git/                       ← Git repository
│
├── backend/                   ← Express server
│   ├── package.json           ← Backend dependencies
│   ├── .env                   ← Backend secrets (NOT in Git)
│   ├── server.js              ← Main Express app
│   ├── node_modules/          ← Dependencies
│   └── ...
│
└── frontend/                  ← React app
    ├── package.json           ← Frontend dependencies
    ├── .env                   ← Frontend config
    ├── src/                   ← React components
    ├── public/                ← Static files
    ├── node_modules/          ← Dependencies
    └── ...
```

---

## 🔐 Security Notes

### Environment Variables
- **Never commit `.env` files**
- **Always use `.env` for sensitive data**:
  - Database passwords
  - API keys
  - JWT secrets
  - Third-party credentials

### On Render
- Set all sensitive variables in Dashboard
- Render encrypts them
- Not visible in logs
- Auto-injected at runtime

---

## 🚀 Development Workflow

### Starting Locally
```bash
# Terminal 1 - Backend
cd backend
npm install
npm start

# Terminal 2 - Frontend
cd frontend
npm install
npm start
```

### Making Changes
1. Edit code (React components or Express routes)
2. Changes auto-reload in development
3. Test login/signup
4. Commit to Git: `git add . && git commit -m "message"`
5. Push to GitHub: `git push`
6. Render auto-deploys when you push!

### Adding Dependencies
```bash
# For backend
cd backend && npm install package-name

# For frontend
cd frontend && npm install package-name

# Both need to be committed
git add package.json package-lock.json
git commit -m "Add new dependency"
git push
```

---

## 🆘 If Something Breaks

1. **Check logs**: Render Dashboard → Service → Logs
2. **Check environment variables**: Render Dashboard → Environment
3. **Verify commands**: Build/Start commands should match paths
4. **Test locally first**: Both servers work locally?
5. **Check connectivity**: Backend and frontend can reach each other?

---

## 🎓 Summary

| File | Purpose | Commit to Git? | Sensitive? |
|------|---------|---|---|
| `package.json` | Root config | ✅ Yes | ❌ No |
| `backend/package.json` | Backend config | ✅ Yes | ❌ No |
| `frontend/package.json` | Frontend config | ✅ Yes | ❌ No |
| `backend/.env` | Backend secrets | ❌ No | ⚠️ Yes |
| `frontend/.env` | Frontend config | ✅ Yes (no secrets) | ❌ No |
| `render.yaml` | Render config | ✅ Yes | ⚠️ Mostly |
| `.gitignore` | Git rules | ✅ Yes | ❌ No |

---

**Next step**: Use `RENDER_DEPLOYMENT.md` to configure your services on Render! 🎯
