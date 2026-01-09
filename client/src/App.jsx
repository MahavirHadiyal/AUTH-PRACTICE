import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './componets/Login'
import {Route,Routes} from 'react-router-dom'
import Register from './componets/Register'


function App() {
  const [count, setCount] = useState(0)


  return (
    <>
       <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/register' element={<Register />} />
       </Routes>
    </>
  )
}

export default App
