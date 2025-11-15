import { Kafka } from 'kafkajs';

async function run() {
	const kafka = new Kafka({
		clientId: 'my-app',
		brokers: ['localhost:9092'],
	});

	const producer = kafka.producer();
	await producer.connect();

	await producer.send({
		topic: 'test-topic',
		messages: [{ value: 'Hello from Producer!' }],
	});

	console.log('Mensagem enviada!');
	await producer.disconnect();
}

run().catch(console.error);
