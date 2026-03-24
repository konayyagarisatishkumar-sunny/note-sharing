# 🗄️ MongoDB Atlas Setup Guide

## Option 1: Quick Setup with MongoDB Atlas (Recommended)

### Step 1: Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Try Free"
3. Sign up with your email or Google account
4. Create an organization and project

### Step 2: Create a Cluster
1. Click "Create a Deployment"
2. Select "FREE" tier
3. Choose your cloud provider (AWS recommended)
4. Choose a region closest to you
5. Cluster name: `cluster0`
6. Click "Create Deployment"
7. Wait 5-10 minutes for cluster to initialize

### Step 3: Create Database User
1. Go to "Database Access"
2. Click "+ ADD NEW DATABASE USER"
3. Authentication method: "Password"
4. Username: `sati`
5. Password: `password12345` (or your preferred password)
6. Built-in Role: "Atlas Admin"
7. Click "Add User"

### Step 4: Whitelist IP Address
1. Go to "Network Access"
2. Click "+ ADD IP ADDRESS"
3. Click "ALLOW ACCESS FROM ANYWHERE"
   - This adds 0.0.0.0/0 (for testing only)
   - For production: Add your specific IP
4. Click "Confirm"
5. Wait 5 minutes for changes to apply

### Step 5: Get Connection String
1. Go to "Clusters"
2. Click "Connect" next to your cluster
3. Choose "Drivers"
4. Copy the connection string
5. Format: `mongodb+srv://sati:password12345@cluster0.mongodb.net/noteshare?retryWrites=true&w=majority`

### Step 6: Update .env File
Replace the MONGODB_URI in `backend/.env` with your connection string:

```
MONGODB_URI=mongodb+srv://sati:password12345@cluster0.mongodb.net/noteshare?retryWrites=true&w=majority
```

---

## Option 2: Local MongoDB Installation

### Windows Installation
1. Download: https://www.mongodb.com/try/download/community
2. Run the installer
3. Choose "Install MongoDB as a Service"
4. Complete installation
5. Use this connection string:
   ```
   MONGODB_URI=mongodb://localhost:27017/noteshare
   ```

### Mac Installation (Homebrew)
```bash
brew tabs mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### Linux Installation
```bash
sudo apt-get install -y mongodb
sudo systemctl start mongod
```

---

## Option 3: MongoDB Cloud (AlternativeServices)

### MongoDB Atlas Free Tier (Recommended)
- **Storage**: 512 MB
- **Speed**: Good for development
- **Cost**: Free
- **Best for**: Development & testing

### Features
✅ Automatic backups
✅ Monitoring & alerts
✅ Encrypted connections
✅ Global availability

---

## Troubleshooting

### Connection Error: "ECONNREFUSED"
**Cause**: Cluster not created or IP not whitelisted
**Solution**: 
1. Verify cluster exists in MongoDB Atlas dashboard
2. Check IP whitelisting (Network Access > IP Whitelist)
3. Wait 5 minutes after IP whitelist change
4. Verify database user was created

### Connection Error: "Authentication Failed"
**Cause**: Wrong username or password
**Solution**:
1. Check username in Database Access section
2. Verify password matches exactly
3. Reset password if forgotten

### Connection Error: "Cluster Not Found"
**Cause**: Cluster name in connection string doesn't match
**Solution**:
1. Get correct cluster name from MongoDB Atlas
2. Update connection string with correct name
3. Ensure `cluster0` exists

### Still Not Working?
1. Check MongoDB Atlas status: https://status.mongodb.com
2. Verify internet connection
3. Try connecting with MongoDB Compass (test tool)
4. Contact MongoDB support

---

## Testing Your Connection

### Using MongoDB Compass
1. Download: https://www.mongodb.com/products/compass
2. Open Compass
3. Paste your connection string
4. Click "Connect"
5. You should see your database

### Using Node.js
```javascript
const mongoose = require('mongoose');
const uri = 'your_connection_string';

mongoose.connect(uri)
  .then(() => console.log('✅ Connected!'))
  .catch(err => console.log('❌ Error:', err.message));
```

---

## 🔐 Security Best Practices

1. **Change Default Password**: Don't use `password12345` in production
2. **IP Whitelist**: Only allow specific IPs in production
3. **Strong Passwords**: Use 16+ characters with special characters
4. **Environment Variables**: Store connection string in `.env` file
5. **Rotate Credentials**: Regularly update database passwords
6. **Enable Encryption**: Use encrypted connections (SRV protocol)

---

## Next Steps

1. ✅ Create MongoDB Atlas account
2. ✅ Create cluster named `cluster0`
3. ✅ Create user `sati` with password `password12345`
4. ✅ Whitelist your IP address
5. ✅ Copy connection string
6. ✅ Update `.env` file
7. ✅ Restart backend server

---

## Quick Reference

| Item | Value |
|------|-------|
| Service | MongoDB Atlas |
| Cluster | cluster0 |
| Username | sati |
| Password | password12345 |
| Database | noteshare |
| Connection String | `mongodb+srv://sati:password12345@cluster0.mongodb.net/noteshare?retryWrites=true&w=majority` |

---

**After completing these steps, your backend will automatically connect to MongoDB Atlas!**

Once connected, restart the backend:
```bash
cd backend
npm start
```

You should see: ✅ MongoDB Connected
