const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid'); // Import UUID
const { User, Farm } = require('../models');
const { validateRegisterInput } = require('../dtos/authDto');

exports.register = async (req, res) => {
    try {
        const { errors, isValid } = validateRegisterInput(req.body);

        if (!isValid) {
            // Return the first error found or all of them
            const firstError = Object.values(errors)[0];
            return res.status(400).json({ message: firstError });
        }

        const { name, email, password, role, farmName } = req.body;

        // Check if user exists
        let user = await User.findOne({ where: { email } });
        if (user) {
            return res.status(400).json({ message: 'User already exists' });
        }

        let farmId = req.body.farmId;

        // If no farmId passed, and it's a public registration (no req.user), create a new Farm
        if (!farmId && !req.user) {
            if (!farmName) {
                return res.status(400).json({ message: 'Farm Name is required for registration' });
            }
            const newFarm = await Farm.create({
                name: farmName
            });
            farmId = newFarm.id;
        } else if (req.user && !farmId) {
            // If logged in Admin is creating a user, use their farmId
            farmId = req.user.farmId;
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        user = await User.create({
            name,
            email,
            password: hashedPassword,
            role: role || 'Worker',
            farmId: farmId
        });

        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check user
        const user = await User.findOne({
            where: { email },
            include: [{ model: Farm }]
        });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Return JWT
        const payload = {
            user: {
                id: user.id,
                role: user.role,
                farmId: user.farmId
            },
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '1d' },
            (err, token) => {
                if (err) throw err;
                res.json({
                    token,
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                        role: user.role,
                        farmId: user.farmId,
                        farmName: user.Farm ? user.Farm.name : 'My Farm'
                    }
                });
            }
        );
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
