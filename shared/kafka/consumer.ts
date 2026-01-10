import { kafka } from "./client";

export const createConsumer = (groupId: string) => {
  return kafka.consumer({
    groupId,
    allowAutoTopicCreation: false,
  });
};
