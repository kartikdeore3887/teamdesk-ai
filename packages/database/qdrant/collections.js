
import { qdrantClient } from "./client.js";

const COLLECTION_NAME = "teamdesk_documents";
const VECTOR_SIZE = 768;

export async function createCollection() {
  try {
    const response = await qdrantClient.getCollections();

    const collectionExists = response.collections.some(
      (collection) => collection.name === COLLECTION_NAME
    );

    if (collectionExists) {
      console.log(`${COLLECTION_NAME} already exists.`);
      return;
    }

    await qdrantClient.createCollection(COLLECTION_NAME, {
      vectors: {
        size: VECTOR_SIZE,
        distance: "Cosine",
      },
    });

    console.log(`${COLLECTION_NAME} created successfully!`);
  } catch (error) {
    console.error("Collection creation failed:", error.message);
    throw error;
  }
}
