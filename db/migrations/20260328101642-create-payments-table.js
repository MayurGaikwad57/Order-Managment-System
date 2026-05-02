"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("payments", {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },

      // 🔥 THIS IS THE MOST IMPORTANT FIELD
      order_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "orders", // table name
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },

      status: {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: "PENDING", // FIXED
      },

      amount: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
      },

      idempotency_key: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },

      payment_method: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      transaction_id: {
        type: Sequelize.STRING,
        allowNull: true,
      },

      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },

      updated_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("payments");
  },
};
