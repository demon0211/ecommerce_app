import React, {useState} from 'react';
import axios from 'axios';
import { API_BASE } from '../App';
import { useNavigate } from 'react-router-dom';
export default function Login({setToken}){
  const [email,setEmail] = useState(''), [password,setPassword]=useState('');
  const nav = useNavigate();
  const login = async ()=>{
    try{
      const res = await axios.post(API_BASE + '/api/auth/login', {email,password});
      localStorage.setItem('token', res.data.token);
      setToken(res.data.token);
      nav('/');
    }catch(e){ alert('Login failed'); }
  };
  return (<div style={{padding:12}}>
    <h2>Login</h2>
    <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)}/><br/>
    <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)}/><br/>
    <button onClick={login}>Login</button>
    <p>Don't have account? Register via backend /api/auth/register</p>
  </div>);
}
