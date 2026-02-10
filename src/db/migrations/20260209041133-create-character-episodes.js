export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('CharacterEpisodes', {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    CharacterId: {
      type: Sequelize.INTEGER,
      references: { model: 'characters', key: 'id' },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    EpisodeId: {
      type: Sequelize.INTEGER,
      references: { model: 'episodes', key: 'id' },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    createdAt: { type: Sequelize.DATE, allowNull: false },
    updatedAt: { type: Sequelize.DATE, allowNull: false }
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable('CharacterEpisodes');
}