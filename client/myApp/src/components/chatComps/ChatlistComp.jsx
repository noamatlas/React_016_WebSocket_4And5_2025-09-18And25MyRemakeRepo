import React, { useState, useEffect } from 'react';
import './style.css';
import { sendMsgsHttpGetReq } from '../../utils/httpMethods.js';
import { useSelector, useDispatch } from 'react-redux';

export const ChatlistComp = () => {
    const dispatch = useDispatch();
    let [onlineUsers, setOnlineUsers] = useState([]);

    //what we get from redux state myUser (LogComp.jsx did): myUser = {token: token, user: {_id, username, password }}
    //what we get from redux state socket (App.jsx did): socket
    const socket = useSelector(state => state.socket);
    const userIAm = useSelector(state => state.myUser);
    if (!socket || !userIAm.user || !userIAm.token) {
        if (!socket) console.log('socket missing in ChatlistComp.');
        if (!userIAm.user) console.log('user missing in ChatlistComp.');
        if (!userIAm.token) console.log('token missing in ChatlistComp.');
        return (<div>Data missing in component ChatlistComp.</div>);
    }
    // console.log("socket in ChatlistComp:", socket);
    // console.log("userIAm in ChatlistComp:", userIAm);
    socket.on('users_list', usersFromMain => {
        //usersFromMain = [{socketId, user({_id, username, password })}]
        //console.log("Online users:", usersFromMain);
        //console.log("Online users users:", usersFromMain[0].user);
        let relevantUsers = usersFromMain.filter(usr => usr.user.username != userIAm.user.username);
        //console.log("relevantUsers:", relevantUsers);
        setOnlineUsers(relevantUsers);
    });

    const getUserChat = async (usr) => {
        if (!usr) return;

        //my own id: userIAm.user._id
        //my chat pal id: usr.user._id
        //combine them together to form a threadId:
        const threadId = [userIAm.user._id, usr.user._id].sort().join("_");
        try {
            let response = await sendMsgsHttpGetReq(threadId);
            dispatch({
                type: 'SET_MESSAGES',
                payload: {
                    chat_pal: usr,
                    chat_messages: response
                }
            });
        } catch (error) {
            alert(`Error fetching messages: ${error.message}`);
        }
    }

    return (
        <div className='users-list'>
            <h4>Online Users:</h4>
            {
                onlineUsers.length == 0
                    ?
                    <p>No Users Online.</p>
                    :
                    onlineUsers.map(usr => <div key={usr.socketId} onClick={() => getUserChat(usr)} className='oneUsrOnline'>
                        {usr.user.username}
                    </div>)
            }
        </div>
    );
}