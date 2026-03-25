import React from 'react'
import { NavLink } from 'react-router-dom'
import './Header.css'
const Header = () => {
  return (
    <>

<div className='custom'>
<nav className="navbar navbar-expand-lg">
  <div class="container-fluid">
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0 gap-5 ">
        <li className="nav-item">

   <NavLink to={"/"} style={{color:"rgb(4, 74, 167)",fontSize:"18px"}}>Home</NavLink>
        </li>
        <li class="nav-item">
          <NavLink to={"/about"} style={{color:'rgb(4, 74, 167)',fontSize:"18px"}}>About</NavLink>
        </li>
        <li class="nav-item">
          <NavLink to={"/contact"} style={{color:'rgb(4, 74, 167)',fontSize:"18px"}}>Contact</NavLink>
        </li>
    </ul>
      
    </div>
  </div>
</nav>
</div>



    {/* <NavLink to={"/"}>Home</NavLink>
    <NavLink to={"/about"}>About</NavLink> */}
    </>
  )
}

export default Header