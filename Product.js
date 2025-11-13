import React, {useState, useEffect} from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_BASE } from '../App';
export default function Product(){
  const {id} = useParams();
  const [p, setP] = useState(null);
  const nav = useNavigate();
  useEffect(()=>{ axios.get(API_BASE + '/api/products/' + id).then(r=>setP(r.data)).catch(()=>{}); },[id]);
  const addToCart = ()=>{
    const cart = JSON.parse(localStorage.getItem('cart')||'[]');
    cart.push({productId:id, title:p.title, price:p.price, qty:1});
    localStorage.setItem('cart', JSON.stringify(cart));
    nav('/cart');
  };
  if(!p) return <div style={{padding:12}}>Loading...</div>;
  return (<div style={{padding:12}}>
    <h2>{p.title}</h2>
    <p>{p.description}</p>
    <p>₹{p.price}</p>
    <button onClick={addToCart}>Add to cart</button>
  </div>);
}
