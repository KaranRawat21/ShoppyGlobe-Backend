import jwt from "jsonwebtoken";

const validateToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) return res.status(404).json({
    success: false,
    message: "Unauthorized! Token missing."
  });

  const token = authHeader.split(" ")[1];

  jwt.verify(token, process.env.JWT_SECRET_KEY, (err, decoded) => {
    if (err) return res.status(403).json({
      success: false,
      message: "Invalid token",
    })

    req.user = decoded;
    next();
  })

};

export default validateToken;