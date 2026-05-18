import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AdminAuth from './components/AdminAuth';
import EmpForm from './components/EmpForm';
import EmpList from './components/EmpList';
import AiDisplay from './components/AiDisplay';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      loadEmployees();
    } else {
      localStorage.removeItem('token');
    }
  }, [token]);

  const loadEmployees = async () => {
    try {
      const res = await axios.get(`${API_URL}/employees`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEmployees(res.data);
    } catch (err) {
      if (err.response?.status === 401) setToken('');
    }
  };

  if (!token) {
    return <AdminAuth onAuthSuccess={setToken} apiUrl={API_URL} />;
  }

  return (
    <div className="container">
      <div className="flex-between card" style={{ padding: '15px 24px' }}>
        <h1 style={{ margin: 0, fontSize: '24px' }}>HR Decision Matrix</h1>
        <button className="btn-danger" onClick={() => setToken('')}>Log Out</button>
      </div>
      <div className="grid-2">
        <EmpForm token={token} onEmpAdded={loadEmployees} apiUrl={API_URL} />
        <AiDisplay token={token} apiUrl={API_URL} />
      </div>
      <EmpList employees={employees} token={token} onRefresh={setEmployees} apiUrl={API_URL} />
    </div>
  );
}