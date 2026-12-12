import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './Style.css';
import './Script.css';
import './Surf.css';
import './css/Login.css';
import App from './App.jsx';
import store from './app/store.jsx';
import { Provider } from 'react-redux';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
       <App />
    </Provider>
  </StrictMode>
)
