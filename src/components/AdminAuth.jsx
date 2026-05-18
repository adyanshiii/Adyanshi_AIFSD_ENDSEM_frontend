import React, { useState } from 'react';
import axios from 'axios';

export default function AdminAuth({ onAuthSuccess, apiUrl }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? '/auth/login' : '/auth/signup';
    try {
      const res = await axios.post(`${apiUrl}${endpoint}`, { email, password });
      if (isLogin) {
        onAuthSuccess(res.data.token);
      } else {
        alert('Registration successful. Please log in.');
        setIsLogin(true);
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Authentication failed');
    }
  };

  return (
    <div className="card" style={{ maxWidth: '400px', margin: '100px auto' }}>
      <h2>{isLogin ? 'HR Admin Login' : 'Register HR Admin'}</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Admin Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
        <button type="submit">{isLogin ? 'Login' : 'Sign Up'}</button>
      </form>
      <p style={{ marginTop: '15px', textAlign: 'center', fontSize: '14px', color: '#94a3b8' }}>
        {isLogin ? "New admin?" : "Already registered?"}{' '}
        <span style={{ color: '#2563eb', cursor: 'pointer' }} onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? 'Create an account' : 'Log in here'}
        </span>
      </p>
    </div>
  );
}