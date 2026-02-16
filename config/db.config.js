import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME || "bosq",
  process.env.DB_USER || "root",
  process.env.DB_PASSWORD || "nikhil@2003",
  {
    host: process.env.DB_HOST || "localhost", 
    dialect: "mysql",
    logging: false,  // Disable SQL logs, optional
  }
);

export default sequelize;
