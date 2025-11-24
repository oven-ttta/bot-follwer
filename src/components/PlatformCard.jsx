import React, { useState } from 'react';

const PlatformCard = ({ platform, iconClass, initialFollowers, initialEngagement }) => {
  const [isConnected, setIsConnected] = useState(false);
  
  // Mock data that "updates" when connected
  const followers = isConnected ? initialFollowers : '---';
  const engagement = isConnected ? initialEngagement : '---';

  const handleConnect = () => {
    // Simulate connection delay
    if (!isConnected) {
      setTimeout(() => setIsConnected(true), 800);
    } else {
      setIsConnected(false);
    }
  };

  return (
    <div className="platform-card">
      <div className="card-header">
        <div className={`platform-icon ${iconClass}`}>
          {platform === 'Facebook' && 'f'}
          {platform === 'Instagram' && 'Ig'}
          {platform === 'TikTok' && 'Tk'}
        </div>
        <div className="platform-name">{platform}</div>
      </div>

      <div className="stats-container">
        <div className="stat-item">
          <span className="stat-value">{followers}</span>
          <span className="stat-label">Followers</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">{engagement}</span>
          <span className="stat-label">Engagement</span>
        </div>
      </div>

      <button 
        className={`connect-btn ${isConnected ? 'connected' : ''}`}
        onClick={handleConnect}
      >
        {isConnected ? 'Connected' : 'Connect Account'}
      </button>
    </div>
  );
};

export default PlatformCard;
