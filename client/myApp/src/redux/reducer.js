const initialState = {
    users: [],
    messages: {
        chat_pal: null,
        chat_messages: []
    },
    myUser: null,
    socket: null
};

const reducer = (state = initialState, action) => {
    switch (action.type) {
        case 'SET_USER':
            console.log("action.payload:", action.payload);
            return state = { ...state, myUser: action.payload };
        case 'NULL_USER':
            return state = { ...state, myUser: null };
        case 'SET_MESSAGES':
            return state = {
                ...state, messages: {
                    chat_pal: action.payload.chat_pal,
                    chat_messages: [...action.payload.chat_messages]
                }
            };
        case 'SET_SOCKET':
            return state = { ...state, socket: action.payload };
        default:
            return state;
    }
};

export default reducer;