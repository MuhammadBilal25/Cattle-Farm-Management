const app = require('./src/app');
const { connectDB, sequelize } = require('./src/config/database');
const migrateCattleTagUniqueness = require('./src/config/migrateCattleTagUniqueness');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();
    // Sync models
    await sequelize.sync({ alter: true });
    await migrateCattleTagUniqueness(sequelize);
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
