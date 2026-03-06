const express = require('express');
const app = express();
const cors = require('cors');

const sequelize = require('./config/db');

const User = require('./models/User');
const Expense = require('./models/Expense');

const expenseRoutes = require('./routes/expense');
const userRoutes = require('./routes/user');
const premiumRoutes = require('./routes/premium');

app.use(cors());
app.use(express.json());

app.use('/expense', expenseRoutes);
app.use('/user', userRoutes);
app.use('/premium', premiumRoutes);

User.hasMany(Expense);
Expense.belongsTo(User);

sequelize.sync()
.then(()=>{

app.listen(3000,()=>{
console.log("Server running on port 3000");
})

})
.catch(err=>console.log(err));