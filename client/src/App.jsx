import { useEffect, useState } from 'react';
import {
  fetchIncidents,
  fetchStats,
  createIncident,
  updateIncident,
  deleteIncident,
} from './api';

const SEVERITY_COLORS = {
  Low: 'bg-slate-700 text-slate-200',
  Medium: 'bg-blue-900/70 text-blue-300',
  High: 'bg-amber-900/70 text-amber-300',
  Critical: 'bg-red-900/80 text-red-300',
};

const EMPTY_FORM = {
  title: '',
  service: '',
  description: '',
  severity: 'Medium',
  status: 'Open',
};

export default function App() {
  const [incidents, setIncidents] = useState([]);
  const [stats, setStats] = useState({ total: 0, open: 0, investigating: 0, resolved: 0, critical: 0 });
  const [form, setForm] = useState(EMPTY_FORM);
  const [filters, setFilters] = useState({ status: 'All', severity: 'All', q: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [list, summary] = await Promise.all([
        fetchIncidents(filters),
        fetchStats(),
      ]);
      setIncidents(list);
      setStats(summary);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [filters]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.service.trim()) {
      setError('Title and Service name are required.');
      return;
    }
    try {
      setError('');
      await createIncident(form);
      setForm(EMPTY_FORM);
      loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateIncident(id, { status });
      loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteIncident(id);
      loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen px-4 py-8 max-w-6xl mx-auto">
      <header className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">OpsPulse</h1>
          <p className="text-sm text-slate-400">Lightweight Cloud & API Incident Tracker (MERN)</p>
        </div>
      </header>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-8">
        {[
          { label: 'Total', value: stats.total, accent: 'text-white' },
          { label: 'Open', value: stats.open, accent: 'text-amber-400' },
          { label: 'Investigating', value: stats.investigating, accent: 'text-blue-400' },
          { label: 'Resolved', value: stats.resolved, accent: 'text-emerald-400' },
          { label: 'Active Critical', value: stats.critical, accent: 'text-red-400' },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur p-4"
          >
            <p className="text-xs uppercase tracking-wider text-slate-400">{card.label}</p>
            <p className={`text-2xl font-bold mt-1 ${card.accent}`}>{card.value}</p>
          </div>
        ))}
      </div>

      {error && (
        <div className="mb-6 rounded-lg border border-red-800 bg-red-950/60 px-4 py-3 text-sm text-red-200">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="mb-8 rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur p-5 space-y-4"
      >
        <h2 className="text-lg font-semibold text-white">Log New Incident</h2>
        <div className="grid sm:grid-cols-4 gap-3">
          <input
            type="text"
            placeholder="Incident title *"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="sm:col-span-2 rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
          />
          <input
            type="text"
            placeholder="Service (e.g. auth-api) *"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
          />
          <select
            value={form.severity}
            onChange={(e) => setForm({ ...form, severity: e.target.value })}
            className="rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white"
          >
            {['Low', 'Medium', 'High', 'Critical'].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Short description / root cause notes"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="flex-1 rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
          />
          <button
            type="submit"
            className="rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 px-5 py-2 text-sm font-medium text-white transition"
          >
            Add Incident
          </button>
        </div>
      </form>

      <div className="mb-4 flex flex-wrap gap-3 items-center">
        <input
          type="text"
          placeholder="Search title or service..."
          value={filters.q}
          onChange={(e) => setFilters({ ...filters, q: e.target.value })}
          className="rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white w-60"
        />
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          className="rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white"
        >
          {['All', 'Open', 'Investigating', 'Resolved'].map((s) => (
            <option key={s} value={s}>Status: {s}</option>
          ))}
        </select>
        <select
          value={filters.severity}
          onChange={(e) => setFilters({ ...filters, severity: e.target.value })}
          className="rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white"
        >
          {['All', 'Low', 'Medium', 'High', 'Critical'].map((s) => (
            <option key={s} value={s}>Severity: {s}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="text-slate-400 text-sm py-6">Loading incidents...</p>
      ) : incidents.length === 0 ? (
        <p className="text-slate-400 text-sm py-6 border border-dashed border-slate-800 rounded-xl text-center">
          No incidents match the current filters.
        </p>
      ) : (
        <div className="space-y-3">
          {incidents.map((inc) => (
            <div
              key={inc._id}
              className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${SEVERITY_COLORS[inc.severity]}`}>
                    {inc.severity}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">{inc.service}</span>
                </div>
                <h3 className="text-base font-medium text-white mt-1">{inc.title}</h3>
                {inc.description && (
                  <p className="text-sm text-slate-400 mt-0.5">{inc.description}</p>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <select
                  value={inc.status}
                  onChange={(e) => handleStatusChange(inc._id, e.target.value)}
                  className="rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-1.5 text-xs text-white"
                >
                  {['Open', 'Investigating', 'Resolved'].map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <button
                  onClick={() => handleDelete(inc._id)}
                  className="rounded-lg border border-red-900/60 bg-red-950/40 hover:bg-red-900/50 px-3 py-1.5 text-xs text-red-300"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
