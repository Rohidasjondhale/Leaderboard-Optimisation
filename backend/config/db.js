const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("expenseapp", "root", "Google@123", {
    host: "localhost",
    dialect: "mysql"
});

module.exports = sequelize;