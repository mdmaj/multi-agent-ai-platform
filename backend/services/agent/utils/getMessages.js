import axios from "axios"
import { getServiceBaseUrl } from "../../../shared/serviceUrl.js"

export const getMessages= async (conversationId)=>{
    const {data} = await axios.get(
        `${getServiceBaseUrl(process.env.CHAT_SERVICE, "CHAT_SERVICE")}/get-message/${conversationId}`
    )

    return Array.isArray(data) ? data : []
}