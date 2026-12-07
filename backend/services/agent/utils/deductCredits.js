import axios from "axios"
import { getServiceBaseUrl } from "../../../shared/serviceUrl.js"


export const deductCredits = async (userId, agent, sessionId)=>{
    try {
        const { data } = await axios.post(`${getServiceBaseUrl(process.env.AUTH_SERVICE, "AUTH_SERVICE")}/deduct-credits`, {
            userId,
            agent,
            sessionId
        })
        return data.user
    } catch (error) {
        console.error(`Unable to deduct credits for ${agent}:`, error.response?.data || error.message)
        throw error
    }
}