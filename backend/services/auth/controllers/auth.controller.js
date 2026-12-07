import { getAuth } from "firebase-admin/auth"
import {app} from "../config/firebase.js"
import User from "../models/user.model.js";
import mongoose from "mongoose";
import { getSessionModel } from "../../../shared/sessionModel.js";
import crypto from "node:crypto";

const Session = getSessionModel(mongoose)
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000

const getSessionId = (req) => {
    if (req.cookies?.session) {
        return req.cookies.session
    }

    const cookie = req.headers.cookie
        ?.split(";")
        .map((value) => value.trim())
        .find((value) => value.startsWith("session="))

    return cookie?.slice("session=".length)
}

const getSessionUser = (user) => ({
    userId: user._id,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    plan: user.plan,
    credits: user.credits,
    totalCredits: user.totalCredits,
    planExpireAt: user.planExpireAt,
})

const refreshSession = async (sessionId, user) => {
    if (!sessionId) {
        return
    }

    await Session.findOneAndUpdate(
        { sessionId },
        {
            $set: {
                user: getSessionUser(user),
                expiresAt: new Date(Date.now() + SESSION_TTL_MS),
            },
        }
    )
}

export const login = async (req,res)=>{
    let loginStage = "Firebase ID token verification"
    try {
        const {token} = req.body
        if (typeof token !== "string" || token.trim().length === 0) {
            return res.status(400).json({
                message: "A Firebase ID token is required",
            })
        }

        const decoded =await getAuth(app).verifyIdToken(token);
        const avatar = decoded.picture || decoded.photoURL || null;

        loginStage = "user lookup"
        let user = await User.findOne({
            firebaseUid:decoded.uid
        })

        if(!user){
            loginStage = "user creation"
            user = await User.create({
                firebaseUid:decoded.uid,
                name:decoded.name,
                email:decoded.email,
                avatar,
                
            })
        } else {
            loginStage = "user update"
            user.name = decoded.name
            user.email = decoded.email
            user.avatar = avatar
            await user.save()
        }

        const sessionId = crypto.randomUUID()
        loginStage = "session persistence"
        await Session.create({
            sessionId,
            user: getSessionUser(user),
            expiresAt: new Date(Date.now() + SESSION_TTL_MS),
        })

        res.cookie("session", sessionId,{
            httpOnly:true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            path: "/",
            maxAge:7*24*60*60*1000
        })
        return res.status(200).json(user)
    } catch (error) {
        console.error(`Login failed during ${loginStage}:`, error)
        const status = error?.code === "auth/id-token-expired" ||
            error?.code === "auth/invalid-id-token" ||
            error?.code === "auth/argument-error"
            ? 401
            : 500
        return res.status(status).json({
            message: status === 401
                ? "The Firebase session is invalid or expired"
                : "Unable to complete login",
        })
    }
}

export const logOut = async(req,res)=>{
    try {
        const sessionId = getSessionId(req)
        if (sessionId) {
            await Session.deleteOne({ sessionId })
        }

        res.clearCookie("session", { path: "/" })
        return res.status(200).json({message: "LogOut Successfully"})
    } catch (error) {
        return res.status(500).json({
            message:`Logout error : ${error}`
        })
    }
}

export const updateUserPayment= async (req,res)=>{
    try {
        const {plan, credits, userId, sessionId: requestSessionId, syncOnly } = req.body
        const creditAmount = Number(credits)

        if (!syncOnly && (
            typeof plan !== "string" ||
            plan.trim().length === 0 ||
            !Number.isFinite(creditAmount) ||
            creditAmount <= 0 ||
            !userId
        )) {
            return res.status(400).json({message:"A valid plan, credits, and userId are required"})
        }

        const user = await User.findById(userId)

        if(!user){
            return res.status(404).json({message:"User not Found"})
        }
        if (!syncOnly) {
            user.plan = plan
            user.credits += creditAmount
            user.totalCredits += creditAmount
            user.planExpireAt = new Date(Date.now() + 30*24*60*60*1000)
            await user.save()
        }

        await refreshSession(requestSessionId || getSessionId(req), user)

        return res.status(200).json({success:true, user})
    } catch (error) {
        console.error("Update user payment failed:", error)
        return res.status(500).json({message:"Unable to update user payment"})
    }
}


export const deductCredits =async (req,res)=>{
    try {
        const {userId, agent, sessionId: requestSessionId}= req.body

        const COST ={
            chat :1,
            search:5,
            coding:10,
            pdf:10,
            ppt:10,
            vision:10
        }

        const user = await User.findById(userId)

        if(!user){
            return res.status(400).json({message:"User not found"})
        }
        const requireCredits = COST[agent] ||1
        if(user.credits < requireCredits){
            return res.status(400).json({message:"Not enough credits"})
        }
        user.credits -= requireCredits
        await user.save()

        const sessionId = requestSessionId || getSessionId(req)
        await refreshSession(sessionId, user)

        return res.status(200).json({success:true, user})
    } catch (error) {
        return res.status(500).json({message:`Deduct Credits Error ${error}`})
        
    }
}