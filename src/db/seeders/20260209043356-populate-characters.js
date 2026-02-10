'use strict';

export async function up(queryInterface, Sequelize) {
  const response = await fetch('https://rickandmortyapi.com/api/character');
  const { results } = await response.json();

  for (const char of results) {
    // Manejo de Origin
    let originId = null;
    if (char.origin.name !== 'unknown') {
      const existingOrigin = await queryInterface.rawSelect('locations', {
        where: { name: char.origin.name },
      }, ['id']);

      if (existingOrigin) {
        originId = existingOrigin;
      } else {
        originId = await queryInterface.bulkInsert('locations', [{
          name: char.origin.name,
          url: char.origin.url,
          createdAt: new Date(),
          updatedAt: new Date()
        }]);
      }
    }

    // Manejo de Location
    let locationId = null;
    if (char.location.name !== 'unknown') {
      const existingLoc = await queryInterface.rawSelect('locations', {
        where: { name: char.location.name },
      }, ['id']);

      if (existingLoc) {
        locationId = existingLoc;
      } else {
        locationId = await queryInterface.bulkInsert('locations', [{
          name: char.location.name,
          url: char.location.url,
          createdAt: new Date(),
          updatedAt: new Date()
        }]);
      }
    }

    // Insert Personaje
    const characterId = await queryInterface.bulkInsert('characters', [{
      name: char.name,
      status: char.status,
      species: char.species,
      type: char.type,
      gender: char.gender,
      image: char.image,
      url: char.url,
      originId: originId,
      locationId: locationId,
      created: new Date(char.created),
      createdAt: new Date(),
      updatedAt: new Date()
    }]);

    // Episodios
    for (const epUrl of char.episode) {
      let episodeId = await queryInterface.rawSelect('episodes', {
        where: { url: epUrl },
      }, ['id']);

      if (!episodeId) {
        episodeId = await queryInterface.bulkInsert('episodes', [{
          url: epUrl,
          createdAt: new Date(),
          updatedAt: new Date()
        }]);
      }

      await queryInterface.bulkInsert('CharacterEpisodes', [{
        CharacterId: characterId,
        EpisodeId: episodeId,
        createdAt: new Date(),
        updatedAt: new Date()
      }]);
    }
  }
}

export async function down(queryInterface) {
  await queryInterface.bulkDelete('CharacterEpisodes', null, {});
  await queryInterface.bulkDelete('characters', null, {});
  await queryInterface.bulkDelete('locations', null, {});
  await queryInterface.bulkDelete('episodes', null, {});
}