const express = require("express");
const {
  createTask,
  markTaskAsComplete,
  removeTask,
} = require("../controller/taskController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.use(authMiddleware);
router.post("/", createTask);
router.patch("/:taskId/complete", markTaskAsComplete);
router.patch("/:taskId/complate", markTaskAsComplete);
router.delete("/:taskId", removeTask);

module.exports = router;
