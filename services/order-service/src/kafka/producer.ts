import producer from "../../../../shared/kafka/producer.js";
import TOPICS from "../../../../shared/kafka/topics.js";
import { randomUUID } from "crypto";

export async function publishOrderCreated(payload: {
  orderId: string;
  product: string;
  amount: number;
}) {
  await producer.send({
    topic: TOPICS.ORDERS_CREATED,
    messages: [
      {
        key: payload.orderId, // partitioning by orderId
        value: JSON.stringify({
          eventId: randomUUID(),
          type: "OrderCreated",
          ...payload,
          occurredAt: new Date().toISOString(),
        }),
      },
    ],
  });
}
