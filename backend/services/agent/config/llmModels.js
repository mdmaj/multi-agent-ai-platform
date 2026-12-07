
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
    router: createOpenRouterModel("deepseek/deepseek-chat"),
    chat: createOpenRouterModel("deepseek/deepseek-chat"),
    search: createOpenRouterModel("deepseek/deepseek-chat"),
    coding: createOpenRouterModel("deepseek/deepseek-chat"),
    ppt: createOpenRouterModel("deepseek/deepseek-chat"),
    pdf: createOpenRouterModel("deepseek/deepseek-chat"),
    vision: createOpenRouterModel("deepseek/deepseek-chat"),
    imageAnalyzer: createOpenRouterModel("deepseek/deepseek-chat"),
};

export const getModel = async (agent) => {
    return models[agent] || models.chat;
};
