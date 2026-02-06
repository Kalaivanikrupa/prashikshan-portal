import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import navigate hook

const Signup = () => {
  const [role, setRole] = useState('student');
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', degree: '', major: ''
  });
  
  const navigate = useNavigate(); // Initialize navigate

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Inga dhaan database logic varum, ippothiku alert kuduthu navigate panrom
    console.log("Form Data:", formData, "Role:", role);
    alert("Account Created Successfully! Redirecting to Login...");
    navigate('/login'); // Redirect to login page
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-2">Prashikshan</h2>
        <p className="text-gray-500 text-center mb-8">Create your account to get started</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="name" className="w-full p-3 border rounded-lg focus:outline-blue-500" placeholder="Full Name" onChange={handleChange} required />
          <input name="email" type="email" className="w-full p-3 border rounded-lg focus:outline-blue-500" placeholder="Email Address" onChange={handleChange} required />
          <input name="password" type="password" className="w-full p-3 border rounded-lg focus:outline-blue-500" placeholder="Password" onChange={handleChange} required />
          
          <div className="flex gap-4">
            <input name="degree" className="w-1/2 p-3 border rounded-lg focus:outline-blue-500" placeholder="Degree" onChange={handleChange} required />
            <input name="major" className="w-1/2 p-3 border rounded-lg focus:outline-blue-500" placeholder="Major" onChange={handleChange} required />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-600">I am a:</label>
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

          <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-lg font-bold hover:bg-blue-700 transition duration-300 shadow-md mt-4">
            Create Account
          </button>
        </form>

        {/* Login redirect link */}
        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <button 
            onClick={() => navigate('/login')} 
            className="text-blue-600 font-bold hover:underline"
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
};

export default Signup;