import { getMessages } from "../utils/getMessages.js"

export const getMemory = async (conversationId) => {
    const messages = (await getMessages(conversationId)).filter((message) => (
        message?.role === "user" || message?.role === "assistant"
    ))

    return messages.slice(-20)
}
