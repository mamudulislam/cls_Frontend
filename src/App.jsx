import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Register from './Register';
import Post from './Post';
import axios from 'axios';

const getTokens = async () => {
  const res = await axios.post("http://localhost:5000/api/token");
  return res.data;
};

const App = () => {
  const [token, setToken] = useState(localStorage.getItem('accessToken') || '');
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      localStorage.setItem('accessToken', token);
    } else {
      localStorage.removeItem('accessToken');
    }
  }, [token]);

  const handleGetToken = async () => {
    try {
      const response = await getTokens();
      setToken(response.accessToken);
      alert('Token acquired successfully! You can now create posts.');
    } catch (error) {
      alert('Error getting token: ' + error.message);
    }
  };

  const handleLogout = () => {
    setToken('');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <nav className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">Post Management System</h1>
          <div className="flex space-x-4">
            {token ? (
              <button
                onClick={handleLogout}
                className="bg-white text-blue-600 px-4 py-2 rounded-md font-medium hover:bg-blue-50 transition"
              >
                Logout
              </button>
            ) : (
              <button
                onClick={handleGetToken}
                className="bg-white text-blue-600 px-4 py-2 rounded-md font-medium hover:bg-blue-50 transition"
              >
                Get Access Token
              </button>
            )}
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Register token={token} />} />
        <Route path="/post" element={<Post token={token} />} />
      </Routes>
    </div>
  );
};

export default App;
