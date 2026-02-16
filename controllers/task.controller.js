// src/controllers/task.controller.js
import { Op } from "sequelize";
import sequelize from "../config/db.config.js";
import db from "../models/index.js";

const DataModel = db.tasks;

class TaskController {
  // GET all tasks
  async getAll(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 5;
      const offset = (page - 1) * limit;

      console.log(`Fetching tasks: page=${page}, limit=${limit}, offset=${offset}`);

      const { count, rows } = await DataModel.findAndCountAll({
        limit: limit,
        offset: offset,
        order: [['createdAt', 'DESC']]
      });

      console.log(`Tasks found: ${rows.length}, Total count: ${count}`);

      res.json({
        data: rows,
        total: count,
        page: page,
        limit: limit,
        totalPages: Math.ceil(count / limit)
      });


    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }


  // CREATE new task
  async create(req, res) {
    const transaction = await sequelize.transaction();
    try {
      const newtask = await DataModel.create(
        { ...req.body },
        { transaction }
      );
      await transaction.commit();
      res.status(201).json(newtask);
    } catch (err) {
      await transaction.rollback();
      res.status(500).json({ error: err.message });
    }
  }


  async getCalendarTasks(req, res) {
    try {
      const tasks = await DataModel.findAll({
        attributes: ["id", "task_name", "description", "task_date"],
        order: [["task_date", "ASC"]]
      });

      const calendar = {};
      tasks.forEach(task => {
        const date = task.task_date.toISOString().split('T')[0]; // yyyy-mm-dd
        if (!calendar[date]) calendar[date] = [];
        calendar[date].push(task);
      });

      res.json(calendar);

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}



// Export an instance
export default new TaskController();
