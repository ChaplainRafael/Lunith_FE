import { useState,useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import "../style/Register-Login.css";
import API from '../api/api';

const Login= ()=>{
    const [email,setEmail]=useState('');
    const [password, setPassword]= useState('');
    const {login} = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const {data} = await API.post('/auth/login',{email,password});
            login(data);
            localStorage.setItem('token',data.token);
            navigate('/');
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || 'Login failed');
        }
    }
  return (
    <>
      <div className="page-wrapper">
      <DotLottieReact
        className="lottie-bg"
        src="Technology Network(white).lottie"
        loop
        autoplay
        speed={0.8}
      />
      <div className="auth-container">
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <label htmlFor="email">Email:</label>
          <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Email" required />
          
          <label htmlFor="password">Password:</label>
          <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Password" required />
          
          <button type="submit">Login</button>
        </form>
      </div>
    </div> 
    
</>
  );

}
export default Login;
