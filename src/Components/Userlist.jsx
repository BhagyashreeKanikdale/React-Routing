import React from 'react'
import { Link } from 'react-router'

const Userlist = () => {
    const UserData = [
        {id:1 , name:"Bhagyashree"},
        {id:2 , name:"Mayuri"},
        {id:3 , name:"Sejal"},
        {id:4 , name:"Sakshi"},
        {id:5 , name:"Shrushti"},
        {id:6 , name:"Nikita"},
        {id:7 , name:"Ruchika"},
        {id:8 , name:"Apoorva"},
    ]
  return (
    <div >
        <h1>User List</h1>
        {
            UserData.map((item)=>{
                <div key={item.id}>
                    <h1><Link to={`/users/${item.id}`}>{item.name}</Link></h1>
                </div>
            })
        }
    </div>
  )
}

export default Userlist
