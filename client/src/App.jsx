import { useState } from 'react'
import { Route, BrowserRouter as Router, Routes } from "react-router-dom"
import './App.css'
import Home from './pages/Home'
import Signin from './pages/Signin'
import Signup from './pages/Signup'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>
        <Routes>
          <Route path = "/Signup" element = {<Signup />}/>
          <Route path = '/Signin' element = {<Signin />} />
          <Route path = '/' element ={<Home />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
