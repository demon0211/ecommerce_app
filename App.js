import React, {useState, useEffect} from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import Home from './pages/Home';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Login from './pages/Login';
export const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5000';
function App(){
  const [token, setToken] = useState(localStorage.getItem('token')||'');
  const logout = ()=>{ localStorage.removeItem('token'); setToken(''); };
  return (
    <BrowserRouter>
      <nav style={{padding:12, borderBottom:'1px solid #ddd'}}>
        <Link to="/">Home</Link> | <Link to="/cart">Cart</Link> | {token? <button onClick={logout}>Logout</button> : <Link to="/login">Login</Link>}
      </nav>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/product/:id" element={<Product/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/login" element={<Login setToken={setToken}/>}/>
      </Routes>
    </BrowserRouter>
  );
}
export default App;
