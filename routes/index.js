const express = require('express');
const router = express.Router();
const axios = require('axios');

router.get('/', async (req, res, next) => {
    try {
        const response = await axios.get(`https://api.example.com/v1/canteens`, {
            params: {
                access_key: "0af1b6ed18bf3960f589ba63f0417954",
            },
        });

        // Filter canteens based on location or any specific criteria
        const canteens = response.data.data.filter(canteen => canteen.location === 'AU'); // Adjust the condition as needed
        res.render('index', { 
            canteens,
            userId: req.session.userId
        });
    } catch (error) {
        try {
            const jsonUrl = `http://localhost:3000/data/canteens`; // Replace with your local server URL
            const jsonResponse = await axios.get(jsonUrl);
            const canteens = jsonResponse.data.data.filter(canteen => canteen.location === 'IN'); // Adjust the condition as needed
            res.render('index', { 
                canteens,
                userId: req.session.userId
            });
        } catch (fileError) {
            console.log(fileError);
            const err = new Error('Error reading user data or fetching local JSON file');
            err.status = 500;
            return next(err); // Forward to error-handling middleware        
        }    
    }
});

module.exports = router;
