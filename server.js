const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuration
const AIRTABLE_CONFIG = {
  baseId: 'app1jhQkhElUPClFm',
  tableId: 'tblFXpSOrEWAYnf9h',
  token: process.env.AIRTABLE_TOKEN
};

if (!AIRTABLE_CONFIG.token) {
  console.error('ERROR: AIRTABLE_TOKEN environment variable is required');
  process.exit(1);
}

app.use(cors());
app.use(express.json());

// Fetch events from Airtable
app.get('/api/events', async (req, res) => {
  try {
    const url = `https://api.airtable.com/v2/bases/${AIRTABLE_CONFIG.baseId}/tables/${AIRTABLE_CONFIG.tableId}/records`;
    const response = await fetch(url, {
      headers: { 'Authorization': `Bearer ${AIRTABLE_CONFIG.token}` }
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: 'Airtable API error' });
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Airtable fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch data' });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Dashboard proxy server running on http://localhost:${PORT}`);
  console.log(`Events API available at http://localhost:${PORT}/api/events`);
});
