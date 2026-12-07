const {
  sequelize,
  Genre,
  Penulis,
  Komik,
} = require('../models');

async function seedInitialData() {
  await sequelize.transaction(async (transaction) => {
    // Kunci advisory mencegah dua instance serverless mengisi data bersamaan.
    await sequelize.query('SELECT pg_advisory_xact_lock(20240140083)', {
      transaction,
    });

    const totalKomik = await Komik.count({ transaction });

    if (totalKomik > 0) {
      return;
    }

    const [fantasi] = await Genre.findOrCreate({
      where: { nama: 'Fantasi' },
      transaction,
    });
    const [aksi] = await Genre.findOrCreate({
      where: { nama: 'Aksi' },
      transaction,
    });
    const [petualangan] = await Genre.findOrCreate({
      where: { nama: 'Petualangan' },
      transaction,
    });

    const [penulis1] = await Penulis.findOrCreate({
      where: { nama: 'Eiichiro Oda' },
      defaults: { asal: 'Jepang' },
      transaction,
    });
    const [penulis2] = await Penulis.findOrCreate({
      where: { nama: 'Masashi Kishimoto' },
      defaults: { asal: 'Jepang' },
      transaction,
    });
    const [penulis3] = await Penulis.findOrCreate({
      where: { nama: 'Tite Kubo' },
      defaults: { asal: 'Jepang' },
      transaction,
    });

    await Komik.bulkCreate(
      [
        {
          judul: 'One Piece',
          description:
            'Petualangan Monkey D. Luffy dan kru Topi Jerami mencari harta karun One Piece.',
          author: 'Eiichiro Oda',
          genreId: petualangan.id,
          penulisId: penulis1.id,
        },
        {
          judul: 'Naruto',
          description:
            'Kisah Naruto Uzumaki yang bercita-cita menjadi Hokage di Desa Konoha.',
          author: 'Masashi Kishimoto',
          genreId: aksi.id,
          penulisId: penulis2.id,
        },
        {
          judul: 'Bleach',
          description:
            'Ichigo Kurosaki menjadi Shinigami pengganti dan melindungi dunia dari Hollow.',
          author: 'Tite Kubo',
          genreId: fantasi.id,
          penulisId: penulis3.id,
        },
      ],
      { transaction }
    );
  });
}

async function connectDatabase() {
  await sequelize.authenticate();

  console.log('Database connected successfully.');

  await sequelize.sync();

  console.log('Database synchronized successfully.');

  await seedInitialData();
}

module.exports = connectDatabase;
