const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Cattle = sequelize.define('Cattle', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    tag_number: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    farmId: {
        type: DataTypes.UUID,
        allowNull: false,
    },
    breed: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    dob: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
    gender: {
        type: DataTypes.ENUM('Male', 'Female'),
        allowNull: false,
    },
    weight: {
        type: DataTypes.FLOAT, // in kg
        allowNull: true,
    },
    category: {
        type: DataTypes.ENUM('Dairy', 'Beef', 'Calf', 'Bull'),
        allowNull: false,
    },
    photo_url: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    status: {
        type: DataTypes.ENUM('Active', 'Sold', 'Deceased'),
        defaultValue: 'Active',
    },
}, {
    timestamps: true,
});

module.exports = Cattle;
