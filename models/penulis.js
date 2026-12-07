module.exports = (sequelize, DataTypes) => {
  const Penulis = sequelize.define(
    'Penulis',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      nama: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: 'Nama penulis tidak boleh kosong' },
        },
      },
      asal: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      tableName: 'penulis',
      timestamps: true,
    }
  );

  Penulis.associate = (models) => {
    Penulis.hasMany(models.Komik, {
      foreignKey: 'penulisId',
      as: 'komik',
      onDelete: 'SET NULL',
      onUpdate: 'CASCADE',
    });
  };

  return Penulis;
};
