import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import User from "../Models/user.js";

export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All credentials required!",
        data: null,
      });
    }

    // ✅ Check if username already exists
    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      return res.status(400).json({
        success: false,
        message: "Username already taken! Please choose another one.",
        data: null,
      });
    }

    // ✅ Check if email already exists
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({
        success: false,
        message: "Email already registered! Please login instead.",
        data: null,
      });
    }

    // ✅ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ Create new user
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
    });

    // ✅ Generate JWT token for auto-login
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "7d" } // token expires in 7 days
    );

    return res.status(201).json({
      success: true,
      message: "User registered and logged in successfully!",
      data: {
        authToken: token,
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
        },
      },
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message || "Server error",
      data: null,
    });
  }
};




export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({
      success: false,
      message: "All credentials required!",
      data: null
    });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({
      success: false,
      message: "User not found!",
      data: null
    })

    const correctPassword = await bcrypt.compare(password, user.password);

    if (!correctPassword) return res.status(401).json({
      success: false,
      message: "Invalid password!",
      data: null
    });

    const token = jwt.sign(
      {
        userId: user._id,
        username: user.username,
        email,
      }, process.env.JWT_SECRET_KEY, { expiresIn: "1h" }
    );

    return res.status(200).json({
      success: true,
      message: "User login successful!",
      data: {
        id: user._id,
        username: user.username,
        email,
        authToken: token
      }
    })

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message || "Server error",
      data: null
    })
  }
};