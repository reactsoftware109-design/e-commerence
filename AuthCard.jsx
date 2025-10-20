"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";
import {
  Eye,
  EyeOff,
  Building,
  Mail,
  Lock,
  User,
  ArrowLeft,
} from "lucide-react";

// Strong password regex
const strongPasswordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

export default function RealEstateAuth({ type = "login" }) {
  const router = useRouter();
  const { register: registerUser, login: loginUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Password validation only for register
    if (type === "register" && !strongPasswordRegex.test(password)) {
      setError(
        "Password must be at least 8 characters, include uppercase, lowercase, number, and special character."
      );
      setLoading(false);
      return;
    }

    setTimeout(() => {
      if (type === "register") {
        const success = registerUser(name, email, password);
        if (!success) {
          setError("Email already exists");
          setLoading(false);
          return;
        }
        router.push("/auth/login");
      } else if (type === "login") {
        const success = loginUser(email, password);
        if (!success) {
          setError("Invalid email or password");
          setLoading(false);
          return;
        }
        router.push("/");
      } else if (type === "forget") {
        router.push("/auth/login");
      }
      setLoading(false);
    }, 1000);
  };

  const getTitle = () => {
    if (type === "login") return "Welcome Back";
    if (type === "register") return "Create Account";
    if (type === "forget") return "Reset Password";
    return "";
  };

  const getSubtitle = () => {
    if (type === "login") return "Sign in to access your property dashboard";
    if (type === "register") return "Join us to explore premium properties";
    if (type === "forget") return "Enter your email to reset your password";
    return "";
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 bg-[url('/realestate-bg.jpg')] bg-cover bg-center">
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" aria-hidden="true"></div>

      {/* Back Button */}
      <button
        onClick={() => router.push("/")}
        className="absolute top-4 sm:top-6 left-4 sm:left-6 flex items-center text-white hover:text-gray-300 transition-colors text-xs sm:text-sm z-10"
      >
        <ArrowLeft size={18} className="mr-1 sm:mr-2" />
        Back to Home
      </button>

      {/* Auth Card */}
      <div className="w-full max-w-md sm:max-w-lg md:max-w-xl px-2 sm:px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex justify-center mb-3 sm:mb-4">
            <div className="bg-white/80 p-2 sm:p-3 rounded-2xl">
              <Building className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
            </div>
          </div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-1 sm:mb-2">
            {getTitle()}
          </h1>
          <p className="text-gray-200 text-xs sm:text-sm md:text-base">
            {getSubtitle()}
          </p>
        </div>

        <div className="bg-white/95 backdrop-blur-sm rounded-2xl border border-gray-300 p-4 sm:p-6 md:p-8">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-3 py-2 rounded-lg mb-4 text-xs sm:text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            {/* Name Field (Register only) */}
            {type === "register" && (
              <div className="space-y-1 sm:space-y-2">
                <label className="text-xs sm:text-sm text-black font-medium">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <Input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="pl-9 bg-white border border-gray-300 focus:border-black focus:ring-black h-10 text-xs sm:text-sm"
                  />
                </div>
              </div>
            )}

            {/* Email Field */}
            <div className="space-y-1 sm:space-y-2">
              <label className="text-xs sm:text-sm text-black font-medium">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="pl-9 bg-white border border-gray-300 focus:border-black focus:ring-black h-10 text-xs sm:text-sm"
                />
              </div>
            </div>

            {/* Password Field */}
            {(type === "login" || type === "register") && (
              <div className="space-y-1 sm:space-y-2">
                <label className="text-xs sm:text-sm text-black font-medium">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pl-9 pr-10 bg-white border border-gray-300 focus:border-black focus:ring-black h-10 text-xs sm:text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full bg-black text-white font-semibold py-2.5 rounded-lg hover:bg-gray-800 transition h-10 text-xs sm:text-sm"
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Processing...
                </div>
              ) : type === "login" ? (
                "Sign In"
              ) : type === "register" ? (
                "Create Account"
              ) : (
                "Reset Password"
              )}
            </Button>
          </form>

          {/* Links */}
          <div className="mt-4 text-center space-y-2">
            {type === "login" && (
              <>
                <p className="text-gray-700 text-xs sm:text-sm">
                  Don't have an account?{" "}
                  <a
                    href="/auth/register"
                    className="text-black font-semibold hover:underline"
                  >
                    Sign up now
                  </a>
                </p>
                <p className="text-gray-700 text-xs sm:text-sm">
                  <a
                    href="/auth/forget"
                    className="text-black font-semibold hover:underline"
                  >
                    Forgot your password?
                  </a>
                </p>
              </>
            )}
            {type === "register" && (
              <p className="text-gray-700 text-xs sm:text-sm">
                Already have an account?{" "}
                <a
                  href="/auth/login"
                  className="text-black font-semibold hover:underline"
                >
                  Sign in here
                </a>
              </p>
            )}
            {type === "forget" && (
              <p className="text-gray-700 text-xs sm:text-sm">
                Remember your password?{" "}
                <a
                  href="/auth/login"
                  className="text-black font-semibold hover:underline"
                >
                  Back to login
                </a>
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-4">
          <p className="text-gray-300 text-xs sm:text-sm">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
}
