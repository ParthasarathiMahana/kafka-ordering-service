import producer from "./producer.js";

export const connectProducer = async () => {
  await producer.connect();
  console.log("Kafka Producer connected");
};

export const disconnectProducer = async () => {
  await producer.disconnect();
  console.log("Kafka Producer disconnected");
};
