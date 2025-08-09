const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware untuk melayani file statis dari folder public
app.use(express.static(path.join(__dirname, 'public')));

// Endpoint API contoh (bisa dikembangkan sesuai kebutuhan)
app.get('/api/status', (req, res) => {
  res.json({ status: 'Server berjalan' });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
