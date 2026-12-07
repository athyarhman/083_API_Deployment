const { Penulis, Komik } = require('../models');

async function getAllPenulis(req, res) {
  try {
    const penulis = await Penulis.findAll({
      include: [{ model: Komik, as: 'komik', attributes: ['id', 'judul'] }],
      order: [['id', 'ASC']],
    });

    res.status(200).json(penulis);
  } catch (err) {
    console.error('Error fetching penulis:', err.message);
    res.status(500).json({ error: 'Internal server error' });
  }
}

async function getPenulisById(req, res) {
  const { id } = req.params;

  try {
    const penulis = await Penulis.findByPk(id, {
      include: [{ model: Komik, as: 'komik', attributes: ['id', 'judul'] }],
    });

    if (!penulis) {
      return res.status(404).json({ error: 'Penulis not found' });
    }

    res.status(200).json(penulis);
  } catch (err) {
    console.error('Error fetching penulis:', err.message);
    res.status(500).json({ error: 'Internal server error' });
  }
}

async function createPenulis(req, res) {
  const { nama, asal } = req.body;

  try {
    const newPenulis = await Penulis.create({ nama, asal });
    res.status(201).json(newPenulis);
  } catch (err) {
    console.error('Error creating penulis:', err.message);

    if (err.name === 'SequelizeValidationError') {
      return res.status(400).json({
        error: err.errors.map((e) => e.message).join(', '),
      });
    }

    res.status(500).json({ error: 'Internal server error' });
  }
}

async function updatePenulis(req, res) {
  const { id } = req.params;
  const { nama, asal } = req.body;

  try {
    const penulis = await Penulis.findByPk(id);

    if (!penulis) {
      return res.status(404).json({ error: 'Penulis not found' });
    }

    penulis.nama = nama;
    penulis.asal = asal;
    await penulis.save();

    res.status(200).json(penulis);
  } catch (err) {
    console.error('Error updating penulis:', err.message);

    if (err.name === 'SequelizeValidationError') {
      return res.status(400).json({
        error: err.errors.map((e) => e.message).join(', '),
      });
    }

    res.status(500).json({ error: 'Internal server error' });
  }
}

async function deletePenulis(req, res) {
  const { id } = req.params;

  try {
    const penulis = await Penulis.findByPk(id);

    if (!penulis) {
      return res.status(404).json({ error: 'Penulis not found' });
    }

    await penulis.destroy();
    res.status(200).json({ message: 'Penulis deleted successfully' });
  } catch (err) {
    console.error('Error deleting penulis:', err.message);
    res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = {
  getAllPenulis,
  getPenulisById,
  createPenulis,
  updatePenulis,
  deletePenulis,
};
