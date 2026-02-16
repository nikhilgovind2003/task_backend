import { DataTypes } from "sequelize";
import sequelize from "../config/db.config.js";

const Tasks = sequelize.define("Tasks", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  task_name: { type: DataTypes.STRING, allowNull: true },
  description: { type: DataTypes.STRING, allowNull: true },
  task_date: { type: DataTypes.DATE, allowNull: true },
},
{
  timestamps: true
});

export default Tasks;
