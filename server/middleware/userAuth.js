import jwt from "jsonwebtoken";
import User from "../models/userModels.js"; // your user model

const userAuth = async (req, res, next) => {
  const { token } = req.cookies;
  if (!token) {
    return res.status(401).json({ success: false, message: "Not Authorized. Login Again" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.id) {
      const user = await User.findById(decoded.id).select("-password");
      if (!user) return res.status(401).json({ success: false, message: "User not found" });

      req.user = {
        userId: decoded.id,
        name: user.name, // ✅ attach name here
      };
    } else {
      return res.status(401).json({ success: false, message: "Not Authorized. Login Again" });
    }

    next();
  } catch (error) {
    res.status(401).json({ success: false, message: error.message });
  }
};

export default userAuth;
