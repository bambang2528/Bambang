import jwt from "jsonwebtoken";
const SECRET = process.env.JWT_SECRET || "rahasia_super";

export const verifyToken = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: "Token tidak ada" });

  const token = header.split(" ")[1];
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Token tidak valid" });
  }
};
