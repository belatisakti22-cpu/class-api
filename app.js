const express = require('express');
const app = express();
const PORT = 3000;

// IMPORT CLASS
const MahasiswaAPI = require('./mahasiswa');
const api = new MahasiswaAPI();

app.use(express.json());

// GET ALL
app.get('/mahasiswa', (req, res) => {
  res.json(api.getAll());
});

// GET BY ID
app.get('/mahasiswa/:id', (req, res) => {
  const data = api.getById(parseInt(req.params.id));

  if (!data) {
    return res.status(404).json({ message: "Data tidak ditemukan" });
  }

  res.json(data);
});

// POST
app.post('/mahasiswa', (req, res) => {
  const { nama, jurusan } = req.body;

  if (!nama || !jurusan) {
    return res.status(400).json({ message: "Nama dan jurusan wajib diisi" });
  }

  const result = api.create(req.body);
  res.status(201).json(result);
});

// PUT
app.put('/mahasiswa/:id', (req, res) => {
  const result = api.update(parseInt(req.params.id), req.body);

  if (!result) {
    return res.status(404).json({ message: "Data tidak ditemukan" });
  }

  res.json(result);
});

// DELETE
app.delete('/mahasiswa/:id', (req, res) => {
  const result = api.delete(parseInt(req.params.id));

  if (!result) {
    return res.status(404).json({ message: "Data tidak ditemukan" });
  }

  res.json({
    message: "Data berhasil dihapus",
    data: result
  });
});

// RUN SERVER
app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});