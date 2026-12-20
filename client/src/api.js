const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function handleResponse(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export const fetchIncidents = async (params = {}) => {
  const query = new URLSearchParams(params).toString();
  return handleResponse(await fetch(`${BASE_URL}/incidents${query ? `?${query}` : ''}`));
};

export const fetchStats = async () =>
  handleResponse(await fetch(`${BASE_URL}/incidents/stats`));

export const createIncident = async (payload) =>
  handleResponse(
    await fetch(`${BASE_URL}/incidents`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  );

export const updateIncident = async (id, payload) =>
  handleResponse(
    await fetch(`${BASE_URL}/incidents/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  );

export const deleteIncident = async (id) =>
  handleResponse(await fetch(`${BASE_URL}/incidents/${id}`, { method: 'DELETE' }));
