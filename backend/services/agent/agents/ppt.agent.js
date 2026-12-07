
import { getModel } from "../config/llmModels.js";
import { generatePpt } from "../utils/generatePpt.js";
import { getFromS3 } from "../utils/getFromS3.js";
import { uploadToS3 } from "../utils/uploadToS3.js";
import { deductCredits } from "../utils/deductCredits.js";
import { checkAgentLimit } from "../config/agentLimit.js";

const parseJsonResponse = (content) => {
    const value = Array.isArray(content)
        ? content.map((part) => typeof part === "string" ? part : part?.text || "").join("")
        : String(content || "");
    const cleaned = value
        .replace(/^```(?:json)?\s*/i, "")
        .replace(/\s*```$/i, "")
        .trim();
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    return JSON.parse(start >= 0 && end > start ? cleaned.slice(start, end + 1) : cleaned);
};

export const pptAgent = async (state) => {
    try {
        await checkAgentLimit(state.userId, "ppt")
        const llm = await getModel("ppt");
        const prompt = `You are a professional presentation designer.
        Return Only valid JSON.
        Format:
        {
        "title":"",
        "subtitle":"",
        "slides":[
        {
        "title":"",
        "points":[
        "",
        "",
        ""
        ]
        }]
        }

        Rules:
        - Generate exactly 6-7 content slides.
        - Each Slide should have 5-6 concise bullet points.
        - No markdown.
        - No Explanation.
        - No Code block.
        - Return ONLY JSON.

        Topic:
        ${state.prompt}`;

        const res = await llm.invoke(prompt);
        const data = parseJsonResponse(res.content);
        const ppt = await generatePpt(data);
        const buffer = await ppt.write({ outputType: "nodebuffer" });
        const filename = `ppts/${Date.now()}.pptx`;
        await uploadToS3(
            filename,
            buffer,
            "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        );

        const downloadUrl = await getFromS3(filename, 24 * 60 * 60);
        const updatedUser = await deductCredits(state.userId, "ppt", state.sessionId);


        return {
            ...state,
            updatedUser,
            aiResponse: `# Presentation Generated

[Download PPT](${downloadUrl})

Link expires in one day.`,
        };
    } catch (error) {
        console.error("PPT agent failed:", error);
        if(error.status ==429){
            return{
                ...state,
                aiResponse:error?.data?.message
            }
        }
        return {
            ...state,
            aiResponse: "Failed to generate the PPT. Please try again.",
        };
    }
};