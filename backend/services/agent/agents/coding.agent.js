import { checkAgentLimit } from "../config/agentLimit.js";
import { getModel } from "../config/llmModels.js";
import { deductCredits } from "../utils/deductCredits.js";

const extractJson = (content) => {
    const text = typeof content === "string"
        ? content.trim()
        : JSON.stringify(content);
    const withoutFence = text
        .replace(/^```(?:json)?\s*/i, "")
        .replace(/\s*```$/i, "")
        .trim();
    const start = withoutFence.indexOf("{");
    const end = withoutFence.lastIndexOf("}");

    if (start === -1 || end <= start) {
        throw new Error("Coding model returned invalid JSON");
    }

    return JSON.parse(withoutFence.slice(start, end + 1));
};

const getLanguage = (fileName) => {
    const extension = fileName.split(".").pop()?.toLowerCase();
    const languages = {
        css: "css",
        html: "html",
        js: "javascript",
        jsx: "jsx",
        json: "json",
        md: "markdown",
        py: "python",
        ts: "typescript",
        tsx: "tsx",
    };

    return languages[extension] || "text";
};

const formatResponse = (generated) => {
    const files = generated.files.map((file) => {
        const fence = file.content.includes("```") ? "~~~" : "```";
        return `### ${file.name}\n\n${fence}${getLanguage(file.name)}\n${file.content}\n${fence}`;
    });

    return [
        generated.summary ? `## Overview\n\n${generated.summary}` : "",
        "## Generated Files",
        files.join("\n\n"),
    ].filter(Boolean).join("\n\n");
};

export const codingAgent = async (state) => {
    try {
        await checkAgentLimit(state.userId, "coding")
        const llm = await getModel("coding");
    const prompt = `
You are an expert software engineer. Generate or review the requested code. If the user asks to debug or explain code,
return an overview, identified problems, improvements, and corrected complete files.

Return only valid JSON with this exact shape:
{
  "summary": "short overview and, when applicable, debugging findings",
  "files": [
    {
      "name": "relative/file/path",
      "content": "complete file content"
    }
  ]
}

Rules:
- Include complete, runnable file contents.
- Use the user's requested language or framework.
- If no stack is specified, use HTML, CSS, and JavaScript.
- Keep file paths relative and safe.
- Do not use Markdown fences.
- Do not add text outside the JSON object.

User request:
${state.prompt}
`;

    const response = await llm.invoke(prompt);
    const updatedUser = await deductCredits(state.userId, "coding", state.sessionId)
    const generated = extractJson(response.content);

    if (
        !generated ||
        !Array.isArray(generated.files) ||
        generated.files.some((file) => (
            !file ||
            typeof file.name !== "string" ||
            typeof file.content !== "string"
        ))
    ) {
        throw new Error("Coding model returned an invalid file list");
    }

        return {
        ...state,
        updatedUser,
        aiResponse: formatResponse(generated),
        artifacts: {
            id: Date.now(),
            type: "Project",
            summary: typeof generated.summary === "string"
                ? generated.summary
                : "",
            files: generated.files,
            title: state.prompt
        }
        };
    } catch (error) {
        if (error.status == 429) {
            return {
                ...state,
                aiResponse: error?.data?.message
            }
        }
        throw error
    }
};
