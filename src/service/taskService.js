const Task = require("../model/Task");

const addTask = async ({ title, description, userId }) => {
  const task = await Task.create({
    title,
    description,
    user: userId,
  });

  return task;
};

const completeTask = async ({ taskId, userId }) => {
  const task = await Task.findOne({ _id: taskId, user: userId });

  if (!task) {
    throw new Error("Task not found");
  }

  task.completed = true;
  await task.save();

  return task;
};

const deleteTask = async ({ taskId, userId }) => {
  const deletedTask = await Task.findOneAndDelete({
    _id: taskId,
    user: userId,
  });

  if (!deletedTask) {
    throw new Error("Task not found");
  }

  return deletedTask;
};

module.exports = {
  addTask,
  completeTask,
  deleteTask,
};
