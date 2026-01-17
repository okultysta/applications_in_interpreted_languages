const passport = require('passport');
const jwt = require('jsonwebtoken');
const {StatusCodes} =require('http-status-codes');

exports.authenticate = async (req, res, next) => {
    passport.authenticate('login', (err, user, info) => {
        try {
            if(err|| !user) {
            const msg = err?.message || info?.message || 'Login failed';
            return res.status(401).json({ message: msg });
            }
            req.login(
                user, 
                {session: false},
                async (error) => {
                    if (error) return next(error);
                    const body = {
                        id: user.userId,
                        roleId: user.roleId
                    }
                    
                    const refreshToken = jwt.sign({user:body}, 'REFRESHING', { expiresIn: '7d' });
                    const token = jwt.sign({user:body}, 'TOP_SECRET', { expiresIn: '1h' });
                    const roleId = user.roleId;
                    return res.json({roleId, token, refreshToken});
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

exports.getNewJwtToken = (req, res) => {
    const {refreshToken } = req.body.refreshToken;
    if(!refreshToken) {
        res.status(StatusCodes.UNAUTHORIZED).json({mesage: 'Not refresh JWT token present.'});
    }
    try {
        const data  = jwt.verify(refreshToken, 'REFRESHING');
        
        const newAccessToken = jwt.sign({user:data}, 'TOP_SECRET', { expiresIn: '1h' });
        res.json({accessToken: newAccessToken});
    } catch(error) {
        res.status(StatusCodes.FORBIDDEN).json({message: 'incorrect refresh token'});
    }
}