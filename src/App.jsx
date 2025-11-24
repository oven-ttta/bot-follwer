import React from 'react';
import Dashboard from './components/Dashboard';
import './styles/main.css';

function App() {
  return (
    <div className="app-container">
      <header>
        <h1>Social Analytics</h1>
        <div className="subtitle">Track your growth across all platforms</div>
      </header>

      <main>
        <Dashboard />
      </main>
    </div>
  );
}

export default App;
