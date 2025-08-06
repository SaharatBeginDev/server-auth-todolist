'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Todolist extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Todolist.belongsTo(models.User, {
        foreignKey: 'userId',
        as: 'users'
      })
    }
  }
  Todolist.init({
    task: DataTypes.STRING,
    userId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Todolist',
    tableName: 'todolists',
    timestamps: false
  });
  return Todolist;
};