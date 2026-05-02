const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const MilkProduction = sequelize.define('MilkProduction', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    farmId: {
        type: DataTypes.UUID,
        allowNull: false,
    },
    date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        defaultValue: DataTypes.NOW,
    },
    session: {
        type: DataTypes.ENUM('Morning', 'Evening'),
        allowNull: false,
    },
    quantity_liters: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    fat_content: {
        type: DataTypes.FLOAT,
        allowNull: true,
    },
}, {
    timestamps: true,
});

module.exports = MilkProduction;
