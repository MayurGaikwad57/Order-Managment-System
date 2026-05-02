const express = require("express");
const router = express.Router();
const {
  createOrder,
  confirmOrder,
  cancelOrder,
} = require("./order-controller");

router.post("/orders", createOrder);
router.post("/orders/:id/confirm", confirmOrder);
router.post("/orders/:id/cancel", cancelOrder);

module.exports = router;
