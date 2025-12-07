const userRepository = require('../repositories/UserRepository');
const bcrypt = require('bcrypt');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const JWTstrategy = require('passport-jwt').Strategy;
const ExtractJWT = require('passport-jwt').ExtractJwt;

    passport.use(
        'signup',
        new LocalStrategy({
            usernameField: 'username',
            passwordField: 'password',
            passReqToCallback: true
        }, 
           async (req, username, password, done) => {
            try {
                const hash = await bcrypt.hash(password, 10);
                req.body.password = hash;
                const registered = await userRepository.registerUser(req.body);
                return done(null, registered);
            } catch(error) {
                return done(error);
            }
           }
        )
    )
    



    passport.use(
        'login', 
        new LocalStrategy( {
            usernameField: 'username',
            passwordField: 'password'
        }, 
        async (username,password, done) => {
            try {
                const maybeUser = await userRepository.getUserByUsername(username);
                if(!maybeUser) {
                    return done(null, false, { message: `User with usernae ${username} not found` });
                }
                const isValidPassword = await bcrypt.compare(password, maybeUser.passwordHash);
                if(!isValidPassword) {
                    return done(null, false, {message: 'Incorrect password.'} )
                }
                return done(null, maybeUser, {message: 'succesful authentication.'}); 
            }   
             catch(error) {
            done(error);
            }
        })
    );

    passport.use(
    new JWTstrategy(
        {
        secretOrKey: 'TOP_SECRET',
        jwtFromRequest: ExtractJWT.fromAuthHeaderAsBearerToken()  
        },
        async (token, done) => {
        try {
            return done(null, token.user);
        } catch (error) {
            return done(error);
        }
        }
    )
);


module.exports = passport;