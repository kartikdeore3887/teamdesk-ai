import {
  getUserMemories,
  updateMemory,
  archiveMemory,
} from "../../../../../packages/database/repositories/memory.repository.js";

export const getMemories = async (req, res) => {
  try {
    const { tenantId, userId } = req.user;

    const memories = await getUserMemories({
      tenantId,
      userId,
    });

    // Remove internal embedding data before sending response
    const safeMemories = memories.map((memory) => ({
      id: memory._id.toString(),
      memoryType: memory.memoryType,
      content: memory.content,
      metadata: memory.metadata,
      status: memory.status,
      createdAt: memory.createdAt,
      updatedAt: memory.updatedAt,
    }));
    
    return res.status(200).json({
      success: true,
      message: "Memories retrieved successfully",
      memories: safeMemories,
    });
  } catch (error) {
    console.error("Get Memories Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to retrieve memories",
    });
  }
};

export const updateMemoryController = async (req, res) => {
  try {
    const { tenantId, userId } = req.user;
    const { id } = req.params;
    const { memoryType, content, metadata = {} } = req.body;

    if (
      typeof memoryType !== "string" ||
      !memoryType.trim() ||
      typeof content !== "string" ||
      !content.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid memory type and content are required",
      });
    }

    if (
      metadata === null ||
      typeof metadata !== "object" ||
      Array.isArray(metadata)
    ) {
      return res.status(400).json({
        success: false,
        message: "Metadata must be a valid object",
      });
    }

    const result = await updateMemory({
      tenantId,
      userId,
      memoryId: id,
      memoryType,
      content,
      metadata,
    });

    return res.status(200).json({
      success: true,
      message: result.unchanged
        ? "Memory is unchanged"
        : "Memory updated successfully",
      result,
    });
  } catch (error) {
    console.error("Update Memory Error:", error);
    const statusCode =
      error.message === "Invalid Memory ID" ||
      error.message ===
        "Tenant ID, User ID, Memory ID, MemoryType and content are required." ||
      error.message === "Valid memory type is required." ||
      error.message === "Memory content is required."
        ? 400
        : error.message === "Memory not found or access denied."
          ? 404
          : 500;

    return res.status(statusCode).json({
      success: false,
      message: error.message || "Unable to update memory",
    });
  }
};

export const deleteMemoryController = async (req, res) => {
  try {
    const { tenantId, userId } = req.user;
    const { id } = req.params;

    const result = await archiveMemory({
      tenantId,
      userId,
      memoryId: id,
    });

    if (!result.success) {
      return res.status(404).json({
        success: false,
        message: "Memory not found or access denied",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Memory archived successfully",
    });
  } catch (error) {
    console.error("Archive Memory Error:", error);

    const statusCode =
      error.message === "Invalid Memory ID" ||
      error.message === "Tenant ID, User ID and Memory ID are required."
        ? 400
        : 500;

    return res.status(statusCode).json({
      success: false,
      message: error.message || "Unable to archive memory",
    });
  }
};
