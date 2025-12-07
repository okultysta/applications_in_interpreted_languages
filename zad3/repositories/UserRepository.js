const User = require('../model/User');


module.exports.registerUser = async (newUserData) => {
    return User.create({
            //roleId: newUserData.roleId,
            roleId: 1,
            username: newUserData.username,
            passwordHash: newUserData.password,
            email: newUserData.email,
            phoneNumber: newUserData.phoneNumber,
        });

    
}

module.exports.getUserByUsername = (givenUsername) => {
    return User.findOne({
        where: {
            username: givenUsername
        }
    });
}

