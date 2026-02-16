// src/controllers/task.controller.js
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


      // findAndCountAll gives rows + total count
      const { count, rows } = await DataModel.findAndCountAll({
        limit: limit,
        offset: offset,
        order: [['task_date', 'ASC']] // optional sorting
      });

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

  // GET task by ID
  async getById(req, res) {
    const { id } = req.params;
    try {
      const task = await DataModel.findByPk(id);
      if (!task) {
        return res.status(404).json({ message: "task not found" });
      }
      res.json(task);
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

  // DELETE task by ID
  async delete(req, res) {
    const { id } = req.params;
    console.log(id)
    const transaction = await sequelize.transaction();
    try {
      const task = await DataModel.findByPk(id);
      if (!task) {
        await transaction.rollback();
        return res.status(404).json({ message: "task not found" });
      }

      await task.destroy({ transaction });
      await transaction.commit();
      res.json({ message: "task deleted successfully" });
    } catch (err) {
      await transaction.rollback();
      res.status(500).json({ error: err.message });
    }
  }
}

// Export an instance
export default new TaskController();
