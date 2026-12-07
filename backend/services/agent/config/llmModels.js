
import dotenv from "dotenv";
import { ChatOpenRouter } from "@langchain/openrouter";

dotenv.config({ override: true });

const createOpenRouterModel = (model) =>
    new ChatOpenRouter({
        apiKey: process.env.OPENROUTER_API_KEY,
        model,
        temperature: 0,
        maxTokens: 2500,
    });

const models = {
    router: createOpenRouterModel("openrouter/free"),
    chat: createOpenRouterModel("openrouter/free"),
    search: createOpenRouterModel("openrouter/free"),
    coding: createOpenRouterModel("openrouter/free"),
    ppt: createOpenRouterModel("openrouter/free"),
    pdf: createOpenRouterModel("openrouter/free"),
    vision: createOpenRouterModel("openrouter/free"),
    imageAnalyzer: createOpenRouterModel("openrouter/free"),
};

export const getModel = async (agent) => {
    return models[agent] || models.chat;
};
