import { AuthContext } from "../context/AuthContext";
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import GetStarted from "../components/changelings/GetStarted";
import '../style/startPage.css'
import { DotLottieReact } from '@lottiefiles/dotlottie-react';


const Index = () => {
  const {user,logout} = useContext(AuthContext);
  const navigate = useNavigate();
  const [details, setDetails] = useState(false)
  
  const handleLogout = () => {
    localStorage.removeItem('token');
    logout();
    navigate('/');
  }

  
  

return (
  <div className="dashboard">
    {/* Navbar */}
    <nav className="navbar">
      <h2 className="logo">Lunith</h2>
      <div className="nav-links">
        {user ? (
          <>
            <Link to="/dashboard" ><button className="nav-link">Dashboard</button></Link>
            <button onClick={handleLogout} className="nav-link">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" ><button className="nav-link">Login</button></Link>
            <Link to="/register" ><button className="nav-link">Register</button></Link>
          </>
        )}
      </div>
    </nav>

    {/* Page Content */}
    <div className="content">
      <DotLottieReact 
      className="lottie-bg" 
      src="moving_circles.lottie" loop autoplay speed={0.4}/>
        {details ? <GetStarted onBack={()=>setDetails(false)}/> :
        <>
         <div className="header">
            <h1>
              Welcome to <span className="highlight">LUNITH</span>
            </h1>
            <p>"Welcome to Lunith, Keep it in order, Manage it well, Strategise for Benefit"</p>
          </div> 
          <div className="actions">
            <button onClick={()=>setDetails(true)} className="bracket-btn">How Can I Help</button>
          </div>
        </>
      }
    </div>
  </div>
);
};

export default Index;