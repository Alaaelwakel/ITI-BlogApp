import mongoose from "mongoose";
const { Schema, model } = mongoose;

const taskSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: {
        values: ["created", "in progress", "done"],
        message: "{VALUE} is not a valid status",
      },
      default: "created",
    },
    priority: {
      type: Number,
      min: [1, "priority must be at least 1"],
      max: [10, "priority must be at most 10"],
      default: 5,
    },
    dueDate: {
      type: Date,
    },
    assignedTo: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    collaborators: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  {
    timestamps: true,
  },
);

const TaskModel = mongoose.models.Task || model("Task", taskSchema);

export default TaskModel;
