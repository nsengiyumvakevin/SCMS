import React from "react";
import { Link } from "react-router-dom";
import "../index.css"

function Navbar(){
    const navItems=[
        {path:"/supplier",label:"supplier"},
        {path:"/shipment",label:"shipment"},
        {path:"/delivery",label:"delivery"},
    ]
return(
    <nav
    className="p-4 bg-blue-500 text-white text-xl font-bold gap-3 text-right align-right space-x-4"
    >
        <div>
      {navItems.map((item)=>(
      <Link
      key={item.path}
      to={item.path}
      className="p-3 gap-4 space-x-3"
      >
      {item.label}
      </Link>
      ))}
      </div>
    </nav>
)
}

export default Navbar