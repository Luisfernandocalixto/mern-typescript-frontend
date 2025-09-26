import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import VideoList from './components/Videos/VideoList.tsx'
import VideoForm from './components/Videos/VideoForm.tsx';
import { ToastContainer } from 'react-toastify';

import 'bootswatch/dist/pulse/bootstrap.css'
import Navbar from './components/Navbar/Navbar.tsx';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>

    <BrowserRouter>
      <Navbar />
      <div className='container p-4'>

        <Routes>
          <Route exact path='/' Component={VideoList} />
          <Route path='/new-video' Component={VideoForm} />
          <Route path='/update/:id' Component={VideoForm} />

        </Routes>
        <ToastContainer />
      </div>
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
