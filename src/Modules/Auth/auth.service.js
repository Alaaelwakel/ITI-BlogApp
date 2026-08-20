import jwt from "jsonwebtoken";
import UserModel from "../../DB/User/User.model.js";
import HttpError from "../../Utils/HttpError.js";

const generateToken = (user) => {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

export const signup = async (data) => {
  const existingUser = await UserModel.findOne({ email: data.email });
  if (existingUser) {
    throw new HttpError("Email already in use", 409);
  }

  const user = await UserModel.create(data);
  const token = generateToken(user);

  return { user, token };
};

export const login = async (email, password) => {
  // password has select: false on the model, so it must be explicitly requested
  const user = await UserModel.findOne({ email }).select("+password");
  if (!user) {
    throw new HttpError("Invalid email or password", 401);
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new HttpError("Invalid email or password", 401);
  }

  const token = generateToken(user);
  return { user, token };
};
