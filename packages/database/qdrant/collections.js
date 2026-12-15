
import { qdrantClient } from "./client.js";

const COLLECTION_NAME = "teamdesk_documents";
const VECTOR_SIZE = 768;

export async function createCollection() {
  try {
    // Step 1: Get existing collections
    const response = await qdrantClient.getCollections();

    // Step 2: Check collection exists
    const collectionExists = response.collections.some(
      (collection) => collection.name === COLLECTION_NAME
    );

    if (collectionExists) {
      console.log(`${COLLECTION_NAME} already exists.`);
      return;
    }

    // Step 3: Create collection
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
