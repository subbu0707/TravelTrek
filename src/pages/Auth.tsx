import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Mail, Lock, User } from "lucide-react";

const Auth = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      console.log(isSignIn ? "Signing in..." : "Creating account...", {
        email,
        password,
        fullName,
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 mb-6">
            <MapPin className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">TravelTrek</span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">
            {isSignIn ? "Welcome Back" : "Join TravelTrek"}
          </h1>
          <p className="text-gray-600 mt-2">
            {isSignIn
              ? "Sign in to continue your travel journey"
              : "Create an account to start exploring the world"}
          </p>
        </div>

        {/* Card */}
        <div className="rounded-xl border bg-white shadow-sm">
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-1">
              {isSignIn ? "Sign In" : "Create Account"}
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              {isSignIn
                ? "Enter your credentials to access your account"
                : "Fill in your details to get started"}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name - only for sign up */}
              {!isSignIn && (
                <div className="space-y-2">
                  <label
                    htmlFor="fullName"
                    className="text-sm font-medium leading-none"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <input
                      id="fullName"
                      type="text"
                      placeholder="Enter your full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full pl-10 pr-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-blue-500"
                      required={!isSignIn}
                    />
                  </div>
                </div>
              )}

              {/* Email */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium leading-none"
                >
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="text-sm font-medium leading-none"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-blue-500"
                    required
                    minLength={6}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-medium transition disabled:opacity-70 disabled:cursor-default"
                disabled={loading}
              >
                {loading
                  ? "Please wait..."
                  : isSignIn
                    ? "Sign In"
                    : "Create Account"}
              </button>
            </form>

            {/* Toggle Sign In/Sign Up */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                {isSignIn
                  ? "Don't have an account?"
                  : "Already have an account?"}
                <button
                  type="button"
                  onClick={() => setIsSignIn(!isSignIn)}
                  className="ml-1 text-blue-600 hover:text-blue-800 font-medium"
                >
                  {isSignIn ? "Sign up" : "Sign in"}
                </button>
              </p>
            </div>
          </div>
        </div>

        {/* Back Link */}
        <div className="mt-6 text-center">
          <Link to="/" className="text-sm text-gray-600 hover:text-gray-800">
            ← Back to homepage
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Auth;
