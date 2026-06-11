import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';

export default function AnomaliesDashboard() {
  const [anomalies, setAnomalies] = useState([]);
  const [volumeAlerts, setVolumeAlerts] = useState([]);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const { data: a } = await supabase
          .from('price_anomalies').select('*')
          .order('detected_at', { ascending: false }).limit(10);
        const { data: v } = await supabase
          .from('volume_alerts').select('*')
          .order('detected_at', { ascending: false }).limit(10);
        if (mounted) {
          setAnomalies(a || []);
          setVolumeAlerts(v || []);
        }
      } catch (err) {
        console.error(err);
      }
    };
    load();
    const interval = setInterval(load, 30000);
    return () => { mounted = false; clearInterval(interval); };
  }, []);

  return (
    <div>
      <h2>Anomalies & Alerts</h2>

      <div style={{marginTop:8}}>
        <h3>Price Anomalies (&gt;15% move)</h3>
        {anomalies.length === 0 && <div>None detected yet</div>}
        <ul>
          {anomalies.map((a,i) => (
            <li key={i}>{a.coin_symbol}: {Number(a.pct_change).toFixed(2)}% at {a.detected_at ? new Date(a.detected_at).toLocaleTimeString() : ''}</li>
          ))}
        </ul>
      </div>

      <div style={{marginTop:8}}>
        <h3>Volume Spikes (&gt;20% move)</h3>
        {volumeAlerts.length === 0 && <div>None detected yet</div>}
        <ul>
          {volumeAlerts.map((v,i) => (
            <li key={i}>{v.coin_symbol}: {Number(v.pct_change).toFixed(2)}% at {v.detected_at ? new Date(v.detected_at).toLocaleTimeString() : ''}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
