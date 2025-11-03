import React, { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import AddFood from './pages/AddFood/AddFood';
import ListFood from './pages/ListFood/ListFood';
import Order from './pages/Orders/Orders';
import Sidebar from './components/SideBar/Sidebar';
import Menubar from './components/MenuBar/Menubar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Orders from './pages/Orders/Orders';

const App = () => {

    const [sidebarVisible, setSidebarVisible] = useState(true);
    
      const toggleSidebar = () => {
        setSidebarVisible(!sidebarVisible);
      }
  return (
    <div className="d-flex" id="wrapper">

            <Sidebar sidebarVisible={sidebarVisible} />

            <div id="page-content-wrapper">

            <Menubar toggleSidebar={toggleSidebar} />
            <ToastContainer />
               
                <div className="container-fluid">
                    <Routes>
                        <Route path= '/add' element={<AddFood />}  />
                        <Route path= '/list' element={<ListFood />}  />
                        <Route path= '/orders' element={<Orders />}  />
                        <Route path= '/' element={<ListFood />}  />
                    </Routes>
                </div>
            </div>
        </div>
  )
}

export default App;