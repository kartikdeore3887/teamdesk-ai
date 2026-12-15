import app from "./app.js";

import {
  initializeCollections,
  createDatabaseIndexes,
} from "../../../packages/database/mongodb.js";

import {
  createCollection,
} from "../../../packages/database/qdrant/collections.js";

const PORT = Number(process.env.PORT) || 5000;

const startServer = async () => {
  try {
    // Initialize MongoDB before accepting requests.
    await initializeCollections();
    await createDatabaseIndexes();

    // Ensure the Qdrant collection exists before document indexing or RAG.
    await createCollection();

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
