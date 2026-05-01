const API_BASE = 'http://localhost:5000';

export async function fetchServices() {
  const response = await fetch(`${API_BASE}/services`);
  if (!response.ok) {
    throw new Error('Failed to load services');
  }
  return response.json();
}

export async function updateService(id, data) {
  const response = await fetch(`${API_BASE}/services/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to update service');
  }

  return response.json();
}
