const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Expense = sequelize.define("Expense",{

amount:{
type:DataTypes.INTEGER
},

description:{
type:DataTypes.STRING
},

category:{
type:DataTypes.STRING
},

userId:{
type:DataTypes.INTEGER
}

});

module.exports = Expense;