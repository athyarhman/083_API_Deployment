const { Genre, Komik } = require('../models');

async function getAllGenre(req, res) {
  try {
    const genre = await Genre.findAll({
      include: [{ model: Komik, as: 'komik', attributes: ['id', 'judul'] }],
      order: [['id', 'ASC']],
    });

    res.status(200).json(genre);
  } catch (err) {
    console.error('Error fetching genre:', err.message);
    res.status(500).json({ error: 'Internal server error' });
  }
}

async function getGenreById(req, res) {
  const { id } = req.params;

  try {
    const genre = await Genre.findByPk(id, {
      include: [{ model: Komik, as: 'komik', attributes: ['id', 'judul'] }],
    });

    if (!genre) {
      return res.status(404).json({ error: 'Genre not found' });
    }

    res.status(200).json(genre);
  } catch (err) {
    console.error('Error fetching genre:', err.message);
    res.status(500).json({ error: 'Internal server error' });
  }
}

async function createGenre(req, res) {
  const { nama } = req.body;

  try {
    const newGenre = await Genre.create({ nama });
    res.status(201).json(newGenre);
  } catch (err) {
    console.error('Error creating genre:', err.message);

    if (err.name === 'SequelizeValidationError') {
      return res.status(400).json({
        error: err.errors.map((e) => e.message).join(', '),
      });
    }

    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: 'Nama genre sudah digunakan' });
    }

    res.status(500).json({ error: 'Internal server error' });
  }
}

async function updateGenre(req, res) {
  const { id } = req.params;
  const { nama } = req.body;

  try {
    const genre = await Genre.findByPk(id);

    if (!genre) {
      return res.status(404).json({ error: 'Genre not found' });
    }

    genre.nama = nama;
    await genre.save();

    res.status(200).json(genre);
  } catch (err) {
    console.error('Error updating genre:', err.message);

    if (err.name === 'SequelizeValidationError') {
      return res.status(400).json({
        error: err.errors.map((e) => e.message).join(', '),
      });
    }

    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: 'Nama genre sudah digunakan' });
    }

    res.status(500).json({ error: 'Internal server error' });
  }
}

async function deleteGenre(req, res) {
  const { id } = req.params;

  try {
    const genre = await Genre.findByPk(id);

    if (!genre) {
      return res.status(404).json({ error: 'Genre not found' });
    }

    await genre.destroy();
    res.status(200).json({ message: 'Genre deleted successfully' });
  } catch (err) {
    console.error('Error deleting genre:', err.message);
    res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = {
  getAllGenre,
  getGenreById,
  createGenre,
  updateGenre,
  deleteGenre,
};
