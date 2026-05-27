import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Not authorized" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Fetch full user so req.user has name + role
    req.user = await User.findById(decoded.id).select("-password");

    // THE FIX: If the user doesn't exist in the database anymore, stop here!
    if (!req.user) {
      return res.status(401).json({ message: "User no longer exists / Not authorized" });
    }

    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};