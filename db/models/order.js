"use strict";

module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define(
    "Order",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      user_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      status: {
        type: DataTypes.STRING,
        defaultValue: "CREATED",
      },
      total_amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      idempotency_key: {
        type: DataTypes.STRING,
        unique: true,
      },
      version: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      metadata: {
        type: DataTypes.JSONB,
      },
    },
    {
      tableName: "orders",
      timestamps: true,
      underscored: true,
    },
  );

  Order.associate = (models) => {
    console.log("Order association loaded");
    Order.hasMany(models.Payment, {
      foreignKey: "order_id",
      as: "payments",
    });
  };

  return Order;
};
