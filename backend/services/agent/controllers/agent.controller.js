import axios from "axios";
import { graph } from "../graph/graph.js";
import { getServiceBaseUrl } from "../../../shared/serviceUrl.js";

const getSessionId = (req) => {
  const sessionCookie = req.headers.cookie
    ?.split(";")
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith("session="));

  return sessionCookie
    ? decodeURIComponent(sessionCookie.slice("session=".length))
    : undefined;
};

export const agent = async (req, res, next) => {
  try {
    const { prompt, conversationId, agent } = req.body;
    const file = req.file;
    const userId = req.headers["x-user-id"];
    const sessionId = getSessionId(req);

    // Temporary debugging log
    console.log("Agent validation check:", {
      hasPrompt: typeof prompt === "string" && prompt.trim().length > 0,
      hasConversationId: Boolean(conversationId),
      hasUserId: Boolean(userId),
    });

    if (
      typeof prompt !== "string" ||
      prompt.trim().length === 0 ||
      !conversationId ||
      !userId
    ) {
      return res.status(400).json({
        message: "A prompt and conversationId are required",
      });
    }

    await axios.post(
      `${getServiceBaseUrl(process.env.CHAT_SERVICE, "CHAT_SERVICE")}/save-message`,
      {
        conversationId,
        role: "user",
        content: prompt,
      },
    );

    const result = await graph.invoke({
      prompt,
      conversationId,
      agent,
      userId,
      sessionId,
      file,
    });

    const response = result.aiResponse;

    if (typeof response !== "string" || response.trim().length === 0) {
      throw new Error("Agent returned an empty response");
    }

    try {
      await axios.post(
        `${getServiceBaseUrl(process.env.CHAT_SERVICE, "CHAT_SERVICE")}/save-message`,
        {
          conversationId,
          role: "assistant",
          content: result.aiResponse,
          images: result.images,
          artifacts: result.artifacts,
        },
      );
    } catch (error) {
      throw new Error(
        `Chat service unavailable while saving response: ${
          error.code || error.message
        }`,
      );
    }

    return res.status(200).json({
      answer: response,
      user: result.updatedUser || null,
      images: Array.isArray(result.images) ? result.images : [],
      artifacts: result.artifacts || null,
    });
  } catch (error) {
    console.error("Agent request failed:", error.response?.data || error);
    next(error);
  }
};
