import { kafka } from "./client.js";
import TOPICS from "./topics.js";

const admin = kafka.admin();

export const createTopics = async () => {
  try {
    await admin.connect();
    console.log("Admin connected, creating topics...");

    const existingTopics = await admin.listTopics();
    
    const topicsToCreate = Object.values(TOPICS)
      .filter(topic => !existingTopics.includes(topic))
      .map(topic => ({
        topic,
        numPartitions: 3,
        replicationFactor: 1,
        configEntries: [
          { name: "retention.ms", value: "604800000" }, // 7 days
          { name: "cleanup.policy", value: "delete" }
        ]
      }));

    if (topicsToCreate.length > 0) {
      await admin.createTopics({
        topics: topicsToCreate,
        waitForLeaders: true,
      });
      console.log(`Created ${topicsToCreate.length} topics:`, topicsToCreate.map(t => t.topic).join(", "));
    } else {
      console.log("All topics already exist");
    }

    await admin.disconnect();
  } catch (error) {
    console.error("Failed to create topics:", error);
    await admin.disconnect();
    throw error;
  }
};
