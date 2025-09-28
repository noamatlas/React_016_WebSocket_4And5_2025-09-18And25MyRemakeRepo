import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from "react-router-dom";
import Reucer from "./redux/reducer.js";
import { Provider } from "react-redux";
import { legacy_createStore as createStore } from "redux";
const appStore = createStore(Reucer)
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Provider store={appStore}>
      <App />
    </Provider>
  </BrowserRouter>,
)