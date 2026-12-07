module.exports = (sequelize, DataTypes) => {
  const Komik = sequelize.define(
    'Komik',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      judul: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: 'Judul komik tidak boleh kosong' },
        },
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      author: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      genreId: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      penulisId: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      tableName: 'komik',
      timestamps: true,
    }
  );

  Komik.associate = (models) => {
    Komik.belongsTo(models.Genre, {
      foreignKey: 'genreId',
      as: 'genre',
    });

    Komik.belongsTo(models.Penulis, {
      foreignKey: 'penulisId',
      as: 'penulis',
    });
  };

  return Komik;
};
