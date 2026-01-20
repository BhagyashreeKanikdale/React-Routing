import React from 'react'
import { useParams } from 'react-router';

const Userdetails = () => {

    const paramsData=useParams();
    console.log(paramsData.id)
  return (
    <div>
        <h1>UserDetails</h1>
        <h1>User Id is: {paramsData.id}</h1>
    </div>
  )
}

export default Userdetails
