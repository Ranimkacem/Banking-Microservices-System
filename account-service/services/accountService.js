const { Account } = require('../models/Account');

function generateAccountNumber() {

  return Math.floor(
    100000000 + Math.random() * 900000000
  ).toString();
}

module.exports = {

  // CREATE

  async CreateAccount(call, callback) {

    try {

      const account = await Account.create({

        customerId: call.request.customerId,

        accountNumber: generateAccountNumber(),

        type: call.request.type,

        balance: call.request.balance
      });

      callback(null, account);

    } catch (error) {

      callback(error);
    }
  },


  // GET ONE

  async GetAccount(call, callback) {

    try {

      const account =
        await Account.findByPk(call.request.id);

      if (!account) {

        return callback({

          code: 5,

          message: "Account not found"
        });
      }

      callback(null, account);

    } catch (error) {

      callback(error);
    }
  },


  // GET ALL

  async GetAllAccounts(call, callback) {

    try {

      const accounts =
        await Account.findAll();

      callback(null, { accounts });

    } catch (error) {

      callback(error);
    }
  },


  // UPDATE

  async UpdateAccount(call, callback) {

    try {

      const account =
        await Account.findByPk(call.request.id);

      if (!account) {

        return callback({

          code: 5,

          message: "Account not found"
        });
      }

      account.type = call.request.type;

      await account.save();

      callback(null, account);

    } catch (error) {

      callback(error);
    }
  },


  // DELETE

  async DeleteAccount(call, callback) {

    try {

      const account =
        await Account.findByPk(call.request.id);

      if (!account) {

        return callback({

          code: 5,

          message: "Account not found"
        });
      }

      await account.destroy();

      callback(null, {

        message: "Account deleted successfully"
      });

    } catch (error) {

      callback(error);
    }
  },


  // UPDATE BALANCE

  async UpdateBalance(call, callback) {

    try {

      const account =
        await Account.findByPk(call.request.id);

      if (!account) {

        return callback({

          code: 5,

          message: "Account not found"
        });
      }

      account.balance += call.request.amount;

      await account.save();

      callback(null, account);

    } catch (error) {

      callback(error);
    }
  }

};