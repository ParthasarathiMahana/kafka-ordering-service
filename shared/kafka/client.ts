import { Kafka, logLevel } from "kafkajs";

export const kafka = new Kafka({
  clientId: "enterprise-kafka-platform",
  brokers: ["localhost:9092"],

  logLevel: logLevel.INFO,
});
