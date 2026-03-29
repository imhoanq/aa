"use strict";

//   scheduleId: DataTypes.INTEGER,
//       departure_date: DataTypes.STRING,
//       retrun_date: DataTypes.STRING,
//       available_slots: DataTypes.STRING,
//       booked_slots: DataTypes.STRING,
//       price: DataTypes.FLOAT,
//       status: DataTypes.STRING,
//       max_capacity: DataTypes.STRING,

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Schedules", {
      scheduleId: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      departure_date: {
        type: Sequelize.STRING,
      },
      retrun_date: {
        type: Sequelize.STRING,
      },
      available_slots: {
        type: Sequelize.STRING,
      },
      booked_slots: {
        type: Sequelize.STRING,
      },
      price: {
        type: Sequelize.FLOAT,
      },

      max_capacity: {
        type: Sequelize.STRING,
      },
      status: {
        type: Sequelize.STRING,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("Schedules");
  },
};
