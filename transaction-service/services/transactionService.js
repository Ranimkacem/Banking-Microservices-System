const crypto = require('crypto');

const {
  sendTransactionEvent
} = require('../kafka/producer');

let db;

function setDatabase(database) {
  db = database;
}

module.exports = {

  setDatabase,

  async CreateTransaction(call, callback) {

    try {

      const transaction = {

        id: crypto.randomUUID(),

        accountId: call.request.accountId,

        type: call.request.type,

        amount: call.request.amount,

        createdAt:
          new Date().toISOString()
      };

      await db.transactions.insert(transaction);

      // ENVOI KAFKA

      await sendTransactionEvent(transaction);

      callback(null, transaction);

    } catch (error) {

      callback(error);
    }
  },

  async GetTransaction(call, callback) {

    try {

      const transaction =
        await db.transactions
          .findOne(call.request.id)
          .exec();

      if (!transaction) {

        return callback({

          code: 5,

          message: "Transaction not found"
        });
      }

      callback(null, transaction.toJSON());

    } catch (error) {

      callback(error);
    }
  },

  async GetAllTransactions(call, callback) {

    try {

      const transactions =
        await db.transactions
          .find()
          .exec();

      callback(null, {

        transactions:
          transactions.map(
            t => t.toJSON()
          )
      });

    } catch (error) {

      callback(error);
    }
  }

};