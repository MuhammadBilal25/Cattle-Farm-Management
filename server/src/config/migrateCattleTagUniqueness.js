const { QueryTypes } = require('sequelize');
const Cattle = require('../models/Cattle');

module.exports = async function migrateCattleTagUniqueness(sequelize) {
    const queryInterface = sequelize.getQueryInterface();
    const table = Cattle.getTableName();
    const quotedTable = queryInterface.queryGenerator.quoteTable(table);

    await sequelize.transaction(async (transaction) => {
        await sequelize.query(`LOCK TABLE ${quotedTable} IN ACCESS EXCLUSIVE MODE`, { transaction });

        // Sync installs the farm-scoped index before we remove legacy global uniqueness.
        const legacyIndexes = await sequelize.query(`
            SELECT index_name.relname AS "indexName", c.conname AS "constraintName"
            FROM pg_index i
            JOIN pg_class index_name ON index_name.oid = i.indexrelid
            JOIN pg_attribute tag ON tag.attrelid = i.indrelid AND tag.attname = 'tag_number'
            LEFT JOIN pg_constraint c ON c.conindid = i.indexrelid AND c.contype = 'u'
            WHERE i.indrelid = to_regclass(:table) AND i.indisunique AND i.indisvalid
                AND i.indnkeyatts = 1 AND i.indkey[0] = tag.attnum AND i.indpred IS NULL
        `, { replacements: { table: quotedTable }, type: QueryTypes.SELECT, transaction });

        for (const { constraintName, indexName } of legacyIndexes) {
            if (constraintName) {
                await queryInterface.removeConstraint(table, constraintName, { transaction });
            } else {
                await queryInterface.removeIndex(table, indexName, { transaction });
            }
        }
    });
};
