import { useEffect, useState } from 'react';
import { fetchServices, updateService } from './services/updateService';

function App() {
  const [services, setServices] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchServices().then(setServices).catch(console.error);
  }, []);

  const handleUpdate = async () => {
    if (!selectedId) {
      setMessage('Select a service to update.');
      return;
    }

    const updated = {
      name: `Updated Service ${selectedId}`,
      status: 'updated',
      description: 'This service was updated from the classroom project app.',
    };

    try {
      const result = await updateService(selectedId, updated);
      setServices((current) => current.map((service) => (service.id === result.id ? result : service)));
      setMessage(`Service ${result.id} updated successfully.`);
    } catch (error) {
      console.error(error);
      setMessage('Update failed. Make sure json-server is running on port 5000.');
    }
  };

  return (
    <div className="app-shell">
      <header>
        <h1>Class Room Project</h1>
        <p>A demo service update app with Vite + React + json-server.</p>
      </header>

      <main>
        <section className="service-panel">
          <h2>Available Services</h2>
          {services.length === 0 ? (
            <p>Loading services from <strong>http://localhost:5000/services</strong>...</p>
          ) : (
            <ul>
              {services.map((service) => (
                <li key={service.id} className={selectedId === service.id ? 'selected' : ''}>
                  <button type="button" onClick={() => setSelectedId(service.id)}>
                    [{service.id}] {service.name}
                  </button>
                </li>
              ))}
            </ul>
          )}

          <button type="button" onClick={handleUpdate} className="update-button">
            Update Selected Service
          </button>
          {message && <p className="status-message">{message}</p>}
        </section>
      </main>
    </div>
  );
}

export default App;
