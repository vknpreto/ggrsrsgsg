import React from 'react';
import { FunnelProvider } from './context/FunnelContext';
import FunnelController from './components/Funnel/FunnelController';
import ImagePreloader from './components/ImagePreloader';

function App() {
  return (
    <FunnelProvider>
      <ImagePreloader />
      <div className="min-h-screen font-sans text-gray-900">
        <FunnelController />
      </div>
    </FunnelProvider>
  );
}

export default App;
