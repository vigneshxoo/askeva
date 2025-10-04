import React from 'react'
import { Login } from './Login'
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from 'react';
import { Home } from './Home';
import { Signup } from './Signup';

export const App = () => {
  console.log(localStorage.getItem('token'))
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));

  const handleAuthSuccess = () => setIsAuthenticated(true);

  console.log(isAuthenticated)

   const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
  };

  return (

    
    
 
      <Router>
      <Routes>
        <Route path="/login" element={
          isAuthenticated ? <Navigate to="/home" /> :
            <Login onAuthSuccess={handleAuthSuccess} />
        } />

         <Route path="/home" element={
          isAuthenticated ? <Home onLogout={handleLogout} /> :
            <Navigate to="/login" />
        } />
          <Route path="*" element={
          isAuthenticated ? <Navigate to="/home" /> :
            <Navigate to="/login" />
        } />
        <Route path="/signup" element={
          isAuthenticated ? <Navigate to="/home" /> :
            <Signup onAuthSuccess={handleAuthSuccess} />
        } />
       
      
       
       
      </Routes>
    </Router> 
    
  )
}
