import jwt from "jsonwebtoken";


const isAuth = async (req, res, next) => {
  try {
    const { token } = req.cookies;

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ message: "Invalid token" });
    }

    req.userId = decoded.userId;  // ensure your payload has userId
    next();
  } catch (error) {
    console.error("isAuth middleware error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export default isAuth;
