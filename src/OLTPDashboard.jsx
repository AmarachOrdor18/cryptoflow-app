import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';

export default function OLTPDashboard() {
  const [rows, setRows] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const { data, error } = await supabase
          .from('raw_ticks')
          .select('*')
          .order('ingested_at', { ascending: false })
          .limit(50);
        if (!error && mounted) setRows(data || []);
      } catch (err) {
        console.error(err);
      }
    };
    load();
    const interval = setInterval(load, 30000);
    return () => { mounted = false; clearInterval(interval); };
  }, []);

  const btc = rows.find(r => r.coin_symbol === 'BTC');
  const eth = rows.find(r => r.coin_symbol === 'ETH');
  const bnb = rows.find(r => r.coin_symbol === 'BNB');

  return (
    <div>
      <h2>OLTP — Live Raw Feed</h2>
      <div style={{display: 'flex', gap: 12, marginBottom: 12}}>
        {[btc, eth, bnb].map(c => c && (
          <div key={c.coin_symbol} style={{padding: 8, border: '1px solid #eee', borderRadius: 6}}>
            <div style={{fontWeight: 700}}>{c.coin_symbol} {c.data_freshness === 'stale' ? <span style={{color: 'red'}}>● stale</span> : null}</div>
            <div style={{fontSize: 18}}>${Number(c.price_usd).toLocaleString()}</div>
          </div>
        ))}
      </div>

      <div>Total rows: {rows.length} — click any row to inspect</div>

      <div style={{marginTop: 12}}>
        <table style={{width: '100%', borderCollapse: 'collapse'}}>
          <thead>
            <tr style={{textAlign: 'left'}}>
              <th>Coin</th>
              <th>Price USD</th>
              <th>Ingested At</th>
            </tr>
          </thead>
          <tbody>
            {rows.slice(0,20).map((r,i) => (
              <tr key={r.id || i} onClick={() => setSelected(r)} style={{background: i%2===0 ? '#F0F9FF' : 'white', cursor:'pointer'}}>
                <td style={{padding: 8}}>{r.coin_symbol}</td>
                <td>${Number(r.price_usd).toLocaleString()}</td>
                <td>{r.ingested_at ? new Date(r.ingested_at).toLocaleTimeString() : ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <div style={{marginTop: 12}}>
          <h3>Row explorer</h3>
          <pre style={{background: '#f6f8fa', padding: 12, borderRadius: 6}}>{JSON.stringify(selected, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
