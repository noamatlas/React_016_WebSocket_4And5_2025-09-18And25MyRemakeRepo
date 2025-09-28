const router = require('express').Router();
const { registerUser, loginUser } = require('../BLs/authBL.js');

router.post('/register', async (req, res) => {
    const userData = req.body;
    const response = await registerUser(userData);
    res.send(response);
});

router.post('/login', async (req, res) => {
    const userData = req.body;
    const response = await loginUser(userData);
    res.send(response);
});

module.exports = router;