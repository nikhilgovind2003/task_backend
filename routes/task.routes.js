// src/routes/task.routes.js
import express from "express";
import TaskController from "../controllers/task.controller.js";

const router = express.Router();

// GET all tasks
router.get("/", TaskController.getAll);

// show task in calendar
router.get("/calendar", TaskController.getCalendarTasks);


// CREATE task
router.post("/", TaskController.create);

export default router;
