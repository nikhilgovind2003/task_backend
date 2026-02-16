// src/routes/task.routes.js
import express from "express";
import taskController from "../controllers/task.controller.js";

const router = express.Router();

// GET all tasks
router.get("/", taskController.getAll);

// GET single task by ID
router.get("/:id", taskController.getById);

// CREATE task
router.post("/", taskController.create);

// DELETE task by ID
router.delete("/:id", taskController.delete);

export default router;
