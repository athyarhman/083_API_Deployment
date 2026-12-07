const express = require('express');
const router = express.Router();

const authController = require('../controller/authController');
const genreController = require('../controller/genreController');
const penulisController = require('../controller/penulisController');
const komikController = require('../controller/komikController');
const authMiddleware = require('../middleware/authMiddleware');

// Auth
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);

// Genre
router.get('/genre', genreController.getAllGenre);
router.get('/genre/:id', genreController.getGenreById);
router.post('/genre', authMiddleware, genreController.createGenre);
router.put('/genre/:id', authMiddleware, genreController.updateGenre);
router.delete('/genre/:id', authMiddleware, genreController.deleteGenre);

// Penulis
router.get('/penulis', penulisController.getAllPenulis);
router.get('/penulis/:id', penulisController.getPenulisById);
router.post('/penulis', authMiddleware, penulisController.createPenulis);
router.put('/penulis/:id', authMiddleware, penulisController.updatePenulis);
router.delete('/penulis/:id', authMiddleware, penulisController.deletePenulis);

// Komik
router.get('/komik', komikController.getAllKomik);
router.get('/komik/:id', komikController.getKomikById);
router.post('/komik', authMiddleware, komikController.createKomik);
router.put('/komik/:id', authMiddleware, komikController.updateKomik);
router.delete('/komik/:id', authMiddleware, komikController.deleteKomik);

module.exports = router;
