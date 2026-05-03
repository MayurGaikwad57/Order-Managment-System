"use strict";

const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("../../config/dbConnection");

const db = {};

// Load models
db.Order = require("./order")(sequelize, DataTypes);
db.Payment = require("./payments")(sequelize, DataTypes);

// Run associations
Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

// Export everything
db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
