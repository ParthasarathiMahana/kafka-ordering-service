import { createApp } from "./app.js";
import { connectProducer } from "../../../shared/kafka/producerLifecycle.js";
import { createTopics } from "../../../shared/kafka/admin.js";

const PORT = Number(process.env.PORT) || 4001;

async function start() {
  // Create topics if they don't exist
  await createTopics();
  
  // Fail fast if Kafka is unavailable
  await connectProducer();

  const app = createApp();
  app.listen(PORT, () => {
    console.log(`Order service listening on port ${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start order service", err);
  process.exit(1);
});
