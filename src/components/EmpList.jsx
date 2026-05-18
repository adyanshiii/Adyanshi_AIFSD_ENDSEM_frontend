import React, { useState } from 'react';
import axios from 'axios';

export default function EmpList({ employees, token, onRefresh, apiUrl }) {
  const [searchDept, setSearchDept] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.get(`${apiUrl}/employees/search?department=${searchDept}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      onRefresh(res.data);
    } catch (err) {
      alert(err.response?.data?.error || 'Search operation failed');
    }
  };

  const handleUpdateScore = async (id, currentScore) => {
    const newScore = prompt('Enter new performance score:', currentScore);
    if (newScore === null || newScore === '') return;
    try {
      await axios.put(`${apiUrl}/employees/${id}`, { performanceScore: Number(newScore) }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const res = await axios.get(`${apiUrl}/employees`, { headers: { Authorization: `Bearer ${token}` } });
      onRefresh(res.data);
    } catch (err) {
      alert(err.response?.data?.error || 'Update failed');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to remove this employee profile?')) return;
    try {
      await axios.delete(`${apiUrl}/employees/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const res = await axios.get(`${apiUrl}/employees`, { headers: { Authorization: `Bearer ${token}` } });
      onRefresh(res.data);
    } catch (err) {
      alert(err.response?.data?.error || 'Delete failed');
    }
  };

  return (
    <div className="card">
      <div className="flex-between" style={{ flexWrap: 'wrap', gap: '10px' }}>
        <h2>Employee Directory</h2>
        <form onSubmit={handleSearch} style={{ flexDirection: 'row', gap: '8px' }}>
          <input placeholder="Filter by department..." value={searchDept} onChange={e => setSearchDept(e.target.value)} />
          <button type="submit">Search</button>
        </form>
      </div>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Skills</th>
            <th>Score</th>
            <th>Exp</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id}>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.skills.join(', ')}</td>
              <td>{emp.performanceScore}/100</td>
              <td>{emp.experience} Yrs</td>
              <td>
                <button style={{ marginRight: '8px', padding: '6px 10px', fontSize: '12px' }} onClick={() => handleUpdateScore(emp._id, emp.performanceScore)}>Update Metric</button>
                <button className="btn-danger" style={{ padding: '6px 10px', fontSize: '12px' }} onClick={() => handleDelete(emp._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}