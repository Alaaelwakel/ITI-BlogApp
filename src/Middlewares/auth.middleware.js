import jwt from "jsonwebtoken";
import HttpError from "../Utils/HttpError.js";

export const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new HttpError("No token provided, access denied", 401));
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, role } — whatever we put in the payload at login/signup
    next();
  } catch (error) {
    return next(new HttpError("Invalid or expired token", 401));
  }
};

export const restrictTo = (...allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new HttpError("You do not have permission to perform this action", 403),
      );
    }
    next();
  };
};
