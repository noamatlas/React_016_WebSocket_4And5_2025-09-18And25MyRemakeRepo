const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
    threadId: { type: String, required: true },
    msgId: { type: mongoose.Schema.Types.ObjectId, required: true },
    sender: { type: String, required: true },
    receiver: { type: String, required: true },
    content: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
}, {
    versionKey: false
});

const Message = mongoose.model('message', messageSchema, "messages");

module.exports = Message;