import { Kafka } from 'kafkajs';

const kafka = new Kafka({
  clientId: 'test-client',
  brokers: ['localhost:9092'],
  logLevel: 2, // DEBUG
});

const admin = kafka.admin();

try {
  console.log('Connecting to Kafka...');
  await admin.connect();
  console.log('Connected! Getting cluster info...');
  
  const cluster = await admin.describeCluster();
  console.log('Cluster info:', JSON.stringify(cluster, null, 2));
  
  await admin.disconnect();
  console.log('Test successful!');
} catch (error) {
  console.error('Test failed:', error);
  process.exit(1);
}
