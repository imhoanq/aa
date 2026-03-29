"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Schedule extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }

  Schedule.init(
    {
      scheduleId: DataTypes.INTEGER,
      departure_date: DataTypes.STRING,
      retrun_date: DataTypes.STRING,
      available_slots: DataTypes.STRING,
      booked_slots: DataTypes.STRING,
      price: DataTypes.FLOAT,
      max_capacity: DataTypes.STRING,
      status: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "Schedule",
    },
  );
  return Schedule;
};
