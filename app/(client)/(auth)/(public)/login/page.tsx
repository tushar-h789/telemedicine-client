"use client";

import { useState, useEffect } from "react";
import { FcGoogle } from "react-icons/fc";
import { FiLock } from "react-icons/fi";
import { AiOutlineMail } from "react-icons/ai";
import { useRouter } from "next/navigation";
import Link from "next/link";
import authApi from "@/src/redux/features/auth/authApi";
import { toast, Toaster } from "sonner";
import { useDispatch } from "react-redux";
import ModalComponents from "@/app/components/shared/Modal";
import { signInWithGoogle } from "@/src/redux/features/user/userSlice";
import googleLoginApi from "@/src/redux/features/auth/googleLogin";
import { AppDispatch } from "@/src/redux/store";
import { socketService } from "@/src/services/socketService";

export default function Login() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("");
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });
  // console.log("setUserTypes", setUserType);

  const [signin, { isLoading, isSuccess, data: loginData }] =
    authApi.useSigninMutation();
  const [googleLog, { isSuccess: googleSuccess, data: googleData }] =
    googleLoginApi.useGoogleSignInMutation();

  useEffect(() => {
    // Check if already logged in
    const token = localStorage.getItem("token");
    const userTypes = localStorage.getItem("userType");

    setUserType(userTypes);
    if (token) {
      router.push("/dashboard");
    }
  }, [router]);

  // useEffect(() => {
  //   // Handle successful login
  //   if (isSuccess && loginData) {
  //     // Store token in both localStorage and sessionStorage
  //     if (loginData?.['authorization']?.token) {
  //       const token = loginData['authorization'].token;
  //       const tokenType = loginData['authorization'].type;

  //       // Store in localStorage
  //       localStorage.setItem("token", token);
  //       localStorage.setItem("tokenType", tokenType);

  //       // Store in sessionStorage
  //       sessionStorage.setItem("token", token);
  //       sessionStorage.setItem("tokenType", tokenType);

  //       // Store user type if needed
  //       localStorage.setItem("userType", String(loginData['type']));

  //       if (token) {
  //       router.push("/dashboard");
  //     }
  //     }

  //   }
  // }, [isSuccess, loginData, router, userType]);

  // useEffect(()=>{
  //   if(googleSuccess && googleData){
  //     if(googleData?.authorization?.token){
  //       const token = googleData?.authorization?.token;
  //       const tokenType = googleData?.authorization?.type;

  //          // Store in localStorage
  //       localStorage.setItem("token", token);
  //       localStorage.setItem("tokenType", tokenType);

  //        // Store in sessionStorage
  //       sessionStorage.setItem("token", token);
  //       sessionStorage.setItem("tokenType", tokenType);

  //        // Store user type if needed
  //       localStorage.setItem("userType", String(googleData['type']));

  //       if (token) {
  //       router.push("/dashboard");
  //     }
  //     }
  //      // Redirect based on user type
  //   }
  // },[googleSuccess,router,googleData,userType])

  useEffect(() => {
    const loginDataToUse = isSuccess ? loginData : googleData;
    const success = isSuccess || googleSuccess;

    const handleLoginSuccess = async () => {
      if (success && loginDataToUse) {
        const token = loginDataToUse?.authorization?.token;
        const tokenType = loginDataToUse?.authorization?.type;
        const userTypes = loginDataToUse?.type;

        if (token) {
          // Store in localStorage
          localStorage.setItem("token", token);
          localStorage.setItem("tokenType", tokenType);
          localStorage.setItem("userType", String(loginDataToUse["type"]));

          // Store in sessionStorage
          sessionStorage.setItem("token", token);
          sessionStorage.setItem("tokenType", tokenType);

          // Set cookies
          document.cookie = `token=${token}; path=/; secure; samesite=strict`;
          document.cookie = `tokenType=${tokenType}; path=/; secure; samesite=strict`;
          document.cookie = `userType=${userTypes}; path=/; secure; samesite=strict`;

          // Initialize socket connection
          try {
            await socketService.initialize(token);
            console.log("Socket connected after login");

            // Emit socket ready event
            window.dispatchEvent(
              new CustomEvent("socketReady", {
                detail: { socketId: socketService.getSocket()?.id },
              })
            );
          } catch (error) {
            console.error("Failed to initialize socket after login:", error);
          }

          // Use replace instead of push to force a full page load
          router.replace("/dashboard");
        }
      }
    };

    handleLoginSuccess();
  }, [isSuccess, loginData, googleSuccess, googleData, router, userType]);

  const handleSignin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({ email: "", password: "" });

    // Validation
    if (!email.trim()) {
      setErrors((prev) => ({ ...prev, email: "Email is required" }));
      return;
    }
    if (!password.trim()) {
      setErrors((prev) => ({ ...prev, password: "Password is required" }));
      return;
    }
    if (password.length < 6) {
      setErrors((prev) => ({
        ...prev,
        password: "Password must be at least 6 characters",
      }));
      return;
    }

    try {
      const result = await signin({
        email: email.trim(),
        password: password.trim(),
        type: userType,
      }).unwrap();

      if (result?.["success"]) {
        toast.success(result?.["message"] || "Login successful");
      }

      // if (result?.success) {
      //   // Handle unsuccessful login
      //   if (result?.message?.message === "Email not found") {
      //     setErrors((prev) => ({ ...prev, email: "Email not found" }));
      //   } else if (result?.message?.message === "Password not matched") {
      //     setErrors((prev) => ({ ...prev, password: "Password not matched" }));
      //   } else {
      //     setErrors((prev) => ({
      //       ...prev,
      //       email: result?.message?.message || "Login failed",
      //     }));
      //   }
      //   return;
      // }
    } catch (err) {
      // Handle API error
      toast.error(err?.data?.message?.message || "Something went wrong");

      if (err.status === 401 || err.data?.statusCode === 401) {
        const errorMessage = err.data?.message?.message;
        if (errorMessage === "Email not found") {
          setErrors((prev) => ({ ...prev, email: "Email not found" }));
        } else if (errorMessage === "Password not matched") {
          setErrors((prev) => ({ ...prev, password: "Password not matched" }));
        } else {
          setErrors((prev) => ({
            ...prev,
            email: errorMessage || "Invalid credentials",
          }));
        }
      } else {
        setErrors((prev) => ({
          ...prev,
          email: "Something went wrong. Please try again.",
        }));
      }
    }
  };

  const dispatch = useDispatch<AppDispatch>();

  const handleGoogleLogin = () => {
    setOpen(true);
  };

  const handleGoogleButton = (type: "user" | "coach") => {
    setOpen(false);
    dispatch(signInWithGoogle({ type, googleLog }));
  };

  return (
    <div className="max-w-[1200px] mx-auto sm:px-4">
      <div className="flex flex-col min-h-[90vh] justify-between items-center text-left mt-10">
        <div className="bg-white shadow-md rounded-lg p-8 md:p-8 w-full max-w-md sm:max-w-lg lg:max-w-[1200px]">
          <h2 className="text-[#004D49] text-[32px] dmSerif md:text-[32px] font-normal leading-[130%] mb-2">
            Seamless Access to Your Coaching Journey
          </h2>
          <p className="text-[#58545E] text-base inter md:text-lg font-normal leading-[180%] w-full sm:w-[60%] mb-6 md:mb-10">
            Log in to explore expert coaches, book sessions, and take the first
            step toward achieving your personal goals.
          </p>

          {/* Remove the old error div and use the new errors object in the form */}
          <form onSubmit={handleSignin} className="w-full">
            <div className="mb-4 md:mb-6 text-left">
              <label className="block text-gray-600 inter mb-1">Email</label>
              <div
                className={`flex items-center border ${
                  errors.email ? "border-red-500" : "border-gray-300"
                } rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]`}
              >
                <AiOutlineMail className="text-gray-500" />
                <input
                  type="email"
                  placeholder="Example@email.com"
                  className="ml-2 flex-1 bg-transparent outline-none"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email)
                      setErrors((prev) => ({ ...prev, email: "" }));
                  }}
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            <div className="mb-4 md:mb-6 text-left">
              <label className="block text-gray-600 inter mb-1">Password</label>
              <div
                className={`flex items-center border ${
                  errors.password ? "border-red-500" : "border-gray-300"
                } rounded-lg px-3 py-2 bg-[rgba(230,237,237,0.5)]`}
              >
                <FiLock className="text-gray-500" />
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="ml-2 flex-1 bg-transparent outline-none"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password)
                      setErrors((prev) => ({ ...prev, password: "" }));
                  }}
                />
              </div>
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
              <div className="text-end mb-1">
                <Link
                  href="/forgot-password"
                  className="text-sm text-[#004D49] hover:underline inter"
                >
                  Forgot Password?
                </Link>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#FFF] inter rounded-lg border border-[#004D49] hover:text-white py-2 hover:bg-[#004D49] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center cursor-pointer"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-[#004D49] mr-2"></div>
                  Logging in...
                </>
              ) : (
                "Log in"
              )}
            </button>

            <div className="my-4 md:my-6 flex items-center justify-center">
              <span className="border-t border-[#CFDFE2] w-full"></span>
              <span className="mx-2 text-gray-500">Or</span>
              <span className="border-t border-[#CFDFE2] w-full"></span>
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full flex items-center justify-center inter border border-gray-300 py-2 rounded-lg hover:bg-gray-200 transition"
            >
              <FcGoogle className="mr-2" /> Sign in with Google
            </button>
            <ModalComponents open={open} setOpen={setOpen}>
              <div className="p-6 sm:p-8 w-full max-w-md mx-auto bg-white rounded-xl shadow-lg space-y-6">
                <form onSubmit={(e) => e.preventDefault()}>
                  <div className="text-center">
                    <h2 className="text-2xl font-semibold text-gray-800">
                      Join as a
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                      Choose your role to continue
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 mt-6">
                    <button
                      type="button"
                      onClick={() => handleGoogleButton("coach")}
                      className="w-full px-4 py-2 cursor-pointer bg-[#004d49]/90 hover:bg-[#004d49] text-white font-medium rounded-lg transition duration-300"
                    >
                      Join as Coach
                    </button>
                    <button
                      type="button"
                      onClick={() => handleGoogleButton("user")}
                      className="w-full px-4 py-2 cursor-pointer bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium rounded-lg transition duration-300"
                    >
                      Join as User
                    </button>
                  </div>
                </form>
              </div>
            </ModalComponents>
          </form>

          <p className="text-center mt-4 text-gray-600">
            Don&apos;t have an account?{" "}
            <Link
              href="/sign-up"
              className="text-[#004D49] hover:underline inter"
            >
              Sign up
            </Link>
          </p>
        </div>

        <div className="mt-6 md:mt-10 mb-10">
          <p className="text-[#58545E] text-center text-sm md:text-base inter">
            © 2025 ALL RIGHTS RESERVED
          </p>
        </div>
      </div>

      <Toaster position="top-right" richColors />
    </div>
  );
}

// In your login component
// const handleLogin = async (response) => {
//   if (response.token) {
//     // Store in localStorage
//     localStorage.setItem('token', response.token);
//     localStorage.setItem('userType', response.data.type);

//     // Also set cookies
//     document.cookie = `token=${response.token}; path=/`;
//     document.cookie = `userType=${response.data.type}; path=/`;
//   }
// };
