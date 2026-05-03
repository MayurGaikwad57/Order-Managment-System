const paymentService = require("./payment-service");

async function createPayments(req, res) {
  try {
    console.log(req);
    const payments = await paymentService.createPayments(req.body);
    return res.status(200).json(payments);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

module.exports = {
  createPayments,
};
