const grpc = require('@grpc/grpc-js');

const protoLoader =
  require('@grpc/proto-loader');

const path = require('path');

const transactionService =
  require('./services/transactionService');

const createDatabase =
  require('./database/database');

const {
  connectProducer
} = require('./kafka/producer');

const packageDefinition =
  protoLoader.loadSync(

    path.join(
      __dirname,
      './proto/transaction.proto'
    ),

    {
      keepCase: true,
      longs: String,
      enums: String,
      defaults: true,
      oneofs: true
    }
  );

const transactionProto =
  grpc.loadPackageDefinition(
    packageDefinition
  ).transaction;

const server = new grpc.Server();

server.addService(

  transactionProto.TransactionService.service,

  transactionService
);

(async () => {

  // RXDB

  const db = await createDatabase();

  transactionService.setDatabase(db);

  // KAFKA

  await connectProducer();

  // gRPC

  server.bindAsync(

    'localhost:50053',

    grpc.ServerCredentials.createInsecure(),

    (err, port) => {

      if (err) {

        console.log(err);

        return;
      }

      console.log(
        `Transaction Service running on port ${port}`
      );

      server.start();
    }
  );

})();