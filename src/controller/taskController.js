const { addTask, completeTask, deleteTask } = require("../service/taskService");

const createTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ message: "title is required" });
    }

    const task = await addTask({
      title,
      description,
      userId: req.user.userId,
    });

    return res.status(201).json({
      message: "Task added successfully",
      data: task,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

const markTaskAsComplete = async (req, res) => {
  try {
    const { taskId } = req.params;

    const task = await completeTask({
      taskId,
      userId: req.user.userId,
    });

    return res.status(200).json({
      message: "Task completed successfully",
      data: task,
    });
  } catch (error) {
    return res.status(404).json({ message: error.message });
  }
};

const removeTask = async (req, res) => {
  try {
    const { taskId } = req.params;

    await deleteTask({
      taskId,
      userId: req.user.userId,
    });

    return res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    return res.status(404).json({ message: error.message });
  }
};

module.exports = {
  createTask,
  markTaskAsComplete,
  removeTask,
};
