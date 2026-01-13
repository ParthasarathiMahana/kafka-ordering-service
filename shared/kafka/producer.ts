import { kafka } from "./client.js";

const producer = kafka.producer({
  allowAutoTopicCreation: false,

  // VERY IMPORTANT
  idempotent: true,

  retry: {
    retries: 5,
  },
});

export default producer;