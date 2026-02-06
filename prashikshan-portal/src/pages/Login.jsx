import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student'); // Default role
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Ippo nammaku backend illathala, static-a check panrom
    if (email && password) {
      alert(`Logged in as ${role.toUpperCase()}`);

      // Role-ah base panni redirect logic
      if (role === 'student') {
        navigate('/student-dashboard');
      } else if (role === 'faculty') {
        navigate('/faculty-dashboard');
      } else if (role === 'industry') {
        navigate('/industry-dashboard');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border-t-4 border-blue-600">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-2">Login</h2>
        <p className="text-gray-500 text-center mb-8">Access your specific portal</p>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <input 
            type="email" 
            className="w-full p-3 border rounded-lg focus:outline-blue-500" 
            placeholder="Email" 
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
          <input 
            type="password" 
            className="w-full p-3 border rounded-lg focus:outline-blue-500" 
            placeholder="Password" 
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
          
          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-600">Select Role:</label>
            <select 
              value={role} 
              onChange={(e) => setRole(e.target.value)}
              className="w-full p-3 border rounded-lg bg-gray-50 focus:outline-blue-500"
            >
              <option value="student">Student</option>
              <option value="faculty">Faculty / Mentor</option>
              <option value="industry">Industry Partner</option>
            </select>
          </div>

          <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-lg font-bold hover:bg-blue-700 transition">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;