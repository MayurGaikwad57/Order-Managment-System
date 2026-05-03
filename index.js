const express = require("express");
require("dotenv").config();
const PORT = process.env.PORT || 4000;
const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("./config/dbConnection");

const db = require("./db/models");

const app = express();

app.use(express.json());

const orderRoutes = require("./modules/order/order-routes");
const paymentRoutes = require("./modules/payment/payment-routes");
app.use("/app", orderRoutes);
app.use("/payment", paymentRoutes);

app.listen(PORT, () => console.log("Application started", PORT));
