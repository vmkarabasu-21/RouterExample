import React from 'react'
import "../style/gobal.css"
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <>
    <div className="nar-bar">
        <div className="left">
            <h2>LOGO</h2>
        </div>
        <div className="rigth">
             <Link to={"/Signup"}><h2>SIGNUP</h2></Link>
             <Link to={"/Login"}><h2>LOGIN</h2></Link>
        </div>
    </div>
    </>
  )
}

export default Nav;