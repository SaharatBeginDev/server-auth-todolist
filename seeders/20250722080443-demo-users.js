'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
    await queryInterface.bulkInsert('users', [
      {
        username: 'testUser',
        password: '123456789',
        email: 'test@gmail.com'
      },
      {
        username: 'saharat',
        password: '1234',
        email: 'saharatdev@gmail.com'
      }
    ], {})
  },

//   const [results, metadata] = await queryInterface.sequelize.query(
//     `SELECT COUNT(*) as count FROM users`
//   );

//   if(parseInt(results[0].count) === 0) {
//   await queryInterface.bulkInsert('users', [...]);
// }

  async down(queryInterface, Sequelize) {
  /**
   * Add commands to revert seed here.
   *
   * Example:
   * await queryInterface.bulkDelete('People', null, {});
   */
  await queryInterface.bulkDelete('users', null, {});
}
};
