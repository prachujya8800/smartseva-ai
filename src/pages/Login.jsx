import { auth } from "../firebase";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";

export default function Login() {
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();

      await signInWithPopup(auth, provider);

      alert("Login Successful!");

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-sky-50 to-indigo-100 flex items-center justify-center px-6">
      <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-md text-center">

        {/* Logo */}
        <div className="text-6xl mb-4">
          🚀
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-blue-600 mb-2">
          SmartSeva AI
        </h1>

        <p className="text-gray-600 mb-8">
          AI-Powered Civic Issue Reporting System
        </p>

        {/* Google Button */}
        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 bg-white border border-gray-300 hover:bg-gray-100 text-gray-700 font-semibold py-3 rounded-xl shadow-md transition duration-300"
        >
          <FcGoogle size={28} />
          Sign in with Google
        </button>

        {/* Divider */}
        <div className="my-8 border-t border-gray-200"></div>

        {/* Features */}
        <div className="text-left space-y-4">

          <div className="flex items-center gap-3">
            <span className="text-2xl">🤖</span>
            <span>AI-powered issue categorization</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl">📍</span>
            <span>Live GPS location tracking</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl">📷</span>
            <span>Upload issue images</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl">📊</span>
            <span>Track complaints in real time</span>
          </div>

        </div>

        {/* Footer */}
        <p className="text-sm text-gray-500 mt-8">
          © 2026 SmartSeva AI
        </p>

      </div>
    </div>
  );
}