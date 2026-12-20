const assert = require('node:assert/strict');
const { randomBytes } = require('node:crypto');
const { once } = require('node:events');
const { test } = require('node:test');
const { Client } = require('pg');

require('dotenv').config({ quiet: true });

const roles = ['Admin', 'Manager', 'Worker', 'Vet', 'Accountant'];
const management = ['Admin', 'Manager'];
const cattleRoles = [...management, 'Vet'];
const milkRoles = [...management, 'Worker'];
const financeRoles = [...management, 'Accountant'];
const password = 'RouteTest!123';
const date = '2026-01-15';
const cowData = { tag_number: 'COW-01', breed: 'Jersey', dob: '2024-01-01', gender: 'Female', category: 'Dairy' };
const inventoryData = { item_name: 'Feed', category: 'Feed', quantity: 12, unit: 'kg', low_stock_threshold: 2 };
const transactionData = { type: 'Expense', category: 'Feed', amount: 12.5, date };

test('route permissions and persistence using an isolated PostgreSQL database', async (t) => {
    const databaseName = `cattle_routes_test_${randomBytes(6).toString('hex')}`;
    const maintenance = new Client({
        database: 'postgres',
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD
    });
    await maintenance.connect();
    // Close the app and its pool before removing the database created by this run.
    let databaseCreated = false;
    let sequelize;
    let server;
    t.after(async () => {
        try {
            if (server) await new Promise((resolve) => server.close(resolve));
            if (sequelize) await sequelize.close();
        } finally {
            try {
                if (databaseCreated) await maintenance.query(`DROP DATABASE "${databaseName}"`);
            } finally {
                await maintenance.end();
            }
        }
    });
    await maintenance.query(`CREATE DATABASE "${databaseName}"`);
    databaseCreated = true;

    process.env.DB_NAME = databaseName;
    process.env.JWT_SECRET = randomBytes(32).toString('hex');
    const app = require('../src/app');
    const models = require('../src/models');
    const migrateCattleTagUniqueness = require('../src/config/migrateCattleTagUniqueness');
    sequelize = models.sequelize;
    await sequelize.sync();
    const schema = sequelize.getQueryInterface();
    await schema.addConstraint(models.Cattle.getTableName(), {
        fields: ['tag_number'], type: 'unique', name: 'legacy_cattle_global_tag_key'
    });
    await schema.addIndex(models.Cattle.getTableName(), {
        fields: ['tag_number'], unique: true, name: 'legacy_cattle_global_tag_index'
    });
    await sequelize.sync({ alter: true });
    await migrateCattleTagUniqueness(sequelize);
    await migrateCattleTagUniqueness(sequelize);

    server = app.listen(0, '127.0.0.1');
    await once(server, 'listening');

    const base = `http://127.0.0.1:${server.address().port}`;
    const request = async (method, path, expected, account, payload) => {
        const headers = { 'Content-Type': 'application/json' };
        if (account) headers.Authorization = `Bearer ${account.token}`;
        const response = await fetch(base + path, {
            method, headers, body: JSON.stringify(payload)
        });
        const data = await response.json();
        assert.equal(response.status, expected, `${account?.user.role ?? 'Public'} ${method} ${path}: ${data.message ?? ''}`);
        return data;
    };
    const staffEmail = (role) => `${role.toLowerCase()}.routes@gmail.com`;
    const login = (email) => request('POST', '/api/auth/login', 200, null, { email, password });
    const register = async (email, farmName) => {
        await request('POST', '/api/auth/register', 201, null, { name: farmName, farmName, email, password, role: 'Admin' });
        return login(email);
    };

    const admin = await register(staffEmail('Admin'), 'Route Test Farm');
    const other = await register('other.farm.routes@gmail.com', 'Other Farm');
    const accounts = { Admin: admin };
    for (const role of roles.slice(1)) {
        await request('POST', '/api/users', 201, admin, { name: role, email: staffEmail(role), password, role });
        accounts[role] = await login(staffEmail(role));
        assert.equal(accounts[role].user.role, role);
    }
    const cow = await request('POST', '/api/cattle', 201, admin, cowData);
    const otherCow = await request('POST', '/api/cattle', 201, other, cowData);
    assert.notEqual(cow.id, otherCow.id);
    await request('POST', '/api/cattle', 400, admin, cowData);
    assert.equal((await request('GET', '/api/farm', 200, other)).name, 'Other Farm');
    await request('GET', '/api/farms', 401);
    assert.equal((await request('PUT', '/api/farm', 200, admin, { name: 'Updated Farm', location: '' })).location, '');
    assert.equal((await request('GET', '/api/farm', 200, other)).name, 'Other Farm');

    for (const role of roles) {
        await t.test(role, async () => {
            const account = accounts[role];
            const canManage = management.includes(role);
            const canHandleCattle = cattleRoles.includes(role);
            const canRecordMilk = milkRoles.includes(role);
            const canUseFinance = financeRoles.includes(role);
            const farm = await request('GET', '/api/farm', 200, account);
            assert.equal(farm.id, admin.user.farmId);
            assert.equal((await request('GET', '/api/farms', 200, account)).id, farm.id);
            if (role !== 'Admin') await request('PUT', '/api/farm', 403, account, { name: 'Restricted' });

            const staff = await request('GET', '/api/users', canManage ? 200 : 403, account);
            if (canManage) {
                assert.equal(staff.length, roles.length);
                assert.ok(staff.every((person) => !Object.hasOwn(person, 'password')));
            }
            const tempStaff = { email: 'temporary.routes@gmail.com', name: 'Temporary', role: 'Worker', password };
            await request('POST', '/api/users', role === 'Admin' ? 201 : 403, account, tempStaff);
            if (role === 'Admin') {
                const { user } = await login(tempStaff.email);
                await request('PUT', `/api/users/${user.id}`, 200, account, { name: 'Edited' });
                await request('DELETE', `/api/users/${user.id}`, 200, account);
            }

            const healthData = { cattleId: cow.id, type: 'Vaccination', date, vaccine_name: 'Routine vaccine', next_due_date: '', status: 'Completed' };
            const health = await request('POST', '/api/health', canHandleCattle ? 201 : 403, account, healthData);
            if (canHandleCattle) {
                assert.equal(health.next_due_date, null);
                assert.equal(health.status, 'Completed');
                const healthPath = `/api/health/${health.id}`;
                await request('PUT', healthPath, 200, account, { next_due_date: date });
                assert.equal((await request('PUT', healthPath, 200, account, { next_due_date: '' })).next_due_date, null);
                await request('DELETE', healthPath, canManage ? 200 : 403, account);
            }

            const choices = await request('GET', '/api/milk/cattle', canRecordMilk ? 200 : 403, account);
            if (canRecordMilk) {
                assert.deepEqual(choices.map(({ id }) => id), [cow.id]);
                assert.deepEqual(Object.keys(choices[0]).sort(), ['breed', 'id', 'tag_number']);
            }
            const milkData = { cattleId: cow.id, date, session: 'Morning', quantity_liters: 1.25 };
            const milk = await request('POST', '/api/milk', canRecordMilk ? 201 : 403, account, milkData);
            if (canRecordMilk) {
                const milkPath = `/api/milk/${milk.id}`;
                const milkUpdate = await request('PUT', milkPath, 200, account, { quantity_liters: 2.75 });
                assert.equal(milkUpdate.quantity_liters, 2.75);
                await request('DELETE', milkPath, canManage ? 200 : 403, account);
                if (!canManage) await request('DELETE', milkPath, 200, admin);
            }

            const item = await request('POST', '/api/inventory', 201, admin, inventoryData);
            if (!canManage) await request('POST', '/api/inventory', 403, account, inventoryData);
            const itemPath = `/api/inventory/${item.id}`;
            const adjusted = await request('PUT', itemPath, canRecordMilk ? 200 : 403, account, { quantity: 9, item_name: 'Edited Feed' });
            if (canRecordMilk) {
                assert.equal(adjusted.quantity, 9);
                assert.equal(adjusted.item_name, canManage ? 'Edited Feed' : inventoryData.item_name);
            }
            await request('DELETE', itemPath, canManage ? 200 : 403, account);

            const taskData = { description: 'Check the herd', due_date: date, assigned_to: account.user.id };
            const task = await request('POST', '/api/tasks', 201, canManage ? account : admin, taskData);
            if (!canManage) await request('POST', '/api/tasks', 403, account, taskData);
            const taskPath = `/api/tasks/${task.id}`;
            assert.equal((await request('GET', taskPath, 200, account)).assignedToId, account.user.id);
            const updatedTask = await request('PUT', taskPath, 200, account, {
                status: 'Completed', assigned_to: accounts.Vet.user.id, description: 'Check the feed'
            });
            assert.equal(updatedTask.status, 'Completed');
            assert.equal(updatedTask.assignedToId, canManage ? accounts.Vet.user.id : account.user.id);
            assert.equal(updatedTask.description, canManage ? 'Check the feed' : taskData.description);
            if (canManage) {
                await request('PUT', taskPath, 400, account, { assigned_to: other.user.id });
                assert.equal((await request('PUT', taskPath, 200, account, { assigned_to: '' })).assignedToId, null);
            }
            await request('DELETE', taskPath, canManage ? 200 : 403, account);

            const transaction = await request('POST', '/api/finance', canUseFinance ? 201 : 403, account, transactionData);
            if (canUseFinance) {
                const transactionPath = `/api/finance/${transaction.id}`;
                await request('PUT', transactionPath, 200, account, { amount: 15.5 });
                await request('DELETE', transactionPath, canManage ? 200 : 403, account);
            }

            await request('GET', '/api/cattle', canHandleCattle ? 200 : 403, account);
            const cattleData = { ...cowData, tag_number: `COW-${role}` };
            const cattle = await request('POST', '/api/cattle', 201, canHandleCattle ? account : admin, cattleData);
            if (!canHandleCattle) await request('POST', '/api/cattle', 403, account, cattleData);
            const cattlePath = `/api/cattle/${cattle.id}`;
            await request('PUT', cattlePath, canHandleCattle ? 200 : 403, account, { breed: 'Holstein' });
            await request('DELETE', cattlePath, canManage ? 200 : 403, account);
            if (!canManage) await request('DELETE', cattlePath, 200, admin);
        });
    }
});
