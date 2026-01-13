import { connectProducer } from "../../../shared/kafka/producerLifecycle";
import { startConsumer } from "./kafka/consumer.js";

async function start() {
  // Needed because this service also PRODUCES events
  await connectProducer();

  await startConsumer();
  console.log("Order Validator Service is running");
}

start().catch((err) => {
  console.error("Order Validator failed to start", err);
  process.exit(1);
});
