const express = require('express');
const router = express.Router();
const { getCollection, insertItem } = require('../utils/jsonDb');

// @route   POST /api/auth/signup
// @desc    Register a new user
// @access  Public
router.post('/signup', (req, res) => {
    const { name, email, password } = req.body;

    // Simple validation
    if (!name || !email || !password) {
        return res.status(400).json({ success: false, message: 'Please enter all fields' });
    }

    try {
        const users = getCollection('users');

        // Check if user already exists
        const userExists = users.find(user => user.email === email);
        if (userExists) {
            return res.status(400).json({ success: false, message: 'User already exists' });
        }

        // Create new user
        // Note: In production, password must be hashed (e.g., using bcrypt)
        // Storing plain text password for this demo/prototype only as requested.
        const newUser = {
            name,
            email,
            password
        };

        const savedUser = insertItem('users', newUser);

        res.json({
            success: true,
            user: {
                id: savedUser._id,
                name: savedUser.name,
                email: savedUser.email
            },
            message: 'Registration successful'
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});

// @route   POST /api/auth/login
// @desc    Authenticate user & get token (mock)
// @access  Public
router.post('/login', (req, res) => {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Please enter all fields' });
    }

    try {
        const users = getCollection('users');

        // Check for user
        const user = users.find(user => user.email === email);
        if (!user) {
            return res.status(400).json({ success: false, message: 'User does not exist' });
        }

        // Validate password
        // In production, compare hashed passwords: bcrypt.compare(password, user.password)
        if (password !== user.password) {
            return res.status(400).json({ success: false, message: 'Invalid credentials' });
        }

        res.json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            },
            message: 'Login successful'
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});

module.exports = router;
