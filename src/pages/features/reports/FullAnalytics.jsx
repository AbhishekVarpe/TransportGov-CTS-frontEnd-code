import React, { useState } from 'react';
import { getFullAnalytics } from '../../../axios/report_analytics_api';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell, Legend, ResponsiveContainer
} from 'recharts';
import './FullAnalytics.css';
 
const COLORS = ['#6366f1', '#10b981', '#f59e0b'];
 
const FullAnalytics = () => {
  const [programId, setProgramId] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
 
  const fetchData = async () => {
    if (!programId) return;
    setLoading(true);
    try {
      const res = await getFullAnalytics(programId);
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
 
  const coreData = data ? [
    { name: 'Routes', value: data.activeRoutes },
    { name: 'Tickets', value: data.totalTickets },
    { name: 'Alerts', value: data.complianceAlerts }
  ] : [];
 
  const efficiencyData = data ? [
    { name: 'Ticket/Route', value: data.ticketPerRoute },
    { name: 'Resource %', value: data.resourceEfficiency },
    { name: 'Budget %', value: data.budgetEfficiency }
  ] : [];
 
  return (
    <div className="analytics-page">
      <header className="analytics-header">
        <div className="title-area">
          <h2>📊 Program Analytics</h2>
          <p>Real-time performance monitoring and budget tracking</p>
        </div>
 
        <div className="search-box">
          <input
            type="number"
            placeholder="Enter Program ID..."
            value={programId}
            onChange={(e) => setProgramId(e.target.value)}
          />
          <button onClick={fetchData} className={loading ? 'loading' : ''}>
            {loading ? 'Fetching...' : 'Update Dashboard'}
          </button>
        </div>
      </header>
 
      {data && (
        <main className="analytics-content">
          {/* TOP METRIC CARDS */}
          <div className="metric-cards">
            <div className="m-card blue">
              <div className="icon">📍</div>
              <div className="info">
                <span>Active Routes</span>
                <h3>{data.activeRoutes}</h3>
              </div>
            </div>
 
            <div className="m-card green">
              <div className="icon">🎫</div>
              <div className="info">
                <span>Total Tickets</span>
                <h3>{data.totalTickets}</h3>
              </div>
            </div>
 
            <div className="m-card orange">
              <div className="icon">⚠️</div>
              <div className="info">
                <span>Compliance Alerts</span>
                <h3>{data.complianceAlerts}</h3>
              </div>
            </div>
          </div>
 
          <div className="dashboard-grid">
            {/* BUDGET TABLE AREA */}
            <div className="data-section table-card">
              <h3>📋 Program Utilization</h3>
              <table className="util-table">
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th>Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Program Title</td><td><strong>{data.programUtilization.title}</strong></td></tr>
                  <tr><td>Allocated Budget</td><td className="currency">${data.programUtilization.allocatedBudget.toLocaleString()}</td></tr>
                  <tr><td>Utilized Budget</td><td className="currency used">${data.programUtilization.utilizedBudget.toLocaleString()}</td></tr>
                  <tr><td>Remaining Balance</td><td className="currency remaining">${data.programUtilization.remainingBudget.toLocaleString()}</td></tr>
                  <tr className="highlight-row">
                    <td>Utilization Rate</td>
                    <td>
                      <div className="progress-bar-container">
                        <div className="progress-bar" style={{ width: `${data.programUtilization.budgetUtilizationPercentage}%` }}></div>
                        <span>{data.programUtilization.budgetUtilizationPercentage}%</span>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
 
            {/* BAR CHART BOX */}
            <div className="data-section chart-card">
              <h3>📊 Efficiency Metrics</h3>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={efficiencyData}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip cursor={{ fill: '#f1f5f9' }} contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 10px 15px rgba(0,0,0,0.1)' }} />
                    <Bar dataKey="value" fill="#6366f1" radius={[10, 10, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
 
            {/* PIE CHART BOX */}
            <div className="data-section chart-card full-width-tablet">
              <h3>🥧 Data Distribution</h3>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={coreData} dataKey="value" innerRadius={60} outerRadius={100} paddingAngle={5}>
                      {coreData.map((entry, index) => (
                        <Cell key={index} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Legend verticalAlign="bottom" height={36} />
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );
};
 
export default FullAnalytics;
 