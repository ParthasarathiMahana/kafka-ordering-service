import { Kafka, logLevel } from "kafkajs";

export const kafka = new Kafka({
  clientId: "enterprise-kafka-platform",
  brokers: ["localhost:9092"],

  logLevel: logLevel.INFO,
  
  connectionTimeout: 10000,
  requestTimeout: 30000,
  
  retry: {
    initialRetryTime: 100,
    retries: 8
  }
});
