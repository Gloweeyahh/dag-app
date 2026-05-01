/* global process */
import jwt from "jsonwebtoken";
import User from "./models/User.js";

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

/**
 * LOGIN USER
 */
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    // ❌ if user not found
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // ❌ wrong password
    if (user.password !== password) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // ✅ create token
    const token = jwt.sign(
      { email: user.email },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    // ✅ send response
    res.json({
      token,
      email: user.email,
      data: user.data || {},
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


/**
 * VERIFY TOKEN
 */
export const verifyToken = (req, res) => {
  try {
    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({ valid: false });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    res.json({ valid: true, user: decoded });

  } catch {
    res.status(401).json({ valid: false });
  }
};