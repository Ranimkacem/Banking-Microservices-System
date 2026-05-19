const transactionSchema = {

  title: 'transaction schema',

  version: 0,

  primaryKey: 'id',

  type: 'object',

  properties: {

    id: {
      type: 'string',
      maxLength: 100
    },

    accountId: {
      type: 'number'
    },

    type: {
      type: 'string'
    },

    amount: {
      type: 'number'
    },

    createdAt: {
      type: 'string'
    }
  },

  required: [
    'id',
    'accountId',
    'type',
    'amount',
    'createdAt'
  ]
};

module.exports = transactionSchema;