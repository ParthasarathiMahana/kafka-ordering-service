import { z } from "zod";

/**
 * This schema defines EXACTLY what we expect
 * from the orders.created Kafka event.
 */
export const OrderCreatedSchema = z.object({
  eventId: z.string().uuid(),
  type: z.literal("OrderCreated"),
  orderId: z.string().uuid(),
  product: z.string().min(1),
  amount: z.number().int().positive(),
  occurredAt: z.string().datetime(),
});

export type OrderCreatedEvent = z.infer<typeof OrderCreatedSchema>;

/**
 * Pure business validation.
 * No Kafka. No side effects.
 */
export function validateOrder(event: OrderCreatedEvent) {
  if (event.amount <= 0) {
    return {
      valid: false,
      reason: "Amount must be greater than zero",
    };
  }

  // Add more rules later (stock check, fraud, etc.)
  return { valid: true };
}
