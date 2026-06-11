import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { supabase } from './supabaseClient';

export default function OLAPDashboard() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const { data, error } = await supabase
          .from('price_aggregates')
          .select('*')
          .order('window_start', { ascending: false })
          .limit(50);
        if (!error && mounted) setRows(data || []);
      } catch (err) {
        console.error(err);
      }
    };
    load();
    const interval = setInterval(load, 60000);
    return () => { mounted = false; clearInterval(interval); };
  }, []);

  const chartData = rows
    .filter(r => r.coin_symbol === 'BTC')
    .slice()
    .reverse()
    .map(r => ({
      time: new Date(r.window_start).toLocaleTimeString(),
      avg: Number(r.avg_price_usd),
      min: Number(r.min_price_usd),
      max: Number(r.max_price_usd),
    }));

  return (
    <div>
      <h2>OLAP — Aggregated Analytics</h2>
      <div>Rows in OLAP: {rows.length} — each row = one 5-minute window</div>

      <div style={{width: '100%', height: 300, marginTop: 12}}>
        <ResponsiveContainer>
          <LineChart data={chartData}>
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="avg" stroke="#8884d8" dot={false} />
            <Line type="monotone" dataKey="min" stroke="#82ca9d" dot={false} />
            <Line type="monotone" dataKey="max" stroke="#ff7300" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={{marginTop: 12}}>
        <table style={{width: '100%', borderCollapse: 'collapse'}}>
          <thead>
            <tr style={{textAlign: 'left'}}>
              <th>Coin</th>
              <th>Avg Price</th>
              <th>Ticks</th>
              <th>Volatility</th>
            </tr>
          </thead>
          <tbody>
            {rows.slice(0,10).map((r,i) => (
              <tr key={r.id || i} style={{background: i%2===0 ? '#f9f9f9' : 'white'}}>
                <td style={{padding:8}}>{r.coin_symbol}</td>
                <td>${Number(r.avg_price_usd).toLocaleString()}</td>
                <td>{r.tick_count}</td>
                <td>±{Number(r.price_std_dev).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
