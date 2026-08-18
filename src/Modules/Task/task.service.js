import TaskModel from "../../DB/Task/Task.model.js";
import HttpError from "../../Utils/HttpError.js";

export const createTask = async (data) => {
  return await TaskModel.create(data);
};

export const getAllTasks = async () => {
  return await TaskModel.find();
};

export const getTaskById = async (id) => {
  const task = await TaskModel.findById(id);
  if (!task) {
    throw new HttpError("Task not found", 404);
  }
  return task;
};

export const updateTask = async (id, data) => {
  await getTaskById(id); 
  return await TaskModel.findByIdAndUpdate(id, data, { new: true });
};

export const deleteTask = async (id) => {
  await getTaskById(id);
  return await TaskModel.findByIdAndDelete(id);
};
