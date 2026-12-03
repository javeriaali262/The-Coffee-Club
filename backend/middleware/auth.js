// Token ko verify ya create karne wale helpers import karta hai.
import { verifyAccessToken } from "../utils/tokens.js";

// Request mein sahi bearer token hai ya nahi check karta hai.
export function authenticate(req, res, next) {
  // Authorization header se login token leta hai.
  const authorization = req.headers.authorization;
  // Token header na ho to user ko unauthenticated jawab deta hai.
  if (!authorization?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authentication required" });
  }

  try {
    // Token verify karke user ki details request par rakhta hai.
    req.user = verifyAccessToken(authorization.slice(7));
    // Verified user ke saath aglay middleware ya route par jata hai.
    next();
  } catch {
    // Ghalat ya expire token ko reject karta hai.
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

// Check karta hai ke logged-in user ka role allowed roles mein hai.
export function authorize(...allowedRoles) {
  return (req, res, next) => {
    // User ya uska role ijazat-shuda na ho to access rokta hai.
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    // Role theek ho to request ko aagay chalne deta hai.
    next();
  };
}
