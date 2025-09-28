const UserModel = require('../models/userModel.js');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const registerUser = async (userData) => {
    if (!userData) return 'Missing data for creating user.';
    if (userData == {}) return 'Missing data for creating user.';
    if (!userData.hasOwnProperty('username') || !userData.hasOwnProperty('password')) return 'Missing data for creating user.';
    if (userData.username == undefined || userData.username == null || userData.username == '') return 'Missing username in data for creating user.';
    if (userData.password == undefined || userData.password == null || userData.password == '') return 'Missing password in data for creating user.';
    try {
        userData.password = await bcrypt.hash(userData.password, 11);
    } catch (error) {
        return "Error encrypting password: " + error.message;
    }
    try {
        const newUser = new UserModel(userData);
        await newUser.save();
        return "User created successfully."
    } catch (error) {
        return "Error creating user: " + error.message;
    }
}

const loginUser = async (userData) => {
    if (!userData) return 'Missing data for creating user.';
    if (userData == {}) return 'Missing data for creating user.';
    if (!userData.hasOwnProperty('username') || !userData.hasOwnProperty('password')) return 'Missing data for creating user.';
    if (userData.username == undefined || userData.username == null || userData.username == '') return 'Missing username in data for creating user.';
    if (userData.password == undefined || userData.password == null || userData.password == '') return 'Missing password in data for creating user.';
    const { username, password } = userData;
    let userFound = null;
    try {
        userFound = await UserModel.findOne({ username });
        if (!userFound) return "User Not Found.";
        //console.log("userFound from authBL.loginUser func:", userFound);
    } catch (error) {
        return "Error finding user: " + error.message;
    }
    try {
        const isMatched = await bcrypt.compare(password, userFound.password);
        if (!isMatched) return "Password not correct!";
    } catch (error) {
        return "Error matching password: " + error.message;
    }
    try {
        const token = jwt.sign({ id: userFound._id }, process.env.SECRET_KEY, { expiresIn: '1d' });
        if (!token) return "Token not created.";
        return {
            token,
            user: userFound
        };
    } catch (error) {
        return "Error getting token: " + error.message;
    }
}

module.exports = { registerUser, loginUser };