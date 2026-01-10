import { kafka } from "./client";

export const producer = kafka.producer({
  allowAutoTopicCreation: false,

  // VERY IMPORTANT
  idempotent: true,

  retry: {
    retries: 5,
  },
});
