const express = require('express');
const router = express.Router();
const path = require('path');

// Serve the canteens JSON file
router.get('/canteens', (req, res) => {
    res.sendFile(path.join(__dirname, '../data/canteens.json'), (err) => {
        if (err) {
            console.error(`Error sending file: ${err}`);
            res.status(err.status).end();
        }
    });
});

// Serve the menu JSON file
router.get('/menu', (req, res) => {
    res.sendFile(path.join(__dirname, '../data/menu.json'), (err) => {
        if (err) {
            console.error(`Error sending file: ${err}`);
            res.status(err.status).end();
        }
    });
});

module.exports = router;
