import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const Weather = sequelize.define("Weather", {
  city: { type: DataTypes.STRING, allowNull: false },
  state: { type: DataTypes.STRING },
  temperature: { type: DataTypes.FLOAT },
  description: { type: DataTypes.STRING },
  date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
});
