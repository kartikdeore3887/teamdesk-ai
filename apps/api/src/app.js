import express from "express";
import { corsMiddleware } from "./config/cors.js";

import  router  from "./routes/index.js";

const app = express();
app.use(corsMiddleware);
app.use(express.json());


app.use("/api/v1", router);
// app.use("/api/v1")



export default app;
