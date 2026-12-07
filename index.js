const express = require('express');
const connectDatabase = require('./config/db');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let databaseReady = false;
let databasePromise = null;

app.use(async (req, res, next) => {
  try {
    if (!databaseReady) {
      if (!databasePromise) {
        databasePromise = connectDatabase();
      }

      await databasePromise;
      databaseReady = true;
    }

    next();
  } catch (error) {
    console.error('Database initialization failed:', error.message);
    databasePromise = null;

    return res.status(500).json({
      message: 'Database initialization failed.',
    });
  }
});

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'API Relasi - Praktikum 10 API Deployment',
    nim: '20240140083',
    status: 'OK',
  });
});

app.use('/api', require('./routes/api'));

app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

module.exports = app;

if (require.main === module) {
  const PORT = process.env.PORT || 3000;

  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}
