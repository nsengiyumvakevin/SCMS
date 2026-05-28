import React from 'react';
import Navbar from '../components/Navbar';
import SideBar from '../components/SideBar';
import {Outlet} from 'react-router-dom'

export default function DashoardLayout() {
  return (
    <div>
       <Navbar/>
       <div>
          <SideBar/>
          <Outlet/>
       </div>
    </div>
  )
}
