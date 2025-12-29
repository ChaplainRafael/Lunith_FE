import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import socket from './socket/socket';
import Login from './auth/Login';
import Register from './auth/Register';
import Index from './pages/Index';
import ProjectsPage from './projects/ProjectsPage';
import ProjectView from './components/project/ProjectView';
import NotFound from './pages/NotFound';
import { AuthProvider } from './context/AuthContext';
import { OnlineUserProvider } from './context/OnlineUsersContext';
import Step from './components/step/StepView';
import Home from './pages/Home';
import Clients from './pages/Clients';
import Finances from './pages/Finances';
import Dashboard from './pages/Dashboard';

function App() {
  useEffect(()=>{
    socket.on('connect',()=>{
      console.log("✅ Connected to socket:", socket.id)
    });

    socket.on('disconnect',()=>{
      console.log('❌ Disconnected from socket',socket.id);
    });
    return ()=>{
      socket.off("connect");
      socket.off("disconnect");
    }
  },[])
  return (
    <AuthProvider>
      <OnlineUserProvider>
        <Router>
          <Routes>
            <Route path='/' element={<Index />} />
            <Route path='/login' element={<Login />} />
            <Route path='/register' element={<Register />} />
            <Route path='/dashboard' element={<Dashboard />} />
            <Route path='/home' element={<Home />} />
            <Route path='/projects' element={<ProjectsPage />} />
            <Route path='/projects/:id' element={<ProjectView />} />
            <Route path='/step/:id' element={<Step />} />
            <Route path='/clients' element={<Clients />} />
            <Route path='/finances' element={<Finances />} />
            <Route path='/404' element={<NotFound />} />
            <Route path='*' element={<NotFound />} />
          </Routes>
        </Router>
      </OnlineUserProvider>
    </AuthProvider>
  );
}

export default App;
