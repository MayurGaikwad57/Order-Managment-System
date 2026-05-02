const Order = require("../../db/models/order");
const {
  createUserOrder,
  cancelOrderService,
  confirmOrderService,
} = require("./order-service");
async function createOrder(req, res) {
  try {
    const order = await createUserOrder(req.body);

    if (!order.isDuplicate) {
      return res.status(201).json({
        message: "Order Created",
        order: order,
      });
    } else {
      return res.status(500).json({
        message: "Order Already created",
        order: order,
      });
    }
  } catch (error) {
    console.error("error", error);
    res.status(500).json({
      message: "Error creating order",
    });
  }
}

// Confirm Order
async function confirmOrder(req, res) {
  try {
    const { id } = req.params;

    const result = await confirmOrderService(id);

    if (result.conflict) {
      return res.status(409).json({
        message: "Conflict: Order already modified",
      });
    }

    return res.json({
      message: "Order confirmed",
      data: result.order,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// Cancel Order
async function cancelOrder(req, res) {
  try {
    const { id } = req.params;

    const result = await cancelOrderService(id);

    if (result.conflict) {
      return res.status(409).json({
        message: "Conflict: Order already modified",
      });
    }

    return res.json({
      message: "Order cancelled",
      data: result.order,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = {
  createOrder,
  confirmOrder,
  cancelOrder,
};
