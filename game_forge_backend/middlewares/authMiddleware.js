const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET;

const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized: Token required" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // Contains id, email, roles, etc.
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};

const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {

    if (!req.user || !req.user.roles) {
      return res.status(403).json({ message: "Access denied. No roles found" });
    }

    // Ensure roles is always an array
    const userRoles = Array.isArray(req.user.roles)
      ? req.user.roles
      : [req.user.roles];

    // Check if user has at least one allowed role
    const hasAccess = userRoles.some(role => allowedRoles.includes(role));
    if (!hasAccess) {
      return res.status(403).json({ message: "Access denied. Insufficient role" });
    }

    next();
  };
};

module.exports = {
  authenticate,
  authorizeRoles,
};