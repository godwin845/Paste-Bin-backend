import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Paste = sequelize.define("Paste", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },

  shortId: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false
  },

  content: {
    type: DataTypes.TEXT,
    allowNull: false
  },

  expiresAt: {
    type: DataTypes.DATE,
    allowNull: true
  },

  maxViews: {
    type: DataTypes.INTEGER,
    allowNull: true
  },

  views: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }

}, { timestamps: true });

export default Paste;