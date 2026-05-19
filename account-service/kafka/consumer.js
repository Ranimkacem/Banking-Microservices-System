const { Kafka } = require('kafkajs');

const { Account } =
  require('../models/Account');

const kafka = new Kafka({

  clientId: 'account-service',

  brokers: ['localhost:9092']
});

const consumer = kafka.consumer({

  groupId: 'account-group'
});

const runConsumer = async () => {

  await consumer.connect();

  console.log("Kafka Consumer Connected");

  await consumer.subscribe({

    topic: 'transaction-created',

    fromBeginning: true
  });

  await consumer.run({

    eachMessage: async ({ message }) => {

      try {

        const data =
          JSON.parse(
            message.value.toString()
          );

        console.log(
          "Transaction Received:",
          data
        );

        const account =
          await Account.findByPk(
            data.accountId
          );

        if (!account) {

          console.log(
            "Account not found"
          );

          return;
        }

        // DEPOSIT

        if (data.type === 'deposit') {

          account.balance += data.amount;
        }

        // WITHDRAWAL

        else if (
          data.type === 'withdrawal'
        ) {

          account.balance -= data.amount;
        }

        await account.save();

        console.log(
          "Balance Updated:",
          account.balance
        );

      } catch (error) {

        console.log(error);
      }
    }
  });

};

module.exports = runConsumer;