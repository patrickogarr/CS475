const path = require('path');
const express = require('express');
const morgan = require('morgan');

const app = express();

app.use(morgan('dev'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.post('/echo', (req, res) => {
  res.json({ youSent: req.body || null });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Travlr server running at http://localhost:${PORT}`));
