import React from 'react'

const Login = () => {
  return (
    <div>
        <div className='pages'>
        <h1>Login Page</h1>
        </div>
      <div className='textbar'>
        <label htmlFor="">Username</label> <br />
        <input type="text" name="" id="" placeholder='Username' />
        <br />
        <div>
            <label htmlFor="">Password</label> <br />
            <input type="password" name="" id="" />
        </div>
            <br />
        <div>
            <button>Login</button>
        </div>
      </div>
    </div>
  )
}

export default Login
