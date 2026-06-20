import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Home from './Home';
import CreateAccount from './CreateAccount';
import { clientAPI } from '../services/api';
import './Dashboard.css';

const Dashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('home');
  const [searchResults, setSearchResults] = useState(null);
  const [dailyStats, setDailyStats] = useState({ accounts_created: 0 });

  const handleSearch = async (query) => {
    try {
      const response = await clientAPI.searchByCIN(query);
      setSearchResults([response.data]);
    } catch (err) {
      setSearchResults([]);
    }
  };

  const fetchDailyStats = async () => {
    try {
      const response = await clientAPI.getDailyStats();
      setDailyStats(response.data);
    } catch (err) {
      console.error('Erreur lors du chargement des statistiques:', err);
    }
  };

  useEffect(() => {
    fetchDailyStats();
  }, []);

  return (
    <div className="dashboard">
      <Navbar 
        onLogout={onLogout} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        onSearch={handleSearch}
        searchResults={searchResults}
      />
      
      <main className="dashboard-content">
        {activeTab === 'home' && <Home dailyStats={dailyStats} />}
        {activeTab === 'create' && <CreateAccount onAccountCreated={fetchDailyStats} />}
      </main>
    </div>
  );
};

export default Dashboard;