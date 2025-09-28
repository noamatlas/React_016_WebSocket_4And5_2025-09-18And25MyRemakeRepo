//npm i bcrypt cors dotenv express jsonwebtoken mongoose socket.io

const express = require('express');
const app = express();
const cors = require('cors');
const http = require('http');
const jwt = require('jsonwebtoken');
const { Server } = require('socket.io');
require('dotenv').config();
require('./configs/connectDB.js')();

const authRouter = require('./routers/authRouter.js');
const messagesRouter = require('./routers/messagesRouter.js');

app.use(express.json());
app.use(cors());
app.use('/api/auth', authRouter);
app.use('/api/messages', messagesRouter);

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ['GET', 'POST']
    }
});

const onlineUsers = [];

io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    const usrObj = socket.handshake.auth.user;
    console.log("socket.handshake:", socket.handshake);
    if (!token) {
        return next(new Error('Authentication Error: token is missing'));
    }
    try {
        const payload = jwt.verify(token, process.env.SECRET_KEY);
        socket.userId = payload.id;
        socket.userObj = usrObj;
        next();
    } catch (error) {
        next(new Error(`Authentication Error: ${error.message}`));
    }
});

io.on('connection', (socket) => {
    console.log(`User connected: ${socket.userId}.`);
    onlineUsers.push({
        socketId: socket.id,
        user: socket.userObj
    });
    //onlineUsers.forEach(u => console.log(u));
    console.log("Online Users:", onlineUsers);
    io.emit('users_list', onlineUsers);

    socket.on('send_message', messageDetails => {
        //console.log("messageDetails in main.js-send_message event:", messageDetails);
        let { palSocketId } = messageDetails;
        io.to(palSocketId).emit('get_message', messageDetails);
    });

    socket.on('disconnect', () => {
        const index = onlineUsers.findIndex(usr => usr.socketId == socket.id);
        if (index >= 0) onlineUsers.splice(index, 1);
        console.log(`User disconnected: ${socket.userId}.`);
        io.emit('users_list', onlineUsers);
    });
});

server.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}.`);
});