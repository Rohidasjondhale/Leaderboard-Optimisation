const User = require('../models/User');
const Expense = require('../models/Expense');
const sequelize = require('../config/db');

exports.getLeaderboard = async (req, res) => {
    try {

        const leaderboard = await Expense.findAll({
            attributes: [
                'userId',
                [sequelize.fn('SUM', sequelize.col('amount')), 'total_cost']
            ],
            include: [
                {
                    model: User,
                    attributes: ['name']
                }
            ],
            group: ['userId'],
            order: [[sequelize.literal('total_cost'), 'DESC']]
        });

        const result = leaderboard.map(e => {
            return {
                name: e.user.name,
                total_cost: e.dataValues.total_cost
            };
        });

        res.status(200).json(result);

    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
};