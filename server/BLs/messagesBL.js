const mongoose = require('mongoose');
const messageModel = require('../models/messageModel.js');

const getMsgsByThreadId = async (threadId) => {
    try {
        const response = await messageModel.find({ threadId });
        return response;
    } catch (error) {
        return 'Error reading messages from database: ' + error.message;
    }
}

const addNewMessage = async (msgData) => {
    try {
        msgData.msgId = new mongoose.Types.ObjectId();
        let msg = new messageModel(msgData);
        await msg.save();
        return msg
    } catch (error) {
        return `Error while saving new message: ${error.message}`;
    }
}

module.exports = { getMsgsByThreadId, addNewMessage };