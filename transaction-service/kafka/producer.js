const { Kafka } = require('kafkajs');

const kafka = new Kafka({

  clientId: 'transaction-service',

  brokers: ['localhost:9092']
});

const producer = kafka.producer();

const connectProducer = async () => {

  await producer.connect();

  console.log("Kafka Producer Connected");
};

const sendTransactionEvent =
  async (transaction) => {

    await producer.send({

      topic: 'transaction-created',

      messages: [
        {
          value: JSON.stringify(transaction)
        }
      ]
    });

    console.log("Transaction Event Sent");
};

module.exports = {

  connectProducer,

  sendTransactionEvent
};