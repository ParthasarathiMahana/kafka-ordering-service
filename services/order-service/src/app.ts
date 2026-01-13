import express from "express";
import ordersRoutes from "./api/orders.routes.js";

export function createApp() {
  const app = express();
  app.use(express.json());
  app.use(ordersRoutes);
  return app;
}
