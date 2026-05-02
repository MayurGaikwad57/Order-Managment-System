const Order = require("../../db/models/order");

async function createUserOrder(userOrder) {
  const { user_id, total_amount, idempotency_key } = userOrder;
  // first find record in DB with the same user id
  const existingOrder = await Order.findOne({
    where: { idempotency_key },
  });

  if (existingOrder) {
    return {
      isDuplicate: true,
      order: existingOrder,
    };
  } else {
    const orderCreated = await Order.create({
      user_id: user_id,
      total_amount: total_amount,
      idempotency_key: idempotency_key,
    });
    return {
      isDuplicate: false,
      order: orderCreated,
    };
  }
}

// Confirm Order (Optimistic Locking)
async function confirmOrderService(id) {
  const order = await Order.findByPk(id);

  if (!order) {
    throw new Error("Order not found");
  }

  await new Promise((resolve) => setTimeout(resolve, 3000));

  const [updatedRows] = await Order.update(
    {
      status: "CONFIRMED",
      version: order.version + 1,
    },
    {
      where: {
        id,
        version: order.version,
      },
    },
  );

  if (updatedRows === 0) {
    return { conflict: true };
  }

  const updatedOrder = await Order.findByPk(id);

  return { conflict: false, order: updatedOrder };
}

// Cancel Order
async function cancelOrderService(id) {
  const order = await Order.findByPk(id);

  if (!order) {
    throw new Error("Order not found");
  }

  await new Promise((resolve) => setTimeout(resolve, 3000));

  const [updatedRows] = await Order.update(
    {
      status: "CANCELLED",
      version: order.version + 1,
    },
    {
      where: {
        id,
        version: order.version,
      },
    },
  );

  if (updatedRows === 0) {
    return { conflict: true };
  }

  const updatedOrder = await Order.findByPk(id);

  return { conflict: false, order: updatedOrder };
}

module.exports = {
  createUserOrder,
  confirmOrderService,
  cancelOrderService,
};
