// models/payment.js

"use strict";

module.exports = (sequelize, DataTypes) => {
  const Payment = sequelize.define(
    "Payment",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

      order_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },

      status: {
        type: DataTypes.STRING,
        defaultValue: "PENDING",
      },

      amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },

      idempotency_key: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },

      payment_method: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      transaction_id: {
        type: DataTypes.STRING,
      },
    },
    {
      tableName: "payments",
      timestamps: true,
      underscored: true,
    },
  );

  Payment.associate = (models) => {
    console.log("Payment association loaded");
    Payment.belongsTo(models.Order, {
      foreignKey: "order_id",
      as: "order",
    });
  };

  return Payment;
};
