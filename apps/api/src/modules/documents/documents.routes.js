import express from "express";
import { authenticate } from "../../middleware/auth.middleware.js";
import { upload } from "./documents.middleware.js";
import { uploadDocument, removeDocument } from "./documents.controller.js";

const router = express.Router();

router.post(
  "/",
  authenticate,
  upload.single("file"),
  uploadDocument
);

router.delete(
  "/:documentId",
  authenticate,
  removeDocument
);

export default router;