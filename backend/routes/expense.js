const express = require('express');
const router = express.Router();

const expenseController = require('../controllers/expenseController');
const { authenticate } = require('../middleware/auth');

router.post('/add-expense', authenticate, expenseController.addExpense);

router.get('/get-expense', authenticate, expenseController.getExpenses);

router.delete('/delete-expense/:id', authenticate, expenseController.deleteExpense);

module.exports = router;