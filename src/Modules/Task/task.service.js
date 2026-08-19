import TaskModel from "../../DB/Task/Task.model.js";
import UserModel from "../../DB/User/User.model.js";
import HttpError from "../../Utils/HttpError.js";

const verifyUsersExist = async (assignedTo, collaborators) => {
  if (assignedTo) {
    const user = await UserModel.findById(assignedTo);
    if (!user) {
      throw new HttpError("assignedTo user does not exist", 404);
    }
  }

  if (collaborators && collaborators.length) {
    const count = await UserModel.countDocuments({
      _id: { $in: collaborators },
    });
    if (count !== collaborators.length) {
      throw new HttpError("One or more collaborators do not exist", 404);
    }
  }
};

export const createTask = async (data) => {
  await verifyUsersExist(data.assignedTo, data.collaborators);
  return await TaskModel.create(data);
};

export const getAllTasks = async () => {
  return await TaskModel.find()
    .populate("assignedTo", "name email")
    .populate("collaborators", "name email");
};

export const getTaskById = async (id) => {
  const task = await TaskModel.findById(id)
    .populate("assignedTo", "name email")
    .populate("collaborators", "name email");
  if (!task) {
    throw new HttpError("Task not found", 404);
  }
  return task;
};

export const updateTask = async (id, data) => {
  await getTaskById(id);
  await verifyUsersExist(data.assignedTo, data.collaborators);
  return await TaskModel.findByIdAndUpdate(id, data, { new: true })
    .populate("assignedTo", "name email")
    .populate("collaborators", "name email");
};

export const deleteTask = async (id) => {
  await getTaskById(id);
  return await TaskModel.findByIdAndDelete(id);
};
