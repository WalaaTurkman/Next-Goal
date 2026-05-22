import React from "react";
import './Navbar.css';
import Login from './Login.js';
import Logo from './Logo.js';
import { Link } from 'react-router-dom';
import Header from "./Header.js";
function Navbar(){

return(
    <>
    
    <nav className="navbarheder" >
    <Header/>
    <Logo/>
<ul>
    <li><Link to="/">الصفحة الرئيسية</Link></li>
    <li><Link to="/Foodp">التغذية</Link></li>
    <li><Link to="/clubs">أماكن الأندية</Link></li>

</ul>
<Login/>

</nav>
</>
);



};
export default Navbar;