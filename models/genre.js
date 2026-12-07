module.exports = (sequelize, DataTypes) => {
  const Genre = sequelize.define(
    'Genre',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      nama: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          notEmpty: { msg: 'Nama genre tidak boleh kosong' },
        },
      },
    },
    {
      tableName: 'genres',
      timestamps: true,
    }
  );

  Genre.associate = (models) => {
    Genre.hasMany(models.Komik, {
      foreignKey: 'genreId',
      as: 'komik',
      onDelete: 'SET NULL',
      onUpdate: 'CASCADE',
    });
  };

  return Genre;
};
