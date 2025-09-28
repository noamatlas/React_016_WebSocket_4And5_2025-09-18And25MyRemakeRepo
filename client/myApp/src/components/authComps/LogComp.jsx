import React, { useState } from 'react';
//import './style.css';
import { useNavigate } from 'react-router-dom';
import { sendAuthPostHttpReq } from '../../utils/httpMethods.js';
import { useDispatch } from 'react-redux';

export const LogComp = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    let [userState, setUserState] = useState({ username: '', password: '' });
    const setMyUserState = (e) => {
        const { name, value } = e.target;
        setUserState({ ...userState, [name]: value });
    }

    const logInFunc = async () => {
        if (userState.username == '' || userState.password == '') return alert("Please provide all fields!");
        let response = await sendAuthPostHttpReq('login', userState);
        if (typeof response == 'string') {
            alert(response);
        } else {
            localStorage.setItem("token", response.token);
            dispatch({ type: 'SET_USER', payload: response });
            //App.jsx will see the redux user, and automatically navigate as necessary
        }
    }

    return (
        <div>
            <h1>Log In:</h1>
            <input type="text" name="username" placeholder='username...' onChange={setMyUserState} />
            <input type="text" name="password" placeholder='password...' onChange={setMyUserState} />
            <div>
                <button onClick={logInFunc}>Log In</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'row' }}></div>
            <label>Don't have a account?</label>
            <button onClick={() => navigate('/')}>Sing Up</button>
        </div>
    );
}