import React, {useEffect,useState} from 'react';
import { Link } from 'react-router-dom';
import { API_BASE } from '../App';
import axios from 'axios';
export default function Home(){
  const [products, setProducts] = useState([]);
  useEffect(()=>{ axios.get(API_BASE + '/api/products').then(r=>setProducts(r.data)).catch(()=>{}); },[]);
  return (<div style={{padding:12}}>
    <h2>Products</h2>
    <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px,1fr))', gap:12}}>
      {products.map(p=>(
        <div key={p._id} style={{border:'1px solid #ccc', padding:8}}>
          <h4>{p.title}</h4>
          <p>₹{p.price}</p>
          <Link to={'/product/'+p._id}>View</Link>
        </div>
      ))}
    </div>
  </div>);
}
