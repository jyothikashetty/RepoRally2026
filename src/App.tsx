import React from 'react';
import { Homepage } from './components/home/Homepage';
import { Ambient3DBackground } from './components/three/Ambient3DBackground';
import { AppShell } from './components/workspace/AppShell';
import { CareBridgeProvider, useCareBridge } from './context/CareBridgeContext';

const CareBridgeRoot: React.FC = () => {
  const { viewMode, motionPaused } = useCareBridge();

  return (
    <div className="relative min-h-screen bg-[#FAF9F6] text-[#0F172A]">
      <Ambient3DBackground motionPaused={motionPaused} />
      {viewMode === 'home' ? <Homepage /> : <AppShell />}
    </div>
  );
};

export function App() {
  return (
    <CareBridgeProvider>
      <CareBridgeRoot />
    </CareBridgeProvider>
  );
}

export default App;
