import producer from "../../../../shared/kafka/producer";
import TOPICS from "../../../../shared/kafka/topics";

/**
 * Emit orders.validated
 */
export async function publishValidatedOrder(orderId: string) {
  await producer.send({
    topic: TOPICS.ORDERS_VALIDATED,
    messages: [
      {
        key: orderId,
        value: JSON.stringify({
          type: "OrderValidated",
          orderId,
          occurredAt: new Date().toISOString(),
        }),
      },
    ],
  });
}

/**
 * Emit orders.failed
 */
export async function publishFailedOrder(
  orderId: string,
  reason: string
) {
  await producer.send({
    topic: TOPICS.ORDERS_FAILED,
    messages: [
      {
        key: orderId,
        value: JSON.stringify({
          type: "OrderFailed",
          orderId,
          reason,
          occurredAt: new Date().toISOString(),
        }),
      },
    ],
  });
}
