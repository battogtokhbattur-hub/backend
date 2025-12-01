import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Branch = sequelize.define("Branch", {
  title: DataTypes.STRING,
  address: DataTypes.STRING,
  phone: DataTypes.STRING,
  website: DataTypes.STRING,
});

export default Branch;
