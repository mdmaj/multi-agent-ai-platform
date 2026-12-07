import { getModel } from "../config/llmModels.js";
import axios from "axios";
import { uploadToS3 } from "../utils/uploadToS3.js";
import { getFromS3 } from "../utils/getFromS3.js";
import { deductCredits } from "../utils/deductCredits.js";
import { checkAgentLimit } from "../config/agentLimit.js";

export const visionAgent = async (state) => {
    let prompt = state.prompt;

    try {
        await checkAgentLimit(state.userId, "vision")

        try {
            const llm = await getModel("vision");
            const res = await llm.invoke(`
        You are an elite AI image prompt Engineer,

        Convert the user request into a highly detailed Image generation prompt.
        Requirements:
        - Cinematic Lightning
        - Professional Composition
        - High Detail
        - Beautiful Color Palette
        - Sharp Focus
        - 8k quality
        - Photorealistic
        - Depth of Field
        - Professional photography
        - Stunning Visuals

        Return only the Image Prompt.

        User Request:
        ${state.prompt}

        `);

            const generatedPrompt = typeof res.content === "string"
                ? res.content.trim()
                : String(res.content).trim();
            if (generatedPrompt) {
                prompt = generatedPrompt;
            }
        } catch (error) {
            console.error("Vision prompt enhancement failed; using the original prompt:", error);
        }

        const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}`;

        const imageRes = await axios.get(imageUrl, {
            responseType: "arraybuffer",
            timeout: 120000,
            validateStatus: (status) => status >= 200 && status < 300,
        });
        const contentType = imageRes.headers["content-type"] || "image/png";
        if (!contentType.startsWith("image/")) {
            throw new Error("Image provider returned a non-image response");
        }

        let downloadUrl = imageUrl;
        try {
            const buffer = Buffer.from(imageRes.data);
            const extension = contentType.split("/")[1]?.split(";")[0] || "png";
            const filename = `images/${Date.now()}.${extension}`;
            await uploadToS3(filename, buffer, contentType);
            downloadUrl = await getFromS3(filename, 24 * 60 * 60);
        } catch (error) {
            console.error("S3 image storage failed; returning provider URL:", error);
        }

        const updatedUser = await deductCredits(state.userId, "vision", state.sessionId);

        return {
            ...state,
            updatedUser,
            aiResponse: "Generated image:",
            images: [downloadUrl],
        };
    } catch (error) {
        if (error.status == 429) {
            return {
                ...state,
                aiResponse: error?.data?.message,
                images: [],
            }
        }
        console.error("Vision agent failed:", error);
        return {
            ...state,
            aiResponse: "Image generation failed. Please try again.",
            images: [],
        };
    }
};