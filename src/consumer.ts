import { Kafka } from 'kafkajs';

async function run() {
	const kafka = new Kafka({
		clientId: 'my-app-consumer',
		brokers: ['localhost:9092'],
	});

	const consumer = kafka.consumer({ groupId: 'my-group' });

	await consumer.connect();
	await consumer.subscribe({ topic: 'test-topic', fromBeginning: true });

	console.log('Consumer rodando e ouvindo mensagens...');

	await consumer.run({
		eachMessage: async ({ topic, partition, message }) => {
			if (!message.value) {
				console.log('Mensagem recebida, mas sem valor.');
				return;
			}

			console.log(`Mensagem recebida: ${message.value.toString()}`);
		},
	});
}

run().catch(console.error);
