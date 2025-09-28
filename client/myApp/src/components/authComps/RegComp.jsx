import React, { useState } from 'react';
//import './style.css';
import { useNavigate } from 'react-router-dom';
import { sendAuthPostHttpReq } from '../../utils/httpMethods.js';

export const RegComp = () => {
    const navigate = useNavigate();
    let [userState, setUserState] = useState({ username: '', password: '' });
    const setMyUserState = (e) => {
        const { name, value } = e.target;
        setUserState({ ...userState, [name]: value });
    }

    const signUpFunc = async () => {
        if (userState.username == '' || userState.password == '') return alert("Please provide all fields!");
        let response = await sendAuthPostHttpReq('register', userState);
        alert(response);
        if (response == "User created successfully.") {
            navigate('/login');
        }
    }

    return (
        <div>
            <h1>Register as a new user:</h1>
            <input type="text" name="username" placeholder='username...' onChange={setMyUserState} />
            <input type="text" name="password" placeholder='password...' onChange={setMyUserState} />
            <div>
                <button onClick={signUpFunc}>Sign Up</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'row' }}></div>
            <label>Already have a account?</label>
            <button onClick={() => navigate('/login')}>Sign In</button>
        </div>
    );
}