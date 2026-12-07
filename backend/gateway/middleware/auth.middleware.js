import mongoose from "mongoose"
import { getSessionModel } from "../../shared/sessionModel.js"

const Session = getSessionModel(mongoose)

const protect = async(req,res,next)=>{
    try {
        const sessionId = req.cookies?.session
        if(!sessionId){
            return res.status(401).json({message:"Unauthorized"})
        }
        const session = await Session.findOne({
            sessionId,
            expiresAt: { $gt: new Date() },
        }).lean()
        if(!session?.user){
            return res.status(401).json({message:"Session Expired"})
        }
        req.user=session.user
        next()
    } catch (error) {
        console.error("Session lookup failed:", error.message)
        return res.status(503).json({message:"Session service unavailable"})
    }
}

export default protect