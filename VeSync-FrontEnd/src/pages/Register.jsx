import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { registerUser } from "../store/authSlice";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const password = watch("password");

  const onSubmit = async (data) => {
    if (data.password !== data.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      const result = await dispatch(
        registerUser({
          name: data.name,
          email: data.email,
          password: data.password,
        }),
      );
      if (!result.payload?.error) {
        toast.success("Registration successful! Welcome to VeSync.");
        navigate("/home");
      } else {
        toast.error(result.payload?.message || "Registration failed");
      }
    } catch (err) {
      toast.error(err.message || "Registration failed");
    }
  };

  return (
    <div className="flex min-h-screen bg-white">
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 animate-fade-slide-in">
        <div className="max-w-xl w-full flex flex-col justify-center">
        
          <div className="text-center mb-12">
            <h1 className="text-3xl font-extrabold text-blue-700 tracking-tight mb-3">
              Create Your Account
            </h1>
            <p className="text-base font-medium text-gray-500">
              Sign up for VeSync to start chatting.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="flex flex-col">
              <label className="block text-sm font-bold text-gray-600 mb-2.5">
                Full Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className={`w-full px-5 py-4 text-base rounded-2xl border bg-gray-50/50 text-blue-700 focus:bg-white focus:outline-none focus:ring-4 focus:border-transparent transition-all duration-200
                ${errors.name ? "border-rose-400 focus:ring-rose-100" : "border-gray-200 focus:ring-blue-50 focus:border-blue-400"}`}
                {...register("name", {
                  required: "Name is required",
                  minLength: {
                    value: 2,
                    message: "Name must be at least 2 characters",
                  },
                })}
              />
              {errors.name && (
                <p className="text-sm text-rose-500 font-medium pl-1 mt-2">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="flex flex-col">
              <label className="block text-sm font-bold text-gray-600 mb-2.5">
                Email Address
              </label>
              <input
                type="email"
                placeholder="user@vesync.com"
                className={`w-full px-5 py-4 text-base rounded-2xl border bg-gray-50/50 text-blue-700 focus:bg-white focus:outline-none focus:ring-4 focus:border-transparent transition-all duration-200
                ${errors.email ? "border-rose-400 focus:ring-rose-100" : "border-gray-200 focus:ring-blue-50 focus:border-blue-400"}`}
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Invalid email format",
                  },
                })}
              />
              {errors.email && (
                <p className="text-sm text-rose-500 font-medium pl-1 mt-2">
                  {errors.email.message}
                </p>
              )}
            </div>
            <div className="flex flex-col">
              <label className="block text-sm font-bold text-gray-600 mb-2.5">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className={`w-full px-5 py-4 text-base rounded-2xl border bg-gray-50/50 text-blue-700 focus:bg-white focus:outline-none focus:ring-4 focus:border-transparent transition-all duration-200
                ${errors.password ? "border-rose-400 focus:ring-rose-100" : "border-gray-200 focus:ring-blue-50 focus:border-blue-400"}`}
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
              />
              {errors.password && (
                <p className="text-sm text-rose-500 font-medium pl-1 mt-2">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="flex flex-col">
              <label className="block text-sm font-bold text-gray-600 mb-2.5">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className={`w-full px-5 py-4 text-base rounded-2xl border bg-gray-50/50 text-blue-700 focus:bg-white focus:outline-none focus:ring-4 focus:border-transparent transition-all duration-200
                ${errors.confirmPassword ? "border-rose-400 focus:ring-rose-100" : "border-gray-200 focus:ring-blue-50 focus:border-blue-400"}`}
                {...register("confirmPassword", {
                  required: "Please confirm your password",
                  validate: (value) =>
                    value === password || "Passwords do not match",
                })}
              />
              {errors.confirmPassword && (
                <p className="text-sm text-rose-500 font-medium pl-1 mt-2">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {error && (
              <div className="px-4 py-3 rounded-2xl text-sm font-medium bg-rose-50 text-rose-600 border border-rose-100">
                {typeof error === "string"
                  ? error
                  : error?.message || "Registration failed"}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting || loading}
              className="w-full mt-10 mb-8 py-4 px-5 rounded-2xl text-base font-bold text-white bg-blue-500 hover:bg-blue-600 active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all shadow-lg shadow-blue-500/25 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting || loading
                ? "Creating Account..."
                : "Create Account"}
            </button>
          </form>

          <div className="pt-8 mt-2 text-center border-t border-gray-100">
            <p className="text-base font-medium text-gray-500">
              Already have an account?{" "}
              <Link
                to="/login"
                viewTransition
                className="text-blue-600 font-bold hover:text-blue-700 transition-colors"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>

      <div className="hidden lg:flex items-center justify-center flex-1 bg-gray-50 border-l border-gray-100 animate-fade-slide-in">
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
            <circle
              cx="140"
              cy="160"
              r="14"
              fill="#1e293b"
              className="animate-pulse"
            />
            <circle cx="140" cy="160" r="5" fill="#3b82f6" />

            {/* Center Device (Smartphone) */}
            <rect
              x="195"
              y="110"
              width="110"
              height="230"
              rx="18"
              fill="#1e293b"
            />
            <rect
              x="202"
              y="120"
              width="96"
              height="210"
              rx="12"
              fill="#ffffff"
            />

            {/* Device UI Details */}
            <rect x="235" y="130" width="30" height="4" rx="2" fill="#cbd5e1" />
            <rect
              x="215"
              y="150"
              width="50"
              height="22"
              rx="8"
              fill="#3b82f6"
            />
            <rect
              x="250"
              y="180"
              width="40"
              height="22"
              rx="8"
              fill="#e2e8f0"
            />
            <rect
              x="225"
              y="210"
              width="60"
              height="22"
              rx="8"
              fill="#3b82f6"
            />
            <rect
              x="215"
              y="290"
              width="70"
              height="24"
              rx="12"
              fill="#f1f5f9"
            />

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
    </div>
  );
};

export default Register;
