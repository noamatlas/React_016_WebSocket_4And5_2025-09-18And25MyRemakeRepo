import React, { useState, useEffect } from 'react';
import './style.css';
import { useSelector, useDispatch } from 'react-redux';
import { sendMsgsHttpPostReq } from '../../utils/httpMethods.js';

export const ChatBoxComp = () => {
    //what we get from redux state myUser (LogComp.jsx did): myUser = {token: token, user: {_id, username, password }}
    //what we get from redux state socket (App.jsx did): socket
    const dispatch = useDispatch();
    const socket = useSelector(state => state.socket);
    const userIAm = useSelector(state => state.myUser);
    if (!socket || !userIAm.user || !userIAm.token) {
        if (!socket) console.log('socket missing in ChatlistComp.');
        if (!userIAm.user) console.log('user missing in ChatlistComp.');
        if (!userIAm.token) console.log('token missing in ChatlistComp.');
        return (<div>Data missing in component ChatlistComp.</div>);
    }
    const messages = useSelector(state => state.messages);
    let pal_user = messages.chat_pal;
    let [newMessage, setNewMessage] = useState('');

    socket.on('get_message', msgData => {
        let tempMsgsArr = messages.chat_messages;
        tempMsgsArr.push(msgData);
        dispatch({
            type: 'SET_MESSAGES',
            payload: {
                chat_pal: pal_user,
                chat_messages: tempMsgsArr
            }
        });
    });

    const sendNewMessage = async () => {
        let newMsgText = newMessage;
        newMsgText.trim();
        if (newMsgText.length == 0) return;
        const threadId = [userIAm.user._id, pal_user.user._id].sort().join("_");
        //console.log("threadId:", threadId);
        const newMsgObj = {
            threadId,
            sender: userIAm.user._id,
            receiver: pal_user.user._id,
            content: newMsgText
        };
        try {
            //put new msg in db:
            let response = await sendMsgsHttpPostReq(newMsgObj);

            if (typeof response == 'string') {
                alert(`Couldn't send new message: ${response}`);
            } else {
                //send it through the socket to the pal:
                //console.log("new message as response object in sendNewMessage func:", response);
                let tempMsgObj = response;
                //add pal's socketId, so the socket will know to whom it should send the msg:
                tempMsgObj.palSocketId = pal_user.socketId;
                socket.emit('send_message', tempMsgObj);

                //let my own list of messages here have the new msg too (with the help of redux):
                let tempMsgsArr = messages.chat_messages;
                tempMsgsArr.push(response);
                dispatch({
                    type: 'SET_MESSAGES',
                    payload: {
                        chat_pal: pal_user,
                        chat_messages: tempMsgsArr
                    }
                });
                setNewMessage('');
            }
        } catch (error) {
            alert(`Error sending new message: ${error.message}`);
        }
    }

    return (
        <div className='rightSideContainer'>
            <div className='chatbox-container'>
                <div className='chatbox'>
                    {
                        messages.chat_messages.length == 0 ? <h4>No messages yet.</h4> :
                            messages.chat_messages.map((msg, index) =>
                                <p key={index} 
                                    style={{ 
                                        backgroundColor: msg.sender == userIAm.user._id ? 'green' : 'grey', 
                                        : msg.sender == userIAm.user._id ? 'start' : 'end'
                                    }}>
                                    {msg.content}
                                </p>
                            )
                    }
                </div>
            </div>        
            <div className='newMsgBox'>            
                <input type="text" placeholder='write a new message...' name="newMessage" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} />
                <button onClick={sendNewMessage}>Send</button>            
            </div>  
        </div>    
    );
}