"use client";

import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FiLock } from "react-icons/fi";
import { AiOutlineMail } from "react-icons/ai";
// import { AuthService } from "@/src/services/auth.service";
import { useRouter } from "next/navigation";
import authApi from "@/src/redux/features/auth/authApi";
import { Checkbox } from "@/components/ui/checkbox";
import { useDispatch } from "react-redux";
import { signInWithGoogle } from "@/src/redux/features/user/userSlice";
import ModalComponents from "@/app/components/shared/Modal";
import { AppDispatch } from "@/src/redux/store";
import googleLoginApi from "@/src/redux/features/auth/googleLogin";

export default function SignUp() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [joinType, setJoinType] = useState("user");
  const [open, setOpen] = useState(false);

  // Error states
  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Form submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  // const [formSubmitted, setFormSubmitted] = useState(false);

  // Validate form on submission
  const validateForm = () => {
    const tempErrors = {
      name: "",
      phone: "",
      email: "",
      password: "",
      confirmPassword: "",
    };
    let isValid = true;

    // Name validation
    if (!name.trim()) {
      tempErrors.name = "Name is required";
      isValid = false;
    }

    // Phone validation (simple check)
    if (!phone.trim()) {
      tempErrors.phone = "Phone number is required";
      isValid = false;
    } else if (!/^\d{10,15}$/.test(phone.replace(/[^0-9]/g, ""))) {
      tempErrors.phone = "Please enter a valid phone number";
      isValid = false;
    }

    // Email validation
    if (!email.trim()) {
      tempErrors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = "Please enter a valid email address";
      isValid = false;
    }

    // Password validation
    if (!password) {
      tempErrors.password = "Password is required";
      isValid = false;
    } else if (password.length < 8) {
      tempErrors.password = "Password must be at least 8 characters";
      isValid = false;
    }

    // Confirm password validation
    if (!confirmPassword) {
      tempErrors.confirmPassword = "Please confirm your password";
      isValid = false;
    } else if (password !== confirmPassword) {
      tempErrors.confirmPassword = "Passwords don't match";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  // Handle form submission
  const router = useRouter();

  const [signup] = authApi.useSignupMutation();
const [googleLog,] =
    googleLoginApi.useGoogleSignInMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (validateForm()) {
      try {
        const userData = {
          name,
          email,
          password,
          type: joinType,
          phone_number: phone,
        };

        const response = await signup(userData).unwrap();
        console.log("response", response);

        if (response.success) {
          localStorage.setItem("verificationEmail", email);
          // Don't disable the button here, wait for redirect
          await new Promise((resolve) => setTimeout(resolve, 2000));
          router.push("/otp");
        } else {
          // Handle duplicate email error
          if (response?.message === "Email already exist") {
            setErrors((prev) => ({
              ...prev,
              email: "Email already exist",
            }));
            setIsSubmitting(false); // Only disable loading if there's an error
          }
        }
      } catch (err) {
        console.log("err", err);
        setIsSubmitting(false); // Only disable loading if there's an error
      }
    } else {
      setIsSubmitting(false); // Only disable loading if validation fails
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
    <div className="max-w-[1200px] mx-auto bg-white rounded-lg shadow-md p-8 my-8">
      <form className="w-full" onSubmit={handleSubmit}>
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1">
            <label className="block text-gray-600 text-sm mb-1">
              Enter Your Name
            </label>
            <input
              type="text"
              placeholder="Full Name"
              className={`w-full px-4 py-2 bg-[rgba(230,237,237,0.5)] border ${
                errors.name ? "border-red-500" : "border-gray-200"
              } rounded-md outline-none`}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors({ ...errors, name: "" });
              }}
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name}</p>
            )}
          </div>
          <div className="flex-1">
            <label className="block text-gray-600 text-sm mb-1">Phone</label>
            <input
              type="tel"
              placeholder="Phone Number"
              className={`w-full px-4 py-2 bg-[rgba(230,237,237,0.5)] border ${
                errors.phone ? "border-red-500" : "border-gray-200"
              } rounded-md outline-none`}
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors({ ...errors, phone: "" });
              }}
            />
            {errors.phone && (
              <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
            )}
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-gray-600 text-sm mb-1">Email</label>
          <div
            className={`flex items-center bg-[rgba(230,237,237,0.5)] border ${
              errors.email ? "border-red-500" : "border-gray-200"
            } rounded-md px-3 py-2`}
          >
            <AiOutlineMail className="text-gray-500" />
            <input
              type="email"
              placeholder="Example@email.com"
              className="ml-2 flex-1 bg-transparent outline-none"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors({ ...errors, email: "" });
              }}
            />
          </div>
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email}</p>
          )}
        </div>

        <div className="mb-4">
          <label className="block text-gray-600 text-sm mb-1">Password</label>
          <div
            className={`flex items-center bg-[rgba(230,237,237,0.5)] border ${
              errors.password ? "border-red-500" : "border-gray-200"
            } rounded-md px-3 py-2`}
          >
            <FiLock className="text-gray-500" />
            <input
              type="password"
              placeholder="At least 8 characters"
              className="ml-2 flex-1 bg-transparent outline-none"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors({ ...errors, password: "" });
              }}
            />
          </div>
          {errors.password && (
            <p className="text-red-500 text-xs mt-1">{errors.password}</p>
          )}
        </div>

        <div className="mb-6">
          <label className="block text-gray-600 text-sm mb-1">
            Confirm Password
          </label>
          <div
            className={`flex items-center bg-[rgba(230,237,237,0.5)] border ${
              errors.confirmPassword ? "border-red-500" : "border-gray-200"
            } rounded-md px-3 py-2`}
          >
            <FiLock className="text-gray-500" />
            <input
              type="password"
              placeholder="At least 8 characters"
              className="ml-2 flex-1 bg-transparent outline-none"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (errors.confirmPassword)
                  setErrors({ ...errors, confirmPassword: "" });
              }}
            />
          </div>
          {errors.confirmPassword && (
            <p className="text-red-500 text-xs mt-1">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        <div className="gap-2 flex items-center mb-6  text-gray-600 text-sm ">
          <Checkbox
            className="cursor-pointer"
            onCheckedChange={() =>
              setJoinType((prev) => (prev === "coach" ? "user" : "coach"))
            }
          />
          Join as a Coach
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-white border border-[#004D49] text-[#004D49] rounded-full py-2 mb-4 hover:bg-[#004D49] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-[#004D49] mr-2"></div>
              Creating Account...
            </div>
          ) : (
            "Create Account"
          )}
        </button>

        <div className="my-4 flex items-center justify-center">
          <span className="border-t border-gray-300 w-full"></span>
          <span className="mx-4 text-gray-500 text-sm">Or</span>
          <span className="border-t border-gray-300 w-full"></span>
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

        <p className="text-center mt-4 text-sm text-gray-600">
          Don&apos;t you have account?{" "}
          <a href="login" className="text-[#004D49]">
            Log in
          </a>
        </p>
      </form>

      <div className="mt-8 text-center">
        <p className="text-sm text-gray-500">© 2025 ALL RIGHTS RESERVED</p>
      </div>
    </div>
  );
}
