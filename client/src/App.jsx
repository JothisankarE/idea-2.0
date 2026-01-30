import React, { useEffect, useState } from 'react';
import Dashboard from './components/Dashboard';
import Header from './components/Header';
import axios from 'axios';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Use local backend URL
  const API_URL = 'http://localhost:5000/api';

  const fetchData = async () => {
    try {
      // Trigger simulation to get varied data every time we poll
      await axios.get(`${API_URL}/simulate`);

      const res = await axios.get(`${API_URL}/data`);
      setData(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching data", err);
      // If backend is unreachable, continue loading or show error?
      // For user experience, let's just retry implicitly
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 3000); // 3s polling
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <Header />
      <main style={{ flex: 1, overflow: 'hidden' }}>
        <Dashboard data={data} loading={loading} />
      </main>
    </div>
  );
}

export default App;
