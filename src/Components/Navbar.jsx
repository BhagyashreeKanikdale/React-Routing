import React from 'react'
import './Header.css'
import { Link } from 'react-router'


const Navbar = () => {
  return (
    <div className='header'>
        {/* Logo section */}
      <div className='logo'>
        <h1>Logo</h1>
      </div>

      {/* Nav link section */}
      <div className='nav'>
        <ul>
            <Link to='/' style={{textDecoration: "none"}}>
            <li>Home</li>
            </Link>

           <Link to='about' style={{textDecoration: "none"}}> 
           <li>About</li>
           </Link>

           <Link to='contact' style={{textDecoration: "none"}}>
            <li>Contact</li>
            </Link>

            <Link to='college' style={{textDecoration: "none"}}>
            <li>College</li>
            </Link>

            <Link to='Userlist' style={{textDecoration: "none"}}>
              <li>Userlist</li>
            </Link>
            
            <Link to='user/login' style={{textDecoration: "none"}}>
              <li>Login</li>
            </Link>

            <Link to='user/blog' style={{textDecoration: "none"}}>
              <li>Blog</li>
            </Link>

            
        </ul>
      </div>
    </div>
  )
}

export default Navbar
