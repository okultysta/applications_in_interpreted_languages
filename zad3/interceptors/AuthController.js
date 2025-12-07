const passport = require('passport');
const jwt = require('jsonwebtoken');


exports.authenticate = async (req, res, next) => {
    passport.authenticate('login', (err, user, info) => {
        try {
            if(err|| !user) {
                const error = new Error('An error occurred.');
                return next(error);
            }
            req.login(
                user, 
                {session: false},
                async (error) => {
                    if (error) return next(error);
                    const body = {
                        id: user.userId,
                        username: user.username, 
                        email: user.email,
                        roleId: user.roleId
                    }
                    const token = jwt.sign({user:body}, 'TOP_SECRET', { expiresIn: '1h' })
                    return res.json({token});
                }
            );
        } catch(error) {
            return next(error);
        }
    })(req, res, next);
}
exports.register = (req, res, next) => {
    passport.authenticate('signup', { session: false }, (err, user, info) => {
        if (err) return next(err);
        if (!user) return res.status(400).json({ message: info?.message || 'Signup failed' });

        res.json({
            message: 'Signup successful'
        });
    })(req, res, next);
}



   exports.authenticateJwt = passport.authenticate('jwt', { session: false });

