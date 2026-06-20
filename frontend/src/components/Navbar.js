import React, { useState } from 'react';
import './Navbar.css';

const Navbar = ({ onLogout, activeTab, setActiveTab, onSearch, searchResults }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim() && onSearch) {
      onSearch(searchQuery.trim());
    }
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
<nav className="navbar">
  <div className="nav-container">
    <div className="nav-brand">
      <div className="logo-container">
        <img src="https://play-lh.googleusercontent.com/Q8Jw-WaLslrWjwmEpBSo7a2sMvhfQm-biyO99xf_AaXSO-Bv907UZ85Zw-IMiXB5bFA_Nl7eu0sHAtSRvA8Ok3I=w600-h300-pc0xffffff-pd" alt="Logo Borj" className="logo-image" />
        <span className="logo-text">Borj</span>
      </div>
    </div>

        
        <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        
        <div className={`nav-content ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          
          <div className="menu-tabs">
            <button 
              className={`nav-tab ${activeTab === 'home' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('home');
                setIsMobileMenuOpen(false);
              }}
            >
              <svg className="tab-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z" />
              </svg>
              Accueil
            </button>
            <button 
              className={`nav-tab ${activeTab === 'create' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('create');
                setIsMobileMenuOpen(false);
              }}
            >
              <svg className="tab-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Créer Compte
            </button>
          </div>

          
          <div className="nav-actions">
            
            <form onSubmit={handleSearchSubmit} className="search-form">
              <div className="search-container">
                <input
                  type="text"
                  placeholder="Rechercher par CIN..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="search-input"
                />
                <button type="submit" className="search-btn">
                  <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>
            </form>

            
            <button className="logout-btn" onClick={onLogout}>
              <svg className="logout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span className="logout-text">Déconnexion</span>
            </button>
          </div>
        </div>
      </div>

      
      {searchResults && searchResults.length > 0 && (
        <div className="search-results-dropdown">
          <div className="search-results-container">
            {searchResults.map((client, index) => (
              <div key={index} className="search-result-item">
                <div className="client-info">
                  <strong>{client.first_name} {client.last_name}</strong>
                  <span>CIN: {client.cin}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;