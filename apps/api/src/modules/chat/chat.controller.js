
import { processMessageStream } from "./chat.service.js";

export const sendMessage = async (req, res) => {
  const { message, conversationId } = req.body;
  const { userId, tenantId } = req.user;

  // --------------------------------------------------
  // 1. Validate Request
  // --------------------------------------------------

  if (!message?.trim() || !conversationId) {
    return res.status(400).json({
      success: false,
      message: "Please send a valid message",
    });
  }

  if (!tenantId || !userId) {
    return res.status(403).json({
      success: false,
      message: "User or tenant information not found",
    });
  }

  let clientDisconnected = false;

  // Detect actual client disconnect.
  res.on("close", () => {
    if (!res.writableEnded) {
      clientDisconnected = true;
      console.log("Chat client disconnected");
    }
  });

  try {
    // --------------------------------------------------
    // 2. SSE Headers
    // --------------------------------------------------

    res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("X-Accel-Buffering", "no");

    res.flushHeaders?.();

    // --------------------------------------------------
    // 3. SSE Event Helper
    // --------------------------------------------------

    const sendEvent = (event, data) => {
      if (clientDisconnected || res.writableEnded || res.destroyed) {
        return false;
      }

      res.write(`event: ${event}\n`);
      res.write(`data: ${JSON.stringify(data)}\n\n`);

      res.flush?.();

      return true;
    };

    // --------------------------------------------------
    // 4. Start Streaming
    // --------------------------------------------------

    await processMessageStream({
      message: message.trim(),
      tenantId,
      userId,
      conversationId,

      onToken: (token) => {
        sendEvent("token", { token });
      },

      onMetadata: (metadata) => {
        sendEvent("metadata", metadata);
      },

      onSources: (sources) => {
        sendEvent("sources", { sources });
      },
    });

    // --------------------------------------------------
    // 5. Complete Streaming
    // --------------------------------------------------

    if (!clientDisconnected && !res.writableEnded) {
      sendEvent("done", {
        success: true,
      });

      res.end();
    }
  } catch (error) {
    console.error("Chat Streaming Controller Error:", error);

    if (clientDisconnected || res.destroyed || res.writableEnded) {
      return;
    }

    if (!res.headersSent) {
      return res.status(500).json({
        success: false,
        message: error.message || "Something went wrong",
      });
    }

    sendErrorEvent(error, res);
  }
};

// --------------------------------------------------
// Error Event
// --------------------------------------------------

const sendErrorEvent = (error, res) => {
  if (res.writableEnded || res.destroyed) {
    return;
  }

  res.write(
    `event: error\n` +
    `data: ${JSON.stringify({
      message: error.message || "Streaming failed",
    })}\n\n`
  );

  res.end();
};
