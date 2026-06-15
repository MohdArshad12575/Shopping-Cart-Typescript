import './App.css'
import { Routes, Route } from "react-router-dom";
import {Home,About,Store} from './pages'

function App() {

  return (
    <>
      <Routes>
        <Route path = '/' element= {<Home />} />
        <Route path = '/store' element= {<Store />} />
        <Route path = '/about' element= {<About />} />
      </Routes>
    </>
  )
}

export default App
