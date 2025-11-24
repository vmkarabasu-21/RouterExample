import React from 'react'
import Nav from './compentes/Nav'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Signup from "./pages/Signup"
import Login from "./pages/Login"
import Home from './pages/Home'
import Error from './pages/Error'

const App = () => {
  return (
    <>
    <Router>
      <Nav/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='*' element={<Error/>}/>
      </Routes>
    </Router>
    </>
    
  )
}

export default App