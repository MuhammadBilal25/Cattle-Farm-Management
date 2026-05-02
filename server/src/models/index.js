const { sequelize } = require('../config/database');
const User = require('./User');
const Cattle = require('./Cattle');
const HealthRecord = require('./HealthRecord');
const MilkProduction = require('./MilkProduction');
const Inventory = require('./Inventory');
const Transaction = require('./Transaction');
const Task = require('./Task');
const Farm = require('./Farm');

// Associations

// User -> Farm
Farm.hasMany(User, { foreignKey: 'farmId', constraints: false });
User.belongsTo(Farm, { foreignKey: 'farmId', constraints: false });

// Health Record -> Cattle
Cattle.hasMany(HealthRecord, { foreignKey: 'cattleId', onDelete: 'CASCADE' });
HealthRecord.belongsTo(Cattle, { foreignKey: 'cattleId' });

// Health Record -> Vet (User)
User.hasMany(HealthRecord, { foreignKey: 'vetId', as: 'treatments_given' });
HealthRecord.belongsTo(User, { foreignKey: 'vetId', as: 'vet' });

// Milk Production -> Cattle
Cattle.hasMany(MilkProduction, { foreignKey: 'cattleId', onDelete: 'CASCADE' });
MilkProduction.belongsTo(Cattle, { foreignKey: 'cattleId' });

// Task -> Assigned User
User.hasMany(Task, { foreignKey: 'assignedToId', as: 'tasks' });
Task.belongsTo(User, { foreignKey: 'assignedToId', as: 'Assignee' });

// Transaction -> Created By User (Optional but good for audit)
User.hasMany(Transaction, { foreignKey: 'createdById' });
Transaction.belongsTo(User, { foreignKey: 'createdById' });

module.exports = {
    sequelize,
    User,
    Cattle,
    HealthRecord,
    MilkProduction,
    Inventory,
    Transaction,
    Task,
    Farm,
};
