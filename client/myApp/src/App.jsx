//npm i axios react-redux react-router-dom redux socket.io-client
import { useState, useMemo } from 'react'
import './App.css'
import { io } from 'socket.io-client';
import { useSelector, useDispatch } from 'react-redux';
import { Routes, Route } from 'react-router-dom';

import { RegComp } from './components/authComps/RegComp';
import { LogComp } from './components/authComps/LogComp';
import { ChatlistComp } from './components/chatComps/ChatlistComp';
import { ChatBoxComp } from './components/chatComps/ChatBoxComp';

function App() {
  const dispatch = useDispatch();
  const myUser = useSelector(state => state.myUser);
  //console.log("myUser.user from App.jsx after dispach:", myUser.user);

  // const socket = useMemo(() => {
  //   let tempSocket = null;
  //   if (!myUser) {
  //     //still: tempSocket == null  
  //   } else {
  //     tempSocket = io("http://localhost:3000", {
  //       auth: {
  //         token: myUser.token ? myUser.token : localStorage.getItem('token')
  //       },
  //       query: {
  //         user: { username: myUser.user.username, password: myUser.user.password, _id: myUser.user._id }
  //       }
  //     });
  //   }
  //   console.log("tempSocket after asign:", tempSocket);
  //   console.log("tempSocket.query after asign:", tempSocket?.query);
  //   dispatch({ type: 'SET_SOCKET', payload: tempSocket });
  //   return tempSocket;
  // }, [myUser]);

  const socket = useMemo(() => {
    if (!myUser) return null;
    return io("http://localhost:3000", {
      auth: {
        token: myUser.token ? myUser.token : localStorage.getItem("token"),
        user: myUser.user //in query you can't pass an object. in auth you can!
        //if you want to set a query property, gove it a string: JSON.stringify(myUser.user)
      }
    });
  }, [myUser]);

  dispatch({ type: 'SET_SOCKET', payload: socket });

  const logThisOut = () => {
    dispatch({ type: 'NULL_USER' });
    socket.disconnect();
  }

  return (
    <>
      {
        !myUser ?
          <Routes>
            <Route path='/' element={<RegComp />} />
            <Route path='/login' element={<LogComp />} />
          </Routes>
          :
          <div>
            <div className='app_jsx_nav'>
              <h3>I am: {myUser.user.username}</h3>
              <button onClick={logThisOut} >Log Out</button>              
            </div>
            <br />
            <div style={{ display: 'flex', flexDirection: 'row', width: '100%' }}>
              <ChatlistComp />
              <ChatBoxComp />
            </div>
          </div>
      }
    </>
  )
}

export default App
