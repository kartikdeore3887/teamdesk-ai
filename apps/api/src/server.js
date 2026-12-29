import app from "./app.js";
import { createCollection } from "../../../packages/database/qdrant/collections.js";
import { recoverDeletingDocuments } from "./modules/documents/documents.service.js";

import {
  initializeCollections,
  createDatabaseIndexes,
} from "../../../packages/database/mongodb.js";

const PORT = Number(process.env.PORT) || 5000;

const startServer = async () => {
  try {
    // Initialize MongoDB before accepting requests.
    await initializeCollections();
    await createDatabaseIndexes();

    // Initialize Qdrant
    await createCollection();

    // Recover incomplete document deletions
    const recoveryResults = await recoverDeletingDocuments();

    const successfulRecoveries = recoveryResults.filter(
      (result) => result.recovered,
    ).length;

    const failedRecoveries = recoveryResults.filter(
      (result) => !result.recovered,
    ).length;

    console.log("Document recovery summary:", {
      total: recoveryResults.length,
      successful: successfulRecoveries,
      failed: failedRecoveries,
    });

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
