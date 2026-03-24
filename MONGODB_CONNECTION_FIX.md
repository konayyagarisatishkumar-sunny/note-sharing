# 🚀 MongoDB Setup Instructions

## Your Connection Issue

The backend is trying to connect to MongoDB Atlas `cluster0`, but the cluster may not be set up yet. Let me help you fix this.

---

## ✅ QUICK FIX - Use This Connection String

Based on your MongoDB Atlas details, update your `.env` file with the EXACT connection string from MongoDB Atlas:

### Steps to Get Your Connection String:

1. **Go to MongoDB Atlas**: https://cloud.mongodb.com
2. **Login** with your email (sati / password12345)
3. **Click on Clusters** in the left sidebar
4. **Find your cluster** (cluster0 or similar)
5. **Click "Connect"** button
6. **Select "Drivers"** option
7. **Copy the full connection string** - it should look like:
   ```
   mongodb+srv://sati:password12345@YOUR_CLUSTER_NAME.mongodb.net/noteshare?retryWrites=true&w=majority
   ```
8. **Replace `YOUR_CLUSTER_NAME`** with your actual cluster name (NOT "cluster0" if that's not your real cluster name)

### Example (UPDATE with YOUR cluster name):
```
mongodb+srv://sati:password12345@myproject-abc12.mongodb.net/noteshare?retryWrites=true&w=majority
```

---

## 🔧 Update Your .env File

Edit `backend/.env` and replace the MONGODB_URI with your EXACT connection string:

```env
MONGODB_URI=mongodb+srv://sati:password12345@[YOUR_CLUSTER_HERE].mongodb.net/noteshare?retryWrites=true&w=majority
PORT=5000
JWT_SECRET=your_jwt_secret_key_change_in_production
NODE_ENV=development
```

---

## ✅ Check Your MongoDB Atlas Setup

Make sure you have:

- ✅ **Created a cluster** (any tier - free is fine)
- ✅ **Created a database user** named `sati` with password `password12345`
- ✅ **Whitelisted your IP address**:
  - Go to "Network Access"
  - Click "Add IP Address"
  - Choose "ALLOW ACCESS FROM ANYWHERE" (0.0.0.0/0)
  - Wait 5 minutes for it to apply

---

## 🧪 Test After Setup

After updating `.env`:

1. **Save the file**
2. **Restart the backend**:
   ```bash
   cd backend
   npm start
   ```
3. **You should see**: ✅ MongoDB Connected

---

## 📋 Checklist

- [ ] Have MongoDB Atlas account
- [ ] Created cluster0 (or your cluster name)
- [ ] Created user: sati / password12345
- [ ] Whitelisted IP (0.0.0.0/0)
- [ ] Got connection string from MongoDB Atlas
- [ ] Updated backend/.env with exact connection string
- [ ] Restarted backend

---

## 🗂️ Your Current Setup

**Backend .env currently has:**
```
mongodb+srv://sati:password12345@cluster0.mongodb.net/noteshare
```

**You need to change `cluster0` to your ACTUAL cluster name!**

---

## ❓ Don't Have MongoDB Atlas Yet?

Create free account: https://www.mongodb.com/cloud/atlas

It's free and takes 5 minutes!

---

## 💬 Still Having Issues?

Try these:

1. **Check MongoDB Atlas Status**: https://status.mongodb.com
2. **Verify credentials**: Username `sati`, password `password12345`
3. **Test connection with MongoDB Compass**:
   - Download: https://www.mongodb.com/products/compass
   - Paste your connection string
   - If it works in Compass, it will work in your app

---

**Your frontend is running at http://localhost:3000 - it will work once the backend connects to MongoDB! 🎉**
