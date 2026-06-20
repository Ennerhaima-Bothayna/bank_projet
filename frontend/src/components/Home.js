import React from 'react';
import './Home.css';

const Home = ({ dailyStats }) => {
  return (
    <div className="home-container">
      <div className="hero-section">
        <div className="hero-overlay">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-8 text-center">
                <div className="stats-card">
                  <h1 className="stats-title">Performance du Jour</h1>
                  <div className="stats-number">
                    {dailyStats.accounts_created}
                  </div>
                  <p className="stats-label">Comptes Créés Aujourd'hui</p>
                  <div className="stats-date">
                    {new Date().toLocaleDateString('fr-FR', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;