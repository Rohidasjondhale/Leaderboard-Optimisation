const Sequelize = require('sequelize');
const sequelize = require('../config/db');

const User = sequelize.define('user',{

name:{
type:Sequelize.STRING
},

email:{
type:Sequelize.STRING,
unique:true
},

password:{
type:Sequelize.STRING
},

isPremium:{
type:Sequelize.BOOLEAN,
defaultValue:false
}

});

module.exports = User;