const grpc = require('@grpc/grpc-js');

const protoLoader =
  require('@grpc/proto-loader');

const path = require('path');


// =====================================
// CUSTOMER PROTO
// =====================================

const customerProto =
  grpc.loadPackageDefinition(

    protoLoader.loadSync(

      path.join(
        __dirname,
        '../proto/customer.proto'
      ),

      {
        keepCase: true,
        longs: String,
        enums: String,
        defaults: true,
        oneofs: true
      }
    )
  ).customer;


// =====================================
// ACCOUNT PROTO
// =====================================

const accountProto =
  grpc.loadPackageDefinition(

    protoLoader.loadSync(

      path.join(
        __dirname,
        '../proto/account.proto'
      ),

      {
        keepCase: true,
        longs: String,
        enums: String,
        defaults: true,
        oneofs: true
      }
    )
  ).account;


// =====================================
// TRANSACTION PROTO
// =====================================

const transactionProto =
  grpc.loadPackageDefinition(

    protoLoader.loadSync(

      path.join(
        __dirname,
        '../proto/transaction.proto'
      ),

      {
        keepCase: true,
        longs: String,
        enums: String,
        defaults: true,
        oneofs: true
      }
    )
  ).transaction;


// =====================================
// gRPC CLIENTS
// =====================================

const customerClient =
  new customerProto.CustomerService(

    'localhost:50051',

    grpc.credentials.createInsecure()
  );

const accountClient =
  new accountProto.AccountService(

    'localhost:50052',

    grpc.credentials.createInsecure()
  );

const transactionClient =
  new transactionProto.TransactionService(

    'localhost:50053',

    grpc.credentials.createInsecure()
  );


// =====================================
// RESOLVERS
// =====================================

const resolvers = {

  Query: {

    customer: async (_, { id }) => {

      return new Promise((resolve, reject) => {

        customerClient.GetCustomer(

          {
            id: parseInt(id)
          },

          (err, response) => {

            if (err) reject(err);

            else resolve(response);
          }
        );
      });
    },

    account: async (_, { id }) => {

      return new Promise((resolve, reject) => {

        accountClient.GetAccount(

          {
            id: parseInt(id)
          },

          (err, response) => {

            if (err) reject(err);

            else resolve(response);
          }
        );
      });
    },

    transaction: async (_, { id }) => {

      return new Promise((resolve, reject) => {

        transactionClient.GetTransaction(

          {
            id
          },

          (err, response) => {

            if (err) reject(err);

            else resolve(response);
          }
        );
      });
    }
  },

  Mutation: {

    createCustomer:
      async (_, args) => {

        return new Promise((resolve, reject) => {

          customerClient.CreateCustomer(

            args,

            (err, response) => {

              if (err) reject(err);

              else resolve(response);
            }
          );
        });
      },

    createAccount:
      async (_, args) => {

        return new Promise((resolve, reject) => {

          accountClient.CreateAccount(

            args,

            (err, response) => {

              if (err) reject(err);

              else resolve(response);
            }
          );
        });
      },

    createTransaction:
      async (_, args) => {

        return new Promise((resolve, reject) => {

          transactionClient.CreateTransaction(

            args,

            (err, response) => {

              if (err) reject(err);

              else resolve(response);
            }
          );
        });
      }
  }
};

module.exports = resolvers;