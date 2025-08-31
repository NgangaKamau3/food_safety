import React, { useState, useEffect } from 'react';
import './App.css';
import { RestaurantPortal } from './components/RestaurantPortal';
import { NGOPortal } from './components/NGOPortal';
import { Dashboard } from './components/Dashboard';
import { MultilingualProvider } from './components/MultilingualProvider';

function App() {
  const [view, setView] = useState('dashboard');

  return (
    <MultilingualProvider>
      <div className="app-container">
        <header>
          <h1>Kenya Food Rescue Platform</h1>
          <nav>
            <button onClick={() => setView('restaurant')}>Restaurant Portal</button>
            <button onClick={() => setView('ngo')}>NGO Portal</button>
            <button onClick={() => setView('dashboard')}>Dashboard</button>
          </nav>
        </header>
        <main>
          {view === 'restaurant' && <RestaurantPortal />}
          {view === 'ngo' && <NGOPortal />}
          {view === 'dashboard' && <Dashboard />}
        </main>
      </div>
    </MultilingualProvider>
  );
}

export default App;
