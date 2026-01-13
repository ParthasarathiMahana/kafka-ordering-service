import { Router } from "express";
import { prisma } from "../../lib/prisma.js";
import { publishOrderCreated } from "../kafka/producer.js";
import { randomUUID } from "crypto";

const router = Router();

router.post("/orders", async (req, res) => {
  const { product, amount } = req.body;

  if (!product || typeof amount !== "number" || amount <= 0) {
    return res.status(400).json({ message: "Invalid input" });
  }

  const orderId = randomUUID();

  // 1) Persist order
  const order = await prisma.order.create({
    data: {
      id: orderId,
      product,
      amount,
      status: "CREATED",
    },
  });

  // 2) Publish Kafka event
  await publishOrderCreated({
    orderId: order.id,
    product: order.product,
    amount: order.amount,
  });

  return res.status(201).json({
    orderId: order.id,
    status: order.status,
  });
});

export default router;
