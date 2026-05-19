const { createRxDatabase }
  = require('rxdb');

const {
  getRxStorageMemory
} = require('rxdb/plugins/storage-memory');

const transactionSchema =
  require('../schemas/transactionSchema');

async function createDatabase() {

  const db = await createRxDatabase({

    name: 'transactionsdb',

    storage: getRxStorageMemory()
  });

  await db.addCollections({

    transactions: {
      schema: transactionSchema
    }
  });

  return db;
}

module.exports = createDatabase;