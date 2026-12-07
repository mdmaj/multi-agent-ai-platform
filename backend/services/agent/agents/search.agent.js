import { checkAgentLimit } from "../config/agentLimit.js"
import { searchTool } from "../config/tavily.js"
import { deductCredits } from "../utils/deductCredits.js"

export const searchAgent = async (params)=>{

    try {
        await checkAgentLimit(params.userId, "search")
        const results = await searchTool.invoke({
            query: params.prompt,
            includeImages: true,
        })
        const payload = typeof results === "string"
            ? JSON.parse(results)
            : results
        const images = Array.isArray(payload?.images)
            ? payload.images.filter((image) => typeof image === "string")
            : []

        const updatedUser = await deductCredits(params.userId, "search", params.sessionId)

        return {
            ...params,
            updatedUser,
            searchResults: payload,
            images,
        }
    } catch (error) {
        if (error.status == 429) {
            return {
                ...params,
                aiResponse: error?.data?.message,
                searchResults: [],
                images: [],
            }
        }
        console.error("Search agent failed:", error)
        return {
            ...params,
            searchResults: [],
            images: [],
        }
    }
}