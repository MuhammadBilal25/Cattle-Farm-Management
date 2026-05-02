const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Inventory = sequelize.define('Inventory', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    item_name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    farmId: {
        type: DataTypes.UUID,
        allowNull: false,
    },
    category: {
        type: DataTypes.ENUM('Feed', 'Medicine', 'Equipment', 'Other'),
        allowNull: false,
    },
    quantity: {
        type: DataTypes.FLOAT,
        allowNull: false,
        defaultValue: 0,
    },
    unit: {
        type: DataTypes.STRING, // kg, liters, units
        allowNull: false,
    },
    low_stock_threshold: {
        type: DataTypes.FLOAT,
        defaultValue: 10,
    },
    supplier_info: {
        type: DataTypes.STRING,
        allowNull: true,
    },
}, {
    timestamps: true,
});

module.exports = Inventory;
