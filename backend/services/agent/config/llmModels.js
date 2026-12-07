import dotenv from "dotenv";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatGroq } from "@langchain/groq";
import {ChatOpenRouter} from "@langchain/openrouter"

dotenv.config({ override: true });

const createModel = (model) => {
    if (process.env.LLM_PROVIDER === "groq") {
        return new ChatGroq({
            apiKey: process.env.GROQ_API_KEY,
            model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
            temperature: 0,
            maxRetries: 0,
        });
    }

    return new ChatGoogleGenerativeAI({
        apiKey: process.env.GOOGLE_API_KEY,
        model,
        temperature: 0,
        maxRetries: 0,
    });
};

const createOpenRouterModel = (model) => new ChatOpenRouter({
    apiKey: process.env.OPENROUTER_API_KEY,
    model,
    temperature: 0,
    maxTokens: 2500,
});

const models = {
    router: createModel(
        "gemini-3-flash-preview"
    ),
    chat: createModel(
       "gemini-3-flash-preview"
    ),
    search: createModel(
         "gemini-3-flash-preview"
    ),
    coding: createOpenRouterModel(
         "deepseek/deepseek-chat"
    ),
    ppt: createModel(
        "gemini-3-flash-preview"
    ),
    pdf: createModel(
        "gemini-3-flash-preview"
    ),
    vision: createModel(
        "gemini-3-flash-preview"
    ),
    imageAnalyzer: createModel(
        "gemini-3-flash-preview"
    ),
};

export const getModel = async (agent)=>{
    return models[agent] || models.chat;
}