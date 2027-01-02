import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Protects routes. The frontend sends "Authorization: Bearer <token>".
// If the token is valid, the user is attached to req.user and the request continues.
export const protect = async (req, res, next) => {
  // "Bearer <token>" -> split on the space -> index 1 is the actual token.
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Please log in first" });
  }

  try {
    // jwt.verify checks the signature and the expiry using the same secret used to sign.
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // A valid token does not guarantee the user still exists in MongoDB.
    req.user = await User.findById(decoded.id);
    if (!req.user) {
      return res.status(401).json({ message: "User not found" });
    }

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
