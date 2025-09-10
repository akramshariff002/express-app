const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/', (req, res) => {
  res.send('<h1>Express Frontend</h1><p>Visit /api/health for backend check</p>');
});

app.listen(port, () => console.log(`Express listening on ${port}`));
