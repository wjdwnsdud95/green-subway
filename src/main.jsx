import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux';
import './index.css'
import Router from './routes/Router.jsx';
import store from './store/store.js'
// import { StrictMode } from 'react';

createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <Provider Provider store={store}>
      <Router />
    </Provider>
  // </StrictMode>
)
