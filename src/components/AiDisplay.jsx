import React, { useState } from 'react';
import axios from 'axios';

export default function AiDisplay({ token, apiUrl }) {
  const [recommendation, setRecommendation] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchAiRecommendation = async () => {
    setLoading(true);
    setRecommendation('');
    try {
      const res = await axios.post(`${apiUrl}/ai/recommend`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRecommendation(res.data.aiRecommendation);
    } catch (err) {
      alert(err.response?.data?.error || 'AI analysis timed out');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="flex-between" style={{ marginBottom: '15px' }}>
        <h2>AI Insights & Promotion Analytics</h2>
        <button className="btn-ai" onClick={fetchAiRecommendation} disabled={loading}>
          {loading ? 'Processing Profiles...' : 'Generate AI Report'}
        </button>
      </div>
      {recommendation && <pre>{recommendation}</pre>}
    </div>
  );
}