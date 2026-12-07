import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { getModel } from "../config/llmModels.js";
import fs from "fs/promises";
import { deductCredits } from "../utils/deductCredits.js";
import { checkAgentLimit } from "../config/agentLimit.js";

export const imageAnalyzer = async (state) => {
  try {

    await checkAgentLimit(state.userId, "imageAnalyzer")
    const llm = await getModel("imageAnalyzer");
    const imageBuffer = await fs.readFile(state.file.path);
    const base64image = imageBuffer.toString("base64");

    const messages = [
      new SystemMessage(
        `You are Multi AI image analyzer agent.
                Rules:
                - Analyze only the uploaded image.
                - Answer the user's questions accurately.
                - If Charts or labels exist, explain them.
                - If Something is Unclear say so,
                - Use Markdown when helpful.
                - Do not Hallucinate.
                `,
      ),
      new HumanMessage({
        content: [
            { 
                type: "text", 
                text: state.prompt || "Analyze the Image" 
            },
            {
                type:"image_url",
                "image_url":{
                    url:`data:${state.file.mimetype};base64,${base64image}`
                }
            }
        ],
      }),
    ];

    const response = await llm.invoke(messages)
    await deductCredits(state.userId, "vision", state.sessionId)
    return{
        ...state,
        aiResponse:response.content
    }
  } catch (error) {
    if (error.status == 429) {
      return {
        ...state,
        aiResponse: error?.data?.message
      }
    }
    console.error("Image analyzer failed:", error);
    return{
        ...state,
        aiResponse:"Failed to analyze file"
    }

  }finally{
    if (state.file?.path) {
      try {
        await fs.unlink(state.file.path);
      } catch (error) {
        if (error.code !== "ENOENT") {
          console.error("Failed to remove uploaded image:", error);
        }
      }
    }
  }
};
