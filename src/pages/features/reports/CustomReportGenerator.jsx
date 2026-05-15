import React, { useState } from 'react';
import { runCustomReport, getJobStatus } from '../../../axios/report_analytics_api';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './CustomReportGenerator.css';
 
const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
 
const CustomReportGenerator = () => {
  const [scope, setScope] = useState('ROUTE');
  const [report, setReport] = useState(null);
  const [jobId, setJobId] = useState(null);
  const [error, setError] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
 
  const scopes = ['ROUTE', 'TICKET', 'PROGRAM', 'COMPLIANCE'];
 
  const handleGenerate = async () => {
    try {
      setIsGenerating(true);
      setError('');
      const res = await runCustomReport(scope);
      setJobId(res.data.reportId);
      setReport(null);
    } catch (err) {
      setError(err?.message || 'Error generating report');
    } finally {
      setIsGenerating(false);
    }
  };
 
  const handleStatus = async () => {
    try {
      const res = await getJobStatus(jobId);
      setReport(res.data);
    } catch (err) {
      setError(err?.message || 'Error checking status');
    }
  };
 
  const getMetricsObject = () => {
    try {
      return report?.metrics ? JSON.parse(report.metrics) : {};
    } catch {
      return {};
    }
  };
 
  const metrics = getMetricsObject();
  const chartData = Object.keys(metrics).map((key) => ({
    name: key,
    value: metrics[key],
  }));
 
  return (
    <div className="report-container">
      <header className="report-header">
        <h2>Analytics Engine</h2>
        <p>Generate real-time business intelligence reports</p>
      </header>
 
      <div className="config-card">
        <div className="control-group">
          <label>Select Report Scope</label>
          <select value={scope} onChange={(e) => setScope(e.target.value)}>
            {scopes.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
 
        <div className="control-group">
          <label>Live Report ID</label>
          <input
            type="number"
            placeholder="Job ID"
            value={jobId || ''}
            onChange={(e) => setJobId(e.target.value)}
          />
        </div>
 
        <div className="action-btns">
          <button className={`btn-gen ${isGenerating ? 'loading' : ''}`} onClick={handleGenerate} disabled={isGenerating}>
            {isGenerating ? 'Processing...' : 'Generate New'}
          </button>
          <button className="btn-stat" onClick={handleStatus} disabled={!jobId}>
            Refresh Status
          </button>
        </div>
      </div>
 
      {error && <div className="error-toast">{error}</div>}
 
      {jobId && !report && (
        <div className="status-banner in-progress">
          <div className="pulse-icon"></div>
          <div>
            <h4>Report Generation Started</h4>
            <p>Job ID: <strong>#{jobId}</strong> | Waiting for data engine...</p>
          </div>
        </div>
      )}
 
      {report && (
        <div className="results-wrapper">
          <div className="metrics-grid">
            <div className="stat-card main">
              <span>Scope</span>
              <h3>{report.scope}</h3>
            </div>
            <div className="stat-card">
              <span>Status</span>
              <h3 className={`status-${report.status.toLowerCase()}`}>{report.status}</h3>
            </div>
            <div className="stat-card">
              <span>Generated On</span>
              <h3>{new Date(report.generatedDate).toLocaleDateString()}</h3>
            </div>
          </div>
 
          <div className="data-visualization">
            <div className="viz-card table-area">
              <h4>📊 Detailed Metrics</h4>
              <table className="modern-table">
                <thead>
                  <tr>
                    <th>Metric Key</th>
                    <th>Measured Value</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(metrics).map(([key, value]) => (
                    <tr key={key}>
                      <td>{key.replace(/_/g, ' ')}</td>
                      <td className="bold-val">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
 
            <div className="viz-card chart-area">
              <h4>📈 Distribution Analysis</h4>
              <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
 
export default CustomReportGenerator;
 