const { DataTypes } = require('sequelize');
const sequelize = require('../data/db-config');
const Role = require('./Role');
const User = sequelize.define('User', {
     userId: {
            type: DataTypes.INTEGER,
            allowNull:false,
            primaryKey:true,
            autoIncrement:true,
            allowNull:false,
            field: 'user_id'
        },
        roleId: {
            type: DataTypes.INTEGER,
            allowNull:false,
            field: 'role_id'
        },
        username: {
            type: DataTypes.STRING(255),
            allowNull:false,
            unique: true
        },
        passwordHash : {
            type: DataTypes.STRING(60),
            allowNull:false,
            field: 'password_hash'
        },
        email: {
            type: DataTypes.STRING(255),
            allowNull:false,
            unique: true
        },
        phoneNumber: {
            type: DataTypes.STRING(9),
            allowNull: false,
            field: 'phone_number'
        }
    },{
        tableName: 'users',
        timestamps: false
        });
        
User.belongsTo(Role, {foreignKey: 'roleId'});

module.exports = User;

