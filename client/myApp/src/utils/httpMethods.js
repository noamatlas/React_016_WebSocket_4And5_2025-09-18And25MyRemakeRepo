import axios from 'axios';

export const sendAuthPostHttpReq = async (path, userData) => {
    try {
        const { data: response } = await axios.post(`http://localhost:3000/api/auth/${path}`, userData);
        return response;
    } catch (error) {
        return "Error from sendAuthPostHttpReq :" + error.message;
    }
}

export const sendMsgsHttpGetReq = async (threadId) => {
    try {
        const { data: response } = await axios.get(`http://localhost:3000/api/messages/${threadId}`);
        return response;
    } catch (error) {
        return "Error from sendMsgsHttpGetReq :" + error.message;
    }

}

export const sendMsgsHttpPostReq = async (messageData) => {
    try {
        const { data: response } = await axios.post(`http://localhost:3000/api/messages`, messageData);
        return response;
    } catch (error) {
        return "Error from sendMsgsHttpPostReq :" + error.message;
    }

}


//let { data: response } = await axios.post("http://localhost:3000/api/messages/", messageData);