import { getModel } from "../config/llmModels.js"

const supportedAgents = new Set(["chat", "search", "coding", "ppt", "pdf", "vision"]);

const explicitIntent = (prompt) => {
    const normalized = String(prompt || "").toLowerCase();
    if (/\b(ppt|powerpoint|presentation|slides?)\b/.test(normalized)) return "ppt";
    if (/\b(pdf|document|report)\b/.test(normalized)) return "pdf";
    if (/\b(image|picture|photo|illustration|logo|draw|generate art)\b/.test(normalized)) return "vision";
    if (/\b(search|latest|news|recent|current|today|look up|find online|internet)\b/.test(normalized)) return "search";
    if (/\b(code|coding|debug|program|function|api|build an app)\b/.test(normalized)) return "coding";
    return null;
};

export const router=async (state)=>{
    const requestedAgent = String(state.agent || "").toLowerCase();
    const fileType = state.file?.mimetype || "";

    if (fileType === "application/pdf") {
        return {
            ...state,
            agent:"pdfRag"
        }
    }

    if (fileType.startsWith("image/")) {
        return {
            ...state,
            agent:"imageAnalyzer"
        }
    }

    if (requestedAgent !== "auto" && supportedAgents.has(requestedAgent)) {
        return {
            ...state,
            agent: requestedAgent,
        }
    }

    const intent = explicitIntent(state.prompt);
    if (intent) {
        return {
            ...state,
            agent: intent,
        };
    }

    const llm =await getModel("router")
    const prompt =` You are an agent router,

    Available agents:
    - chat
    - search
    - coding
    - ppt
    - pdf 
    - vision

    Rules: 

    chat:
    General Conversation,
    explanation,
    learning,
    questions,

    search:
    Current Events,
    latest information,
    news,
    recent development,
    internet lookup,

    coding:
    General code,
    debug code,
    build projects,
    architecture,
    api design,

    pdf:
    Question about generate PDFs
    or ppt Context

    ppt:
    Question about generate ppts
    or ppt context

    vision:
    Generate Image
    Create Image

    Return ONLY one word:

    chat
    search
    coding
    pdf
    ppt
    vision


    User Query:
    ${state.prompt}
    `

    const response = await llm.invoke(prompt)
    const selectedAgent = String(response.content)
        .trim()
        .toLowerCase()
        .match(/\b(chat|search|coding|pdf|ppt|vision)\b/)?.[0] || "chat"

    return {
        ...state,
        agent: selectedAgent,
    }
}