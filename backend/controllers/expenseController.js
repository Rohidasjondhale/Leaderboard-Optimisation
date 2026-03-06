const Expense = require('../models/Expense');

exports.addExpense = async (req,res)=>{

try{

const {amount,description,category} = req.body;

const expense = await Expense.create({

amount,
description,
category,
userId:req.user.id

});

res.status(201).json(expense);

}catch(err){

res.status(500).json(err);

}

};


exports.getExpenses = async (req,res)=>{

try{

const expenses = await Expense.findAll({

where:{userId:req.user.id}

});

res.json({expenses});

}catch(err){

console.log(err);

}

};


exports.deleteExpense = async (req,res)=>{

const id = req.params.id;

await Expense.destroy({

where:{
id:id,
userId:req.user.id
}

});

res.json({message:"Deleted"});

};