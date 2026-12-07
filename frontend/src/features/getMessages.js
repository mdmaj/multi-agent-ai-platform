import api from "../../utils/axios";


async function getMessages(conversationId){
    try {
        const {data} = await api.get(
            `/api/chat/get-message/${conversationId}`
        )
        return data
    } catch (error) {
        console.log(error)
        return []
    }
}

export default getMessages