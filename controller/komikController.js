const { Komik, Genre, Penulis } = require('../models');

const includeRelasi = [
  { model: Genre, as: 'genre', attributes: ['id', 'nama'] },
  { model: Penulis, as: 'penulis', attributes: ['id', 'nama', 'asal'] },
];

async function getAllKomik(req, res) {
  try {
    const komik = await Komik.findAll({
      include: includeRelasi,
      order: [['id', 'ASC']],
    });

    res.status(200).json(komik);
  } catch (err) {
    console.error('Error fetching komik:', err.message);
    res.status(500).json({ error: 'Internal server error' });
  }
}

async function getKomikById(req, res) {
  const { id } = req.params;

  try {
    const komik = await Komik.findByPk(id, { include: includeRelasi });

    if (!komik) {
      return res.status(404).json({ error: 'Komik not found' });
    }

    res.status(200).json(komik);
  } catch (err) {
    console.error('Error fetching komik:', err.message);
    res.status(500).json({ error: 'Internal server error' });
  }
}

async function createKomik(req, res) {
  const { judul, description, author, genreId, penulisId } = req.body;

  try {
    const newKomik = await Komik.create({
      judul,
      description,
      author,
      genreId,
      penulisId,
    });

    const komikLengkap = await Komik.findByPk(newKomik.id, {
      include: includeRelasi,
    });

    res.status(201).json(komikLengkap);
  } catch (err) {
    console.error('Error creating komik:', err.message);

    if (err.name === 'SequelizeValidationError') {
      return res.status(400).json({
        error: err.errors.map((e) => e.message).join(', '),
      });
    }

    if (err.name === 'SequelizeForeignKeyConstraintError') {
      return res.status(400).json({
        error: 'genreId atau penulisId tidak ditemukan',
      });
    }

    res.status(500).json({ error: 'Internal server error' });
  }
}

async function updateKomik(req, res) {
  const { id } = req.params;
  const { judul, description, author, genreId, penulisId } = req.body;

  try {
    const komik = await Komik.findByPk(id);

    if (!komik) {
      return res.status(404).json({ error: 'Komik not found' });
    }

    komik.judul = judul;
    komik.description = description;
    komik.author = author;
    komik.genreId = genreId;
    komik.penulisId = penulisId;
    await komik.save();

    const komikLengkap = await Komik.findByPk(komik.id, {
      include: includeRelasi,
    });

    res.status(200).json(komikLengkap);
  } catch (err) {
    console.error('Error updating komik:', err.message);

    if (err.name === 'SequelizeValidationError') {
      return res.status(400).json({
        error: err.errors.map((e) => e.message).join(', '),
      });
    }

    if (err.name === 'SequelizeForeignKeyConstraintError') {
      return res.status(400).json({
        error: 'genreId atau penulisId tidak ditemukan',
      });
    }

    res.status(500).json({ error: 'Internal server error' });
  }
}

async function deleteKomik(req, res) {
  const { id } = req.params;

  try {
    const komik = await Komik.findByPk(id);

    if (!komik) {
      return res.status(404).json({ error: 'Komik not found' });
    }

    await komik.destroy();
    res.status(200).json({ message: 'Komik deleted successfully' });
  } catch (err) {
    console.error('Error deleting komik:', err.message);
    res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = {
  getAllKomik,
  getKomikById,
  createKomik,
  updateKomik,
  deleteKomik,
};
