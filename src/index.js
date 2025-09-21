import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { Provider } from 'react-redux';
import { store } from './store/store';

//console.log(store.getState());

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Provider store={store}>
    <React.StrictMode>
      <App />
    </React.StrictMode>
  </Provider>
);

// store.subscribe(() => {
//   console.log(store.getState());
// });

// lazy loading
// hydrate
// hanlde errors in class and functional component -
// React.memo - whether it will work if function is passed by child component?
//controlled and un controlled components. - useRef
//state and props difference
// parallel api requests
//performance optimisation
// auth , token, login

//-----------------------------------
//use selector
// subscribe and dispatch co-ordination
// interceptors Axios

//-------------------not imp-------------
//call apply bind
//curl
//Axios
//------------with exapmles---------------
//let intervalId = setInterval(async () => {
//   try {
//     let response = await fetch('https://api.example.com/data');
//     let data = await response.json();
//     console.log(data);
//   } catch (error) {
//     console.error('Error:', error);
//   }
// }, 5000);  // Fetch data every 5 seconds
//clearInterval(intervalId);
