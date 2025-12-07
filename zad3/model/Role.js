const { DataTypes } = require('sequelize');
const sequelize = require('../data/db-config');



const Role = sequelize.define('Role', {
    roleId: {
        type: DataTypes.INTEGER,
            allowNull:false,
            primaryKey:true,
            autoIncrement:true,
            allowNull:false,
            field: 'role_id'
    },
    type: DataTypes.STRING(255),
            allowNull:false
},
    {
        tableName: 'roles',
        timestamps: false
        }
);

module.exports = Role;