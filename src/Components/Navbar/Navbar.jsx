import React from 'react'
import './Navbar.css'
import logo6 from '../../assets/logo6.png'
import { useState, useEffect } from 'react'
// import { Link, useLocation  } from 'react-router-dom'

const Navbar = () => {

  const [menuOpen, setMenuOpen]=useState(false);
//   const location =useLocation();
//   const path=location.pathname;

//   const navBarClasses={
//     "/":"home",
//     "/program":"navbarclass",
//     "/about":"navbarclass",
//     "/campus":"navbarclass",
//     "/testimonails":"navbarclass",
//     "/contact": "navbarclass"
//   }
//   const navbarClass = navBarClasses[path] || "home"

  const [scroll , setScroll]=useState(false);
  useEffect(()=>{
    const hendleScroll=()=>{
      setScroll(window.scrollY > 50);
    }
    window.addEventListener("scroll", hendleScroll);
    return ()=>{
      window.removeEventListener("scroll",hendleScroll);
    }
  },[]);

  return (
    <nav className= {`container ${scroll ? "navbarclass":""}`}>
      <img src={logo6} alt='Logo' className='logo'></img>
      {/* <ul>
        <Link to='/'><li>Home</li> </Link>
        <Link to='/program'><li>Program</li></Link>
        <Link to='/about'><li>About Us</li></Link>
        <Link to='/campus'><li>Campus</li></Link>
        <Link to='/testimonails'><li>Testimonails</li></Link>
        <Link to='/contact'><li><button className='btn'>Contact Us</button></li></Link>
      </ul> */}

       <div 
            className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? "✖" : "☰"}
      </div>
      <ul className={menuOpen ? "active" : ""}>
          <li><a href="#home">Home</a></li>
          <li><a href="#program">Program</a></li>
          <li><a href="#about">About Us</a></li>
          <li><a href="#campus">Campus</a></li>
          <li><a href="#testimonails">Testimonials</a></li>
          <li><a href="#contact"><button className='btn'>Contact Us</button></a></li>
    </ul>
    </nav>
  )
}

export default Navbar;
