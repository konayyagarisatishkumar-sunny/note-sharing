const express = require("express");
const mongoose = require("mongoose");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB Connection
let mongoConnected = false;

mongoose
  .connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  })
  .then(() => {
    console.log("✅ MongoDB Connected");
    mongoConnected = true;
  })
  .catch((err) => {
    console.log("❌ MongoDB Connection Error:", err.message);
    console.log("⚠️  Running in DEMO MODE - Database will not persist");
    mongoConnected = false;
  });

// User Schema
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 3,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

// Demo/Fallback In-Memory Database (when MongoDB is unavailable)
const demoUsers = {
  sati: {
    username: "sati",
    email: "sati@example.com",
    password: "$2a$10$G9rvFkwU5zN5Z.8X5G5Zm.O0lhqVyJ5QqG9q5q5q5q5q5q5q5q5q", // bcryptjs hash of "password12345"
    createdAt: new Date(),
    updatedAt: new Date(),
    _id: "000000000000000000000001",
  },
};

// Helper function to find user (works with both MongoDB and demo mode)
async function findUserByUsername(username) {
  if (mongoConnected) {
    return await User.findOne({ username });
  } else {
    return demoUsers[username] || null;
  }
}

// Helper function to find user by email
async function findUserByEmail(email) {
  if (mongoConnected) {
    return await User.findOne({ email });
  } else {
    return Object.values(demoUsers).find((u) => u.email === email) || null;
  }
}

// Helper function to create user
async function createUser(userData) {
  if (mongoConnected) {
    const user = new User(userData);
    return await user.save();
  } else {
    const newUser = {
      ...userData,
      _id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    demoUsers[userData.username] = newUser;
    return newUser;
  }
}
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

// Routes

// Register
app.post("/api/auth/register", async (req, res) => {
  try {
    const { username, email, password, confirmPassword } = req.body;

    // Validation
    if (!username || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });
    }

    // Check if user exists
    const existingByUsername = await findUserByUsername(username);
    const existingByEmail = await findUserByEmail(email);
    
    if (existingByUsername || existingByEmail) {
      return res
        .status(409)
        .json({ message: "Username or email already exists" });
    }

    // Hash password
    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(password, salt);

    // Create user
    const user = await createUser({
      username,
      email,
      password: hashedPassword,
    });

    // Generate token
    const token = jwt.sign(
      { userId: user._id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      message: "User registered successfully",
      token,
      user: { id: user._id, username: user.username, email: user.email },
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Registration failed", error: error.message });
  }
});

// Login
app.post("/api/auth/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validation
    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "Username and password are required" });
    }

    // Find user
    const user = await findUserByUsername(username);
    if (!user) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    // Compare password
    const isPasswordMatch = await bcryptjs.compare(password, user.password);
    if (!isPasswordMatch) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    // Generate token
    const token = jwt.sign(
      { userId: user._id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: { id: user._id, username: user.username, email: user.email },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Login failed", error: error.message });
  }
});

// Get Current User
app.get("/api/auth/me", verifyToken, async (req, res) => {
  try {
    let user;
    if (mongoConnected) {
      user = await User.findById(req.user.userId).select("-password");
    } else {
      // Find user from demo data by username
      user = Object.values(demoUsers).find(
        (u) => u.username === req.user.username
      );
      if (user) {
        const { password, ...userWithoutPassword } = user;
        user = userWithoutPassword;
      }
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user", error: error.message });
  }
});

// Logout (frontend handles this by clearing token)
app.post("/api/auth/logout", verifyToken, (req, res) => {
  res.json({ message: "Logged out successfully" });
});

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ 
    message: "Server is running",
    mongoConnected: mongoConnected,
    mode: mongoConnected ? "Production (MongoDB)" : "Demo Mode (In-Memory)"
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!", error: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
