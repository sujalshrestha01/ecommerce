export const isAdmin = (req, res, next) => {
  // 1. Check if req.user exists AND if their role is NOT "admin"
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access only" });
  }
  
  next();
};