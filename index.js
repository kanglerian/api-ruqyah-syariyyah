const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

const database = require('./dzikr.json');


app.use(cors());

app.get('/', async (req, res) => {
  return res.json({
    message: "Welcome to API Ruqyah Syariyah",
    status: "Active",
    endpoints: {
      ruqyah: {
        path: "/ruqyah",
        description: "Mendapatkan semua daftar ruqyah",
        method: "GET"
      },
    },
    source: "Kitab Thariquka ilash shihhah an-nafsiyyah wal 'Udhwiyyah (Abdullah bin Abdul Aziz al-'Iedan)"
  });
});

app.get('/ruqyah', async (req, res) => {
  const data = database;
  if (!data) {
    return res.status(404).json({ message: "Ruqyah not found" });
  }
  return res.status(200).json({
    message: "Ruqyah found",
    data: data
  });
});

app.listen(port, () => console.log(`Apps run on http://localhost:${port}`));

module.express = app;