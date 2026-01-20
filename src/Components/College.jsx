import React from 'react'
import './Header.css'
import { NavLink, Outlet, Link} from 'react-router'


const College = () => {
  return (
    <div className='pages'>
      <h1>College Page</h1>
      <h3><Link to='/'>Go to Home Page</Link></h3>
      
      <div className='list'>
        <ul>
            <NavLink to='students' style={{textDecoration: "none"}}>
                <li>Students</li>
            </NavLink>

            <NavLink to='department' style={{textDecoration: "none"}}>
                <li>Department</li>
            </NavLink>

            <NavLink to='faculty' style={{textDecoration: "none"}}>
                 <li>Faculty</li>
            </NavLink>
           
        </ul>
      </div>
      <div>
        <Outlet/>
      </div>
    </div>
  )
}

export default College
