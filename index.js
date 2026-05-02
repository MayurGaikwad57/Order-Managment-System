const express = require("express");
require("dotenv").config();
const PORT = process.env.PORT || 4000;
const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("./config/dbConnection");

const models = {
  Order: require("./db/models/order")(sequelize, DataTypes),
  Payment: require("./db/models/payments")(sequelize, DataTypes),
};

Object.keys(models).forEach((modelName) => {
  if (models[modelName].associate) {
    models[modelName].associate(models);
  }
});

const app = express();

app.use(express.json());

const orderRoutes = require("./modules/order/order-routes");
app.use("/app", orderRoutes);

app.listen(PORT, () => console.log("Application started", PORT));
