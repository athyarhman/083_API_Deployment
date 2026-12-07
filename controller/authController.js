const jwt = require('jsonwebtoken');
const { User } = require('../models');

function generateToken(user) {
  return jwt.sign(
    { id: user.id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES || '1d' }
  );
}

async function register(req, res) {
  const { username, password } = req.body;

  if (!username || !password) {
    return res
      .status(400)
      .json({ error: 'Username dan password wajib diisi' });
  }

  try {
    const user = await User.create({ username, password });

    res.status(201).json({
      message: 'Register berhasil',
      user: { id: user.id, username: user.username },
    });
  } catch (err) {
    console.error('Error register:', err.message);

    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: 'Username sudah digunakan' });
    }

    if (err.name === 'SequelizeValidationError') {
      return res.status(400).json({
        error: err.errors.map((e) => e.message).join(', '),
      });
    }

    res.status(500).json({ error: 'Internal server error' });
  }
}

async function login(req, res) {
  const { username, password } = req.body;

  if (!username || !password) {
    return res
      .status(400)
      .json({ error: 'Username dan password wajib diisi' });
  }

  try {
    const user = await User.findOne({ where: { username } });

    if (!user) {
      return res.status(401).json({ error: 'Username atau password salah' });
    }

    const passwordValid = await user.comparePassword(password);

    if (!passwordValid) {
      return res.status(401).json({ error: 'Username atau password salah' });
    }

    res.status(200).json({
      message: 'Login berhasil',
      token: generateToken(user),
      user: { id: user.id, username: user.username },
    });
  } catch (err) {
    console.error('Error login:', err.message);
    res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = { register, login };
