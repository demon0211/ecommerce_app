import React, {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE } from '../App';
import axios from 'axios';
export default function Cart(){
  const [cart,setCart] = useState(JSON.parse(localStorage.getItem('cart')||'[]'));
  const nav = useNavigate();
  const remove = (i)=>{ cart.splice(i,1); localStorage.setItem('cart', JSON.stringify(cart)); setCart([...cart]); };
  const checkout = async ()=>{
    const token = localStorage.getItem('token');
    if(!token) return nav('/login');
    const total = cart.reduce((s,i)=>s + i.price*i.qty,0);
    await axios.post(API_BASE + '/api/orders', {items:cart, total}, {headers:{Authorization:'Bearer '+token}});
    localStorage.removeItem('cart');
    setCart([]);
    alert('Order placed');
  };
  return (<div style={{padding:12}}>
    <h2>Cart</h2>
    {cart.length===0 && <p>No items</p>}
    <ul>
      {cart.map((c,idx)=>(<li key={idx}>{c.title} - ₹{c.price} <button onClick={()=>remove(idx)}>Remove</button></li>))}
    </ul>
    {cart.length>0 && <button onClick={checkout}>Checkout</button>}
  </div>);
}
