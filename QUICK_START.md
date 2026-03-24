# 🚀 Quick Start Guide

## One-Command Setup

Run this from the project root directory to set up both frontend and backend:

### Windows (PowerShell)
```powershell
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

## Running the Application

### Terminal 1 - Start Backend Server
```bash
cd backend
npm start
```
Server will run on http://localhost:5000

### Terminal 2 - Start Frontend Application
```bash
cd frontend
npm start
```
Application will open on http://localhost:3000

## 🔑 Test Credentials

When both servers are running:
1. Go to http://localhost:3000
2. Click "Log in here" link
3. Enter credentials:
   - Username: **sati**
   - Password: **password12345**
4. Click Login

Or create a new account by clicking "Sign up here"

## ✅ What to Expect

After login, you should see:
- Welcome message with your username
- Your profile information (username, email)
- A list of NoteShare features
- Account creation date (if available)
- Logout button in the top right

## 🔌 Database

The application uses MongoDB Atlas with these credentials:
- **Cluster**: noteshare
- **Username**: sati
- **Database**: noteshare

Connection details are in `backend/.env`

## 📱 Features You Can Try

1. **Sign Up**: Create a new account with custom credentials
2. **Login**: Use demo credentials or your new account
3. **View Profile**: See your account information in dashboard
4. **Logout**: Securely logout and return to login page

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| "Cannot find module" | Run `npm install` in the respective folder |
| CORS error | Make sure backend is running on port 5000 |
| MongoDB connection error | Check `.env` file credentials |
| React won't start | Delete `node_modules` and run `npm install` again |

## 📚 Project Features

✅ User authentication with JWT
✅ Password hashing with bcryptjs
✅ Form validation (client & server)
✅ Error/success notifications
✅ Responsive design
✅ Modern UI with animations
✅ Protected routes
✅ Password visibility toggle
✅ MongoDB Atlas integration
✅ CORS enabled

---

**Everything is ready! Just run the commands above.** 🎉
