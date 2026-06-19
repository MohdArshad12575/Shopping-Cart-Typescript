import './App.css'
import { Routes, Route } from "react-router-dom";
import { ShoppingCartSidebar } from './components/ShoppingCart'
import { CartProvider } from './context/CartContext'
import Home from './pages/Home'
import About from './pages/About'
import Store from './pages/Store'

function App() {

  return (
    <CartProvider>
      <Routes>
        <Route path = '/' element= {<Home />} />
        <Route path = '/store' element= {<Store />} />
        <Route path = '/about' element= {<About />} />
      </Routes>
      <ShoppingCartSidebar />
    </CartProvider>
  )
}

export default App
