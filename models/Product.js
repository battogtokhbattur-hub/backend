import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Product = sequelize.define("Product", {
  mark: DataTypes.STRING,
  quantity: DataTypes.STRING,
  price: DataTypes.STRING,
});

export default Product;
