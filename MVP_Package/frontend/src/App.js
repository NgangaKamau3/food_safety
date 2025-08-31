import React, { useState, useEffect } from 'react';
import './App.css';
import { RestaurantPortal } from './components/RestaurantPortal';
import { NGOPortal } from './components/NGOPortal';
import { RefinedDashboard } from './components/RefinedDashboard';
import { Landing } from './components/Landing';
import { MultilingualProvider } from './components/MultilingualProvider';
import { Navbar } from './components/Navbar';

function App() {
  const [view, setView] = useState('landing');

  return (
    <MultilingualProvider>
      <div className="app-container">
        {view === 'landing' ? (
          <Landing onStart={() => setView('dashboard')} />
        ) : (
          <>
            <Navbar view={view} setView={setView} />
            <main>
              {view === 'restaurant' && <RestaurantPortal />}
              {view === 'ngo' && <NGOPortal />}
              {view === 'dashboard' && <RefinedDashboard />}
            </main>
          </>
        )}
      </div>
    </MultilingualProvider>
  );
}

export default App;
