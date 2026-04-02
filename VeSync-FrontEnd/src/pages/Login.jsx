import { useNavigate, Link, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { loginUser } from "../store/authSlice";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (userData) => {
    try {
      await dispatch(loginUser(userData)).unwrap();
      toast.success("Welcome back to VeSync!");
      navigate("/home");
    } catch (e) {
      toast.error(e.message || "Log In Failed");
    }
  };

  return (
    <div key={location.pathname} className="flex min-h-screen bg-white">
      <div className="hidden lg:flex items-center justify-center flex-1 bg-gray-50 border-r border-gray-100 animate-fade-slide-in">
        <div className="w-full max-w-md p-8 flex justify-center items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 500 500"
            className="w-full h-auto drop-shadow-xl"
          >
            {/* Background Accent Circles */}
            <circle cx="250" cy="250" r="170" fill="#f0f9ff" />
            <circle cx="250" cy="250" r="120" fill="#e0f2fe" />

            {/* Floating Connection Node 1 */}
            <circle cx="140" cy="160" r="14" fill="#1e293b" className="animate-pulse" />
            <circle cx="140" cy="160" r="5" fill="#3b82f6" />

            {/* Center Device (Smartphone) */}
            <rect x="195" y="110" width="110" height="230" rx="18" fill="#1e293b" />
            <rect x="202" y="120" width="96" height="210" rx="12" fill="#ffffff" />

            {/* Device UI Details */}
            <rect x="235" y="130" width="30" height="4" rx="2" fill="#cbd5e1" />
            <rect x="215" y="150" width="50" height="22" rx="8" fill="#3b82f6" />
            <rect x="250" y="180" width="40" height="22" rx="8" fill="#e2e8f0" />
            <rect x="225" y="210" width="60" height="22" rx="8" fill="#3b82f6" />
            <rect x="215" y="290" width="70" height="24" rx="12" fill="#f1f5f9" />

            {/* Left Floating Chat Bubble (White) */}
            <g transform="translate(60, 220)">
              <path
                d="M 0 35 C 0 15 15 0 35 0 L 95 0 C 115 0 130 15 130 35 L 130 75 C 130 95 115 110 95 110 L 35 110 L 0 135 L 15 102 C 5 92 0 82 0 75 Z"
                fill="#ffffff"
                filter="drop-shadow(0 10px 15px rgb(0 0 0 / 0.05))"
              />
              <rect x="30" y="35" width="70" height="8" rx="4" fill="#cbd5e1" />
              <rect x="30" y="55" width="45" height="8" rx="4" fill="#94a3b8" />
              <rect x="30" y="75" width="55" height="8" rx="4" fill="#cbd5e1" />
            </g>

            {/* Right Floating Chat Bubble (Blue) */}
            <g transform="translate(290, 100)">
              <path
                d="M 0 35 C 0 15 15 0 35 0 L 115 0 C 135 0 150 15 150 35 L 150 85 C 150 105 135 120 115 120 L 50 120 L 10 145 L 25 112 C 10 100 0 88 0 85 Z"
                fill="#3b82f6"
                filter="drop-shadow(0 10px 15px rgb(59 130 246 / 0.25))"
              />
              <rect x="35" y="45" width="80" height="8" rx="4" fill="#bfdbfe" />
              <rect x="35" y="65" width="50" height="8" rx="4" fill="#93c5fd" />
              <rect x="35" y="85" width="65" height="8" rx="4" fill="#bfdbfe" />
            </g>

            {/* Floating Sync Success Node 2 */}
            <g transform="translate(350, 310)">
              <circle
                cx="20"
                cy="20"
                r="24"
                fill="#ffffff"
                filter="drop-shadow(0 4px 6px rgb(0 0 0 / 0.05))"
              />
              <path
                d="M12 20 l5 5 l10 -10"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </svg>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 animate-fade-slide-in">
        <div className="max-w-md w-full">
          
          <div className="text-center mb-10">
            <h1 className="text-3xl font-extrabold text-blue-600 tracking-tight mb-2">
              Welcome Back
            </h1>
            <p className="text-[15px] font-medium text-gray-500">
              Sign in to your VeSync account to continue.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-[15px] font-bold text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                placeholder="user@vesync.com"
                className={`w-full px-4 py-3.5 text-[15px] rounded-xl border bg-gray-50 text-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:border-transparent transition-all
                ${errors.email ? "border-rose-500 focus:ring-rose-500" : "border-gray-200 focus:ring-blue-500"}`}
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Invalid email format",
                  },
                })}
              />
              {errors.email && (
                <p className="text-xs text-rose-500 font-medium pl-1 mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="block text-[15px] font-bold text-gray-700">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className={`w-full px-4 py-3.5 text-[15px] rounded-xl border bg-gray-50 text-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:border-transparent transition-all
                ${errors.password ? "border-rose-500 focus:ring-rose-500" : "border-gray-200 focus:ring-blue-500"}`}
                {...register("password", { required: "Password is required" })}
              />
              {errors.password && (
                <p className="text-xs text-rose-500 font-medium pl-1 mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-8 mb-6 py-3.5 px-4 bg-blue-600 text-white rounded-xl text-[16px] font-bold hover:bg-blue-700 active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="pt-6 border-t border-gray-100 text-[15px] text-gray-500 text-center font-medium">
            <p>
              Don't have an account?{" "}
              <Link
                to="/register"
                viewTransition
                className="text-blue-600 font-bold hover:text-blue-700 transition-colors"
              >
                Sign up for free
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;