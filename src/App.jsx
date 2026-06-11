import React from 'react';
import OLTPDashboard from './OLTPDashboard';
import OLAPDashboard from './OLAPDashboard';
import AnomaliesDashboard from './AnomaliesDashboard';
import PredictionsPanel from './PredictionsPanel';

export default function App() {
  return (
    <div style={{fontFamily: 'Arial, sans-serif', padding: 20}}>
      <h1>CryptoFlow</h1>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20}}>
        <div style={{background: '#fff', padding: 12, borderRadius: 8}}>
          <OLTPDashboard />
        </div>
        <div style={{background: '#fff', padding: 12, borderRadius: 8}}>
          <OLAPDashboard />
        </div>
      </div>
      <div style={{marginTop: 20, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20}}>
        <div style={{background: '#fff', padding: 12, borderRadius: 8}}>
          <AnomaliesDashboard />
        </div>
        <div style={{background: '#fff', padding: 12, borderRadius: 8}}>
          <PredictionsPanel />
        </div>
      </div>
    </div>
  );
}
