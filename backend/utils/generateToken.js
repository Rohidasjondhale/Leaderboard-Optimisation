const jwt = require('jsonwebtoken');

function generateToken(user){
    return jwt.sign({
        id:user.id,
        isPremium:user.isPremium
    },"secretkey");
}

module.exports = generateToken;