const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const path = require('path');
const runConsumer =
  require('./kafka/consumer');
const accountService =
  require('./services/accountService');

const { sequelize } =
  require('./models/Account');

const packageDefinition = protoLoader.loadSync(
  path.join(__dirname, './proto/account.proto'),
  {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true
  }
);

const accountProto =
  grpc.loadPackageDefinition(packageDefinition).account;

const server = new grpc.Server();

server.addService(
  accountProto.AccountService.service,
  accountService
);

sequelize.sync().then(async () => {

  await runConsumer();

  server.bindAsync(
    'localhost:50052',
    grpc.ServerCredentials.createInsecure(),
    (err, port) => {

      if (err) {
        console.log(err);
        return;
      }

      console.log(`Account Service running on port ${port}`);

      server.start();
    }
  );

});