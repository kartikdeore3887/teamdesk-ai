import app from "./app.js";

import {
  initializeCollections,
  createDatabaseIndexes,
} from "../../../packages/database/mongodb.js";

const PORT = 5000;


const startServer = async () => {
  try {
    await initializeCollections();

    await createDatabaseIndexes();

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error(`Server startup failed:`, error.message);
    process.exit(1);
  }
};

startServer();
