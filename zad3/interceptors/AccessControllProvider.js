const JWTstrategy = require('passport-jwt').Strategy;




exports.allowRoles = (roleId) => {
    return (req, res, next) => {
        if(roleId != req.user.roleId) {
            return res.status(403).json({ message: "Access denied" });
        }
        next();
    }
}