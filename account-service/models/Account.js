const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './db/accounts.sqlite'
});

const Account = sequelize.define('Account', {

  customerId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  accountNumber: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },

  type: {
    type: DataTypes.STRING,
    allowNull: false
  },

  balance: {
    type: DataTypes.FLOAT,
    defaultValue: 0
  }

});

module.exports = {
  sequelize,
  Account
};