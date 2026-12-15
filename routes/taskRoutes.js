//const auth = require("../middleware/auth");
const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");

router.get("/", taskController.index);
router.post("/bulk", taskController.bulkCreate);
router.get("/:id", taskController.show);
router.post("/", taskController.create);
router.patch("/complete-all", taskController.completeAll);
router.patch("/:id", taskController.update);
router.delete("/:id", taskController.deleteTask);

module.exports = router;
