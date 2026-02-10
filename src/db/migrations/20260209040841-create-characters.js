export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('characters', {
    id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: Sequelize.STRING },
    status: { type: Sequelize.STRING },
    species: { type: Sequelize.STRING },
    type: { type: Sequelize.STRING },
    gender: { type: Sequelize.STRING },
    image: { type: Sequelize.STRING },
    url: { type: Sequelize.STRING },
    created: { type: Sequelize.DATE },
    // LLAVES FORÁNEAS
    originId: {
      type: Sequelize.INTEGER,
      references: { model: 'locations', key: 'id' }, // Nombre de la tabla en plural
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL'
    },
    locationId: {
      type: Sequelize.INTEGER,
      references: { model: 'locations', key: 'id' },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL'
    },
    createdAt: { type: Sequelize.DATE, allowNull: false },
    updatedAt: { type: Sequelize.DATE, allowNull: false }
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable('characters');
}