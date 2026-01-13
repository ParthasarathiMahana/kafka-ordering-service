import { createConsumer } from "../../../../shared/kafka/consumer";
import TOPICS from "../../../../shared/kafka/topics";
import {
  OrderCreatedSchema,
  validateOrder,
} from "../handlers/handle-order-created";
import {
  publishValidatedOrder,
  publishFailedOrder,
} from "./producer";

export async function startConsumer() {
  const consumer = createConsumer("order-validator-group");

  await consumer.connect();
  await consumer.subscribe({
    topic: TOPICS.ORDERS_CREATED,
    fromBeginning: false,
  });

  await consumer.run({
    autoCommit: false, // IMPORTANT
    eachMessage: async ({ topic, partition, message }) => {
      if (!message.value) return;

      const event = OrderCreatedSchema.parse(
        JSON.parse(message.value.toString())
      );

      const result = validateOrder(event);

      if (result.valid) {
        await publishValidatedOrder(event.orderId);
      } else {
        await publishFailedOrder(event.orderId, result.reason!);
      }

      // Commit offset ONLY after success
      await consumer.commitOffsets([
        {
          topic,
          partition,
          offset: (Number(message.offset) + 1).toString(),
        },
      ]);
    },
  });
}
