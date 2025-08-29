import React from 'react';
import ReactDOM from 'react-dom/client';
import Header from './Pages/Header/Header';
import Sidebar from './Pages/Sidebar/Sidebar';
import Welcome from './Pages/Welcome/Welcome';
import './global.css';
import {createBrowserRouter, createRoutesFromElements, Outlet, Route, RouterProvider} from "react-router-dom"
import StateHook from "./Pages/StateHookPage/StateHook"
import About from "./Pages/About/About"
import Community from "./Pages/Community/Community"
import Resources from "./Pages/Resources/Resources"
import Users from './Pages/Users/Users';
import User from './User/User';
import Error from './Error/Error';

import Testing from './Pages/Testing/Testing';


const Root = () => {
    return (
<div className='container'>
            <Header />
            <Sidebar />
            <Outlet />
    </div>
    );
}

const router = createBrowserRouter(
    createRoutesFromElements(
        <Route path='/' element={<Root />}>
            <Route index element={<Welcome />} />
            <Route path='/statehooks' element ={<StateHook />} />
            <Route path='/community' element ={<Community />} />
            <Route path='/resources' element ={<Resources />} />
            <Route path='/about' element ={<About />} />
            <Route path='/users' element ={<Users />} />
            <Route path='/testing' element ={<Testing />} />
            <Route path='/users/:id' element ={<User />} />
            <Route path='*' element ={<Error />} />
        </Route>
    )
)


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
   <RouterProvider future={{
    v7_startTransition: true,
    }}
        router={router} />
);







