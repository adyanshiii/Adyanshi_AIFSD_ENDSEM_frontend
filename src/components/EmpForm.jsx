import React, { useState } from 'react';
import axios from 'axios';

export default function EmpForm({ token, onEmpAdded, apiUrl }) {
  const [form, setForm] = useState({ name: '', email: '', department: '', skills: '', performanceScore: '', experience: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        skills: form.skills.split(',').map(s => s.trim()),
        performanceScore: Number(form.performanceScore),
        experience: Number(form.experience)
      };
      await axios.post(`${apiUrl}/employees`, payload, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setForm({ name: '', email: '', department: '', skills: '', performanceScore: '', experience: '' });
      onEmpAdded();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to add employee');
    }
  };

  return (
    <div className="card">
      <h2>Register Employee</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
        <input placeholder="Department" value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} required />
        <input placeholder="Skills (comma separated)" value={form.skills} onChange={e => setForm({ ...form, skills: e.target.value })} required />
        <input placeholder="Performance Score (0-100)" type="number" min="0" max="100" value={form.performanceScore} onChange={e => setForm({ ...form, performanceScore: e.target.value })} required />
        <input placeholder="Years of Experience" type="number" min="0" value={form.experience} onChange={e => setForm({ ...form, experience: e.target.value })} required />
        <button type="submit">Save Profile</button>
      </form>
    </div>
  );
}