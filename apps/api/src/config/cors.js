import cors from "cors";

export const corsMiddleware = cors({
  origin: "http://localhost:5174",
  credentials: true,
});