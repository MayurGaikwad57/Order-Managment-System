const { Payment, Order, sequelize } = require("../../db/models");

async function createPayments(data) {
  const { order_id, amount, payment_method, idempotency_key } = data;

  const t = await sequelize.transaction();

  try {
    // ✅ Idempotency
    const existing = await Payment.findOne({
      where: { idempotency_key },
      transaction: t,
    });

    if (existing) {
      return existing;
    }

    // ✅ Validate order
    const order = await Order.findByPk(order_id, { transaction: t });

    if (!order) {
      throw new Error("Order not found");
    }

    // ✅ Validate state
    if (order.status !== "CREATED" && order.status !== "PAYMENT_FAILED") {
      console.log("order statsu", order.status);
      throw new Error("Order not eligible for payment");
    }

    // ✅ Validate amount
    if (Number(order.total_amount) !== Number(amount)) {
      throw new Error("Amount mismatch");
    }

    // ✅ Create payment
    const payment = await Payment.create(
      {
        order_id,
        amount,
        payment_method,
        idempotency_key,
        status: "PENDING",
      },
      { transaction: t },
    );

    // ✅ Simulate payment
    const isSuccess = Math.random() < 0.7;
    const paymentStatus = isSuccess ? "SUCCESS" : "FAILED";

    // ✅ Update payment
    await Payment.update(
      {
        status: paymentStatus,
        transaction_id: "txn_" + Date.now(),
      },
      {
        where: { id: payment.id },
        transaction: t,
      },
    );

    // ❌ Introduce failure simulation (important for learning)
    if (Math.random() < 0.2) {
      throw new Error("Simulated crash after payment update");
    }

    // ✅ Update order
    const orderStatus = isSuccess ? "CONFIRMED" : "PAYMENT_FAILED";

    await Order.update(
      { status: orderStatus },
      {
        where: { id: order_id },
        transaction: t,
      },
    );

    // ✅ Commit
    await t.commit();

    return await Payment.findByPk(payment.id);
  } catch (err) {
    console.log("Transaction failed:", err.message);

    // ❌ Rollback everything
    await t.rollback();

    throw err;
  }
}

module.exports = {
  createPayments,
};
