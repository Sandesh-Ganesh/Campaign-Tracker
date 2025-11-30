import React, { useEffect, useState } from "react";

const API_BASE = "http://localhost:8000/api";

function App() {
  const [campaigns, setCampaigns] = useState([]);
  const [summary, setSummary] = useState([]);
  const [form, setForm] = useState({
    name: "",
    client: "",
    budget: "",
    start_date: "",
    end_date: "",
    status: "PLANNED",
  });

  const fetchCampaigns = async () => {
    const res = await fetch(`${API_BASE}/campaigns/`);
    const data = await res.json();
    setCampaigns(data);
  };

  const fetchSummary = async () => {
    const res = await fetch(`${API_BASE}/summary/`);
    const data = await res.json();
    setSummary(data);
  };

  useEffect(() => {
    fetchCampaigns();
    fetchSummary();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch(`${API_BASE}/campaigns/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({
      name: "",
      client: "",
      budget: "",
      start_date: "",
      end_date: "",
      status: "PLANNED",
    });
    fetchCampaigns();
    fetchSummary();
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Campaign Performance Tracker</h1>

      <section style={{ marginBottom: "20px" }}>
        <h2>Create Campaign</h2>
        <form
          onSubmit={handleSubmit}
          style={{ display: "grid", gap: "8px", maxWidth: "400px" }}
        >
          <input
            name="name"
            placeholder="Campaign Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            name="client"
            placeholder="Client Name"
            value={form.client}
            onChange={handleChange}
            required
          />
          <input
            name="budget"
            placeholder="Budget"
            type="number"
            value={form.budget}
            onChange={handleChange}
            required
          />
          <label>
            Start Date:
            <input
              name="start_date"
              type="date"
              value={form.start_date}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            End Date:
            <input
              name="end_date"
              type="date"
              value={form.end_date}
              onChange={handleChange}
              required
            />
          </label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option value="PLANNED">Planned</option>
            <option value="LIVE">Live</option>
            <option value="PAUSED">Paused</option>
            <option value="COMPLETED">Completed</option>
          </select>
          <button type="submit">Save Campaign</button>
        </form>
      </section>

      <section style={{ marginBottom: "20px" }}>
        <h2>Campaigns</h2>
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>Name</th>
              <th>Client</th>
              <th>Status</th>
              <th>Budget</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((c) => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.client}</td>
                <td>{c.status}</td>
                <td>{c.budget}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <h2>Summary (Aggregated Metrics)</h2>
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>Campaign</th>
              <th>Impressions</th>
              <th>Clicks</th>
              <th>Spend</th>
              <th>CTR (%)</th>
              <th>CPC</th>
            </tr>
          </thead>
          <tbody>
            {summary.map((s) => (
              <tr key={s.campaign_id}>
                <td>{s.campaign_name}</td>
                <td>{s.impressions}</td>
                <td>{s.clicks}</td>
                <td>{s.spend}</td>
                <td>{s.ctr}</td>
                <td>{s.cpc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default App;
