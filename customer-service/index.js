const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const path = require('path');

const customerService = require('./services/customerService');

const { sequelize } = require('./models/Customer');

const packageDefinition = protoLoader.loadSync(
  path.join(__dirname, './proto/customer.proto'),
  {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true
  }
);

const customerProto =
  grpc.loadPackageDefinition(packageDefinition).customer;

const server = new grpc.Server();

server.addService(
  customerProto.CustomerService.service,
  customerService
);

sequelize.sync().then(() => {

  server.bindAsync(
    'localhost:50051',
    grpc.ServerCredentials.createInsecure(),
    (err, port) => {

      if (err) {
        console.log(err);
        return;
      }

      console.log(`Customer Service running on port ${port}`);

      server.start();
    }
  );

});