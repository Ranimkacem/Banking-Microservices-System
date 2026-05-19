const express = require('express');

const cors = require('cors');

const grpc = require('@grpc/grpc-js');

const protoLoader =
  require('@grpc/proto-loader');

const { ApolloServer } =
  require('@apollo/server');

const {
  expressMiddleware
} = require('@as-integrations/express4');

const path = require('path');

const fs = require('fs');

const resolvers =
  require('./graphql/resolvers');

const app = express();

app.use(cors());

app.use(express.json());


// =====================================
// LOAD GRAPHQL SCHEMA
// =====================================

const typeDefs = fs.readFileSync(

  path.join(
    __dirname,
    './graphql/schema.gql'
  ),

  'utf8'
);


// =====================================
// CUSTOMER PROTO
// =====================================

const customerProto =
  grpc.loadPackageDefinition(

    protoLoader.loadSync(

      path.join(
        __dirname,
        './proto/customer.proto'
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
        './proto/account.proto'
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
        './proto/transaction.proto'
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
// CUSTOMER ROUTES
// =====================================


// CREATE CUSTOMER

app.post('/customers', (req, res) => {

  customerClient.CreateCustomer(

    req.body,

    (err, response) => {

      if (err) {

        console.log(err);

        return res.status(500).json(err);
      }

      res.json(response);
    }
  );
});


// GET ALL CUSTOMERS

app.get('/customers', (req, res) => {

  customerClient.GetAllCustomers(

    {},

    (err, response) => {

      if (err) {

        console.log(err);

        return res.status(500).json(err);
      }

      res.json(response);
    }
  );
});


// GET CUSTOMER

app.get('/customers/:id', (req, res) => {

  customerClient.GetCustomer(

    {
      id: parseInt(req.params.id)
    },

    (err, response) => {

      if (err) {

        console.log(err);

        return res.status(500).json(err);
      }

      res.json(response);
    }
  );
});


// UPDATE CUSTOMER

app.put('/customers/:id', (req, res) => {

  customerClient.UpdateCustomer(

    {
      id: parseInt(req.params.id),
      ...req.body
    },

    (err, response) => {

      if (err) {

        console.log(err);

        return res.status(500).json(err);
      }

      res.json(response);
    }
  );
});


// DELETE CUSTOMER

app.delete('/customers/:id', (req, res) => {

  customerClient.DeleteCustomer(

    {
      id: parseInt(req.params.id)
    },

    (err, response) => {

      if (err) {

        console.log(err);

        return res.status(500).json(err);
      }

      res.json(response);
    }
  );
});


// =====================================
// ACCOUNT ROUTES
// =====================================


// CREATE ACCOUNT

app.post('/accounts', (req, res) => {

  accountClient.CreateAccount(

    req.body,

    (err, response) => {

      if (err) {

        console.log(err);

        return res.status(500).json(err);
      }

      res.json(response);
    }
  );
});


// GET ALL ACCOUNTS

app.get('/accounts', (req, res) => {

  accountClient.GetAllAccounts(

    {},

    (err, response) => {

      if (err) {

        console.log(err);

        return res.status(500).json(err);
      }

      res.json(response);
    }
  );
});


// GET ACCOUNT

app.get('/accounts/:id', (req, res) => {

  accountClient.GetAccount(

    {
      id: parseInt(req.params.id)
    },

    (err, response) => {

      if (err) {

        console.log(err);

        return res.status(500).json(err);
      }

      res.json(response);
    }
  );
});


// UPDATE ACCOUNT

app.put('/accounts/:id', (req, res) => {

  accountClient.UpdateAccount(

    {
      id: parseInt(req.params.id),
      ...req.body
    },

    (err, response) => {

      if (err) {

        console.log(err);

        return res.status(500).json(err);
      }

      res.json(response);
    }
  );
});


// DELETE ACCOUNT

app.delete('/accounts/:id', (req, res) => {

  accountClient.DeleteAccount(

    {
      id: parseInt(req.params.id)
    },

    (err, response) => {

      if (err) {

        console.log(err);

        return res.status(500).json(err);
      }

      res.json(response);
    }
  );
});


// =====================================
// TRANSACTION ROUTES
// =====================================


// CREATE TRANSACTION

app.post('/transactions', (req, res) => {

  transactionClient.CreateTransaction(

    req.body,

    (err, response) => {

      if (err) {

        console.log(err);

        return res.status(500).json(err);
      }

      res.json(response);
    }
  );
});


// GET ALL TRANSACTIONS

app.get('/transactions', (req, res) => {

  transactionClient.GetAllTransactions(

    {},

    (err, response) => {

      if (err) {

        console.log(err);

        return res.status(500).json(err);
      }

      res.json(response);
    }
  );
});


// GET TRANSACTION

app.get('/transactions/:id', (req, res) => {

  transactionClient.GetTransaction(

    {
      id: req.params.id
    },

    (err, response) => {

      if (err) {

        console.log(err);

        return res.status(500).json(err);
      }

      res.json(response);
    }
  );
});


// =====================================
// GRAPHQL
// =====================================

async function startGraphQL() {

  const server = new ApolloServer({

    typeDefs,

    resolvers
  });

  await server.start();

  app.use(

    '/graphql',

    expressMiddleware(server)
  );
}

startGraphQL();


// =====================================
// START SERVER
// =====================================

app.listen(4000, () => {

  console.log(
    'API Gateway running on port 4000'
  );
});