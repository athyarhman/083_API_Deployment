const {
  sequelize,
  Genre,
  Penulis,
  Komik,
} = require('../models');

async function seedInitialData() {
  const totalKomik = await Komik.count();

  if (totalKomik > 0) {
    return;
  }

  const [fantasi] = await Genre.findOrCreate({
    where: { nama: 'Fantasi' },
  });
  const [aksi] = await Genre.findOrCreate({
    where: { nama: 'Aksi' },
  });
  const [petualangan] = await Genre.findOrCreate({
    where: { nama: 'Petualangan' },
  });

  const [penulis1] = await Penulis.findOrCreate({
    where: { nama: 'Eiichiro Oda' },
    defaults: { asal: 'Jepang' },
  });
  const [penulis2] = await Penulis.findOrCreate({
    where: { nama: 'Masashi Kishimoto' },
    defaults: { asal: 'Jepang' },
  });
  const [penulis3] = await Penulis.findOrCreate({
    where: { nama: 'Tite Kubo' },
    defaults: { asal: 'Jepang' },
  });

  await Komik.bulkCreate([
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
  ]);
}

async function connectDatabase() {
  await sequelize.authenticate();

  console.log('Database connected successfully.');

  await sequelize.sync();

  console.log('Database synchronized successfully.');

  await seedInitialData();
}

module.exports = connectDatabase;
