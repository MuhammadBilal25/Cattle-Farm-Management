const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const Cattle = require('./Cattle');
const User = require('./User'); // For Vet reference

const HealthRecord = sequelize.define('HealthRecord', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    farmId: {
        type: DataTypes.UUID,
        allowNull: false,
    },
    type: {
        type: DataTypes.ENUM('Vaccination', 'Treatment', 'Checkup', 'Disease'),
        allowNull: false,
    },
    date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        defaultValue: DataTypes.NOW,
    },
    diagnosis: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    treatment: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    vaccine_name: {
        type: DataTypes.STRING,
        allowNull: true, // Only for vaccinations
    },
    next_due_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
    },
    notes: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    status: {
        type: DataTypes.ENUM('Pending', 'Completed', 'Due', 'Missed'),
        defaultValue: 'Pending',
        allowNull: true, // Optional for other types, mainly for Vaccination
    },
}, {
    timestamps: true,
});

// Relationships will be defined in index.js to avoid circular deps during init, 
// but good to note here: Cattle.hasMany(HealthRecord), User.hasMany(HealthRecord)
module.exports = HealthRecord;
