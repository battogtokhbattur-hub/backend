import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Card = sequelize.define("Card", {
  title: DataTypes.STRING,
  desc: DataTypes.TEXT,
  href: DataTypes.STRING,
  image: DataTypes.STRING,
});

export default Card;
