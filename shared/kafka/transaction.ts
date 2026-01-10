import { producer } from "./producer";

export const runInTransaction = async (
  fn: (transaction: any) => Promise<void>
) => {
  const transaction = await producer.transaction();

  try {
    await fn(transaction);
    await transaction.commit();
  } catch (error) {
    await transaction.abort();
    throw error;
  }
};
