const express = require('express');
const app = express();
const routes = require('./routes/index');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const path = require('path');
const AuthConfig = require('./interceptors/AuthConfig');
const passport = require('passport');
const cors = require('cors')

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));
app.use(cookieParser());
app.use(AuthConfig.initialize());

app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  credentials: true
}))

app.use('/', routes);

module.exports = app;





