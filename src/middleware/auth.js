import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Checks the "Authorization: Bearer <token>" header and puts the user on req.user.
const protect = async (req, res, next) => {
  try {
    const header = req.headers.authorization || "";
    if (!header.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Not logged in" });
    }

    const token = header.slice(7);
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.id);
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Session expired. Log in again." });
    }
    return res.status(401).json({ message: "Invalid token" });
  }
};

export default protect;
