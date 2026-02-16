import sequelize from "../config/db.config.js";
import tasks from "./tasks.js";

const db = {};
db.sequelize = sequelize;
db.tasks = tasks

export default db;
