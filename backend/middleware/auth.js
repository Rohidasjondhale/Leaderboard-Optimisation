const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.authenticate = async (req,res,next)=>{

try{

const token = req.header('Authorization');

const decoded = jwt.verify(token,"secretkey");

const user = await User.findByPk(decoded.id);

req.user = user;

next();

}catch(err){

return res.status(401).json({message:"User not authorized"});

}

};