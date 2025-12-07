const express = require('express');
const app = express();
const routes = require('./routes/index');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const path = require('path');
const AuthConfig = require('./interceptors/AuthConfig');
const passport = require('passport');

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));
app.use(cookieParser());
app.use(AuthConfig.initialize());

app.use('/', routes);

module.exports = app;





