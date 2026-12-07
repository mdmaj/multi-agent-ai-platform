import { PLANS } from "../config/Plans.js"
import razorpay from "../config/razorpay.js"
import axios from "axios"
import { getServiceBaseUrl } from "../../../shared/serviceUrl.js"
import crypto from "node:crypto"
import Payment from "../models/payment.model.js"

const getSessionId = (req) => {
    const sessionCookie = req.headers.cookie
        ?.split(";")
        .map((cookie) => cookie.trim())
        .find((cookie) => cookie.startsWith("session="))

    return sessionCookie
        ? decodeURIComponent(sessionCookie.slice("session=".length))
        : undefined
}

export const createOrder= async (req,res)=>{
    try {
        const {plan} = req.body || {}
        const userId= req.headers['x-user-id']
        const selectedPlan = PLANS[plan]

        if(!selectedPlan || !userId){
            return res.status(400).json({message:"A valid plan and user are required"})
        }

        const amount = Number(selectedPlan.amount)
        if (!Number.isFinite(amount) || amount <= 0) {
            return res.status(400).json({message:"The selected plan has an invalid amount"})
        }

        const order = await razorpay.orders.create({
            amount:amount * 100,
            currency:"INR",
            receipt:`receipt-${Date.now()}`
        })

        await Payment.create({
            userId,
            orderId:order.id,
            amount:selectedPlan.amount,
            credits:selectedPlan.credits,
            plan:selectedPlan.id,
            currency:order.currency,
            status:"created"
        })

        return res.status(200).json({order, plan:selectedPlan})
    } catch (error) {
        console.error("Create billing order failed:", error)
        return res.status(500).json({message:"Unable to create billing order"})
    }
}

export const verifyPayment = async(req,res)=>{
    try {
        const {razorpay_order_id, razorpay_payment_id, razorpay_signature} = req.body || {}

        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
            return res.status(400).json({message:"Payment verification details are required"})
        }

        const generateSignature= crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest("hex")

        if(generateSignature !== razorpay_signature){
            return res.status(400).json({message:"Payment Verification Failed"})
        }

        const payment = await Payment.findOne({orderId: razorpay_order_id})

        if(!payment){
            return res.status(400).json({message:"Payment Not Found"})
        }

        if (payment.status === "paid") {
            const authResponse = await axios.post(`${getServiceBaseUrl(process.env.AUTH_SERVICE, "AUTH_SERVICE")}/update-plan`, {
                userId: payment.userId,
                plan: payment.plan,
                credits: payment.credits,
                sessionId: getSessionId(req),
                syncOnly: true
            })
            return res.status(200).json({
                success:true,
                user:authResponse.data?.user
            })
        }

        payment.status="paid";
        payment.paymentId= razorpay_payment_id
        await payment.save()

        const authResponse = await axios.post(`${getServiceBaseUrl(process.env.AUTH_SERVICE, "AUTH_SERVICE")}/update-plan`,{
            userId:payment.userId,
            plan:payment.plan,
            credits: payment.credits,
            sessionId: getSessionId(req)
        })

        return res.status(200).json({
            success:true,
            user:authResponse.data?.user
        })
    } catch (error) {
        return res.status(500).json({message:`Verify Payment Error ${error}`})
    }
}