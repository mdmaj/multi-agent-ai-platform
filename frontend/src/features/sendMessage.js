import api from "../../utils/axios";


async function sendMessage(payload){
    try {
        const config = payload instanceof FormData
            ? { headers: { "Content-Type": "multipart/form-data" } }
            : undefined
        const {data} = await api.post("/api/agent/chat", payload, config)
        return data
    } catch (error) {
        console.error("Send message error:", error)
        throw error
    }
}

export default sendMessage