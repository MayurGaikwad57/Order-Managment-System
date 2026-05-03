const express = require("express");
const router = express.Router();
const { createPayments } = require("./payment-controller");

router.post("/payments", createPayments);

module.exports = router;
