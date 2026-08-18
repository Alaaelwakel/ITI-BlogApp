import UserModel from "../../DB/User/User.model.js";
import HttpError from "../../Utils/HttpError.js";

export const createUser = async (data) => {
  const existingUser = await UserModel.findOne({ email: data.email });
  if (existingUser) {
    throw new HttpError("Email already in use", 409);
  }
  return await UserModel.create(data);
};

export const getAllUsers = async () => {
  return await UserModel.find();
};

export const getUserById = async (id) => {
  const user = await UserModel.findById(id);
  if (!user) {
    throw new HttpError("User not found", 404);
  }
  return user;
};
