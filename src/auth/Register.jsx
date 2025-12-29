import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import "../style/Register-Login.css";

const Register = ()=>{
    const [formData, setFormData]= useState({ username: '', email: '', password: '' });
    const navigate = useNavigate();

    const handleChange = (e)=>{
        setFormData(prev => ({...prev,[e.target.name]:e.target.value}));
    };
    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            
            await API.post('auth/register',formData);
            alert('Registration successful! Please login.');
            navigate('/login');            
        } catch (error) {
            console.error(error);
            
            alert(error.response?.data?.message || 'Registration failed');
            }            
        }
        
    return (<>
      <div className="page-wrapper">
            <DotLottieReact
              className="lottie-bg"
              src="Technology Network(white).lottie"
              loop
              autoplay
              speed={0.2}
            />
        <div className="auth-container">
          <h2>Register</h2>
          <form onSubmit={handleRegister}>

            <label htmlFor="username">Username:</label>
            <input name="username" value={formData.username} onChange={handleChange} type="text" placeholder="Username" required />
            
            <label htmlFor="email">Email:</label>
            <input name="email" value={formData.email} onChange={handleChange} type="email" placeholder="Email" required />
            
            
            <label htmlFor="password">Password:</label>
            <input name="password" value={formData.password} onChange={handleChange} type="password" placeholder="Password" required />
            <button type="submit">Register</button>
          </form>
        </div>
      </div>
      </>
    );

};

export default Register;

