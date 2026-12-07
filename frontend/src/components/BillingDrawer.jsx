import { Crown, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useDispatch, useSelector } from "react-redux";
import { createOrder } from "../features/createOrder";
import { verifyPayment } from "../features/verifyPayment";
import { setUserdata } from "../redux/userSlice.js";

const BillingDrawer = ({ open, onClose }) => {
    const dispatch = useDispatch();
    const userData = useSelector((state) => state.user?.userData);
    const credits = Math.max(0, Number(userData?.credits) || 0);
    const totalCredits = Math.max(1, Number(userData?.totalCredits) || 100);
    const creditPercentage = Math.min(100, (credits / totalCredits) * 100);

    const handleUpgrade = async (plan)=>{
        try {
            const data = await createOrder(plan)
            const options ={
                key: import.meta.env.VITE_RAZORPAY_KEY_ID,
                amount:data.order.amount,
                currency:data.order.currency,
                name:"Multi AI Agent",
                description:`${data.plan.name} Plan`,
                order_id:data.order.id,
                handler : async(response)=>{
                    try {
                        const verification = await verifyPayment(response)
                        if (!verification?.success) {
                            throw new Error("Payment verification failed")
                        }
                        if (verification.user) {
                            dispatch(setUserdata(verification.user))
                        }
                        onClose()
                    } catch (error) {
                        console.error("Payment verification failed:", error)
                    }
                },
                theme:{
                    color:"#4F46E5"
                }
            }
            if (typeof window.Razorpay !== "function") {
                throw new Error("Razorpay Checkout SDK is not loaded")
            }

            const checkout = new window.Razorpay(options)
            if (typeof checkout.open !== "function") {
                throw new Error("Razorpay Checkout SDK is unavailable")
            }

            checkout.open()
        } catch (error) {
            console.error("Unable to open Razorpay checkout:", error)
        }
    }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-40"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Billing and credits"
            className="fixed right-0 left-auto top-0 z-50 h-screen w-[380px] bg-[#0f1117] border-l border-white/10 shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between p-5 border-b border-white/10">
              <div>
                <div className="text-white text-lg font-semibold">Billing</div>
                <div className="text-slate-400 text-sm">Plans & Credits</div>
              </div>
              <button
                onClick={onClose}
                type="button"
                aria-label="Close billing drawer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center"
              >
                <X />
              </button>
            </div>

            <div className="p-5">
                <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-slate-400 text-sm">Current Plan</p>
                            <h3 className="text-white text-xl font-bold">{userData?.plan || "free"}</h3>
                        </div>
                        <Crown className="text-yellow-400" />
                    </div>

                    <div className="mt-5">
                        <div className="flex justify-between text-xs text-slate-400 mb-2">
                            <span>Credits </span>
                            <span>{credits}/{totalCredits}</span>
                        </div>

                        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                            <div className="h-full bg-indigo-500 transition-all duration-500" 
                            style={{ 
                                width: `${creditPercentage}%`
                             }}
                            />

                        </div>
                    </div>
                </div>
            </div>

            <div className="px-5 flex-1 overflow-auto space-y-4">
                <div className="rounded-xl border border-white/10 p-4">
                    <h3 className="text-white font-semibold">Starter Plan</h3>
                    <p className="text-indigo-400 text-2xl font-bold mt-2">Rs. 199</p>
                    <p className="text-slate-400 text-sm mt-1">500 Credits</p>
                    <button 
                    onClick={()=>handleUpgrade("starter")}
                    className="mt-4 w-full rounded-lg bg-indigo-600 hover:bg-indigo-700 py-2 text-white">Upgrade</button>
                </div>
            </div>

            <div className="px-5 flex-1 overflow-auto space-y-4">
                <div className="rounded-xl border border-white/10 p-4">
                    <h3 className="text-white font-semibold">Pro Plan</h3>
                    <p className="text-indigo-400 text-2xl font-bold mt-2">Rs. 499</p>
                    <p className="text-slate-400 text-sm mt-1">1500 Credits</p>
                    <button 
                    onClick={()=>handleUpgrade("pro")}
                    className="mt-4 w-full rounded-lg bg-indigo-600 hover:bg-indigo-700 py-2 text-white">Upgrade</button>
                </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default BillingDrawer;
