// routes/mongoDB/user.js
const express = require('express');
const router = express.Router();
const User = require('../../models/User'); // Make sure this path is correct

// Login route
router.post('/login', async (req, res, next) => {
    try {
        const user = await User.findOne({ email: req.body.email });

        if (!user) {
            return res.render('user/login', { errorMessage: "Invalid email" });
        }

        if (user.password !== req.body.password) {
            return res.render('user/login', { errorMessage: "Invalid password" });
        }

        // Store user information in session
        req.session.userId = user._id;
        req.session.user = user;

        // Redirect to dashboard
        return res.redirect('/user/dashboard');
    } catch (error) {
        console.error(error);
        return next(new Error('Login failed. Please try again later.'));
    }
});

// Dashboard route
router.get('/dashboard', (req, res) => {
    if (!req.session.userId) {
        return res.redirect('/user/login');
    }

    res.render('user/dashboard', { user: req.session.user });
});

// Logout route
router.get('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            console.error(err);
            return res.redirect('/user/dashboard');
        }
        res.redirect('/user/login');
    });
});

module.exports = router;
