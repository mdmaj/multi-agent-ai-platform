import { useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../../utils/firebase";
import api from "../../utils/axios";
import getCurrentUser from "../features/getCurrentUser.js";
import { FcGoogle } from "react-icons/fc";
import { useDispatch, useSelector } from "react-redux";
import { setUserdata } from "../redux/userSlice.js";
import SideBar from "../components/SideBar.jsx";
import ChatArea from "../components/ChatArea.jsx";
import Artifact from "../components/Artifact.jsx";

const Home = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);
  const dispatch = useDispatch();

  const {userData} = useSelector(state=>state.user);
  console.log(userData)

  const handleLogin = async (token) => {
    try {
      const { data } = await api.post("/api/auth/login", { token });
      dispatch(setUserdata(data))
      return data;
    } catch (error) {
      console.error("Backend Login Error:", error);
      throw error;
    }
  };

  const googleLogin = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await signInWithPopup(auth, googleProvider);

      const token = await result.user.getIdToken();

      await handleLogin(token);
      const currentUser = await getCurrentUser();
      setUser(currentUser);

      console.log("Current user:", currentUser);
    } catch (error) {
      console.error("Google Login Error:", error);

      setError(
        error.response?.data?.message ||
        error.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-[#0d0f14] text-white relative">

      {/* Background Effects */}
      <div className="absolute top-[-100px] left-[-100px] w-80 h-80 bg-blue-600/10 rounded-full blur-[100px]" />

      <div className="absolute bottom-[-100px] right-[-100px] w-80 h-80 bg-purple-600/10 rounded-full blur-[100px]" />

      {userData ? (
        <div className="relative z-10 flex h-full min-h-0 w-full">
          <SideBar />
          <main className="flex min-h-0 min-w-0 flex-1">
            <ChatArea />
            <Artifact />
          </main>
        </div>
      ) : (
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-[400px] bg-[#13151c] border border-white/[0.08] rounded-2xl p-7 sm:p-9 shadow-2xl">

        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-8">

          <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-blue-500/10 border border-blue-500/20">
            <span className="text-2xl font-bold text-blue-400">M</span>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-semibold text-slate-100 tracking-tight">
              Welcome to Multi-Agent Platform
            </h2>

            <p className="text-sm text-slate-400 leading-relaxed">
              Sign in to continue and explore your AI-powered workspace.
            </p>
          </div>
        </div>

        {/* Google Login */}
        <button
          onClick={googleLogin}
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl text-sm font-semibold text-gray-900 bg-white hover:bg-gray-200 active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <FcGoogle size={20} />

          {loading ? "Signing in..." : "Continue with Google"}
        </button>

        {/* Error Message */}
        {error && (
          <p className="mt-4 text-xs text-red-400 text-center">
            {error}
          </p>
        )}

        {/* Footer */}
        <div className="mt-7 pt-5 border-t border-white/[0.06]">
          <p className="text-xs text-center text-slate-500">
            Secure authentication powered by Firebase
          </p>
          {user && (
            <p className="mt-2 text-xs text-center text-slate-400">
              Signed in as {user.email}
            </p>
          )}
        </div>

        </div>
      </div>
      )}
    </div>
  );
};

export default Home;
