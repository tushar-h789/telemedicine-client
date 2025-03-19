'use client';

import { useState, useEffect } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FiLock } from 'react-icons/fi';
import { AiOutlineMail } from 'react-icons/ai';
import bcrypt from 'bcryptjs';
import { useRouter } from 'next/navigation';  // Replace the existing Router import

export default function SignUp() {
  // Add router hook at the top of the component
  const router = useRouter();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Error states
  const [errors, setErrors] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  // Form submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Validate form on submission
  const validateForm = () => {
    const tempErrors: { 
      name: string;
      phone: string;
      email: string;
      password: string;
      confirmPassword: string;
    } = {
      name: '',
      phone: '',
      email: '',
      password: '',
      confirmPassword: ''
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
    } else if (!/^\d{10,15}$/.test(phone.replace(/[^0-9]/g, ''))) {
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
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const isValid = validateForm();
    
    if (isValid) {
      try {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        
        const response = await fetch('http://localhost:8000/api/v1/users', {
          method: "POST",
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name,
            phone,
            email,
            password: hashedPassword,
            confirmPassword: hashedPassword
          })
        });

        const data = await response.json();
        
        if (!response.ok) {
          // Set email error if email is already registered
          if (data.message === "Email already registered") {
            setErrors(prev => ({
              ...prev,
              email: "Email already registered"
            }));
            throw new Error(data.message);
          }
          throw new Error('Failed to create user');
        }

        // Success case remains the same
        router.push(`/otp?email=${encodeURIComponent(email)}`);
        
      } catch (error) {
        console.error("Error:", error);
        setIsSubmitting(false);
      }
    } else {
      console.log("Form validation failed", errors);
      setIsSubmitting(false);
    }
  };

  // Log state changes during development
  useEffect(() => {
    console.log("Current form state:", {
      name,
      phone,
      email,
      password,
      confirmPassword,
      errors
    });
  }, [name, phone, email, password, confirmPassword, errors]);

  const handleGoogleLogin = () => {
    window.location.href = 'http://localhost:8000/api/v1/users/auth/google';
  };

  return (
    <div className="max-w-[1200px] mx-auto bg-white rounded-lg shadow-md p-8 my-8">
      <h2 className="text-[#004D49] text-2xl font-medium mb-2">
        Join Our Community 👋
      </h2>
      <p className="text-[#58545E] text-sm mb-6">
        Sign up to connect with expert coaches, unlock personalized guidance,
        and start your journey toward growth and success.
      </p>
      
      {formSubmitted ? (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          <p>Account created successfully! Check your email for confirmation.</p>
        </div>
      ) : (
        <form className="w-full" onSubmit={handleSubmit}>
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1">
              <label className="block text-gray-600 text-sm mb-1">Enter Your Name</label>
              <input
                type="text"
                placeholder="Full Name"
                className={`w-full px-4 py-2 bg-[rgba(230,237,237,0.5)] border ${errors.name ? 'border-red-500' : 'border-gray-200'} rounded-md outline-none`}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors({...errors, name: ''});
                }}
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>
            <div className="flex-1">
              <label className="block text-gray-600 text-sm mb-1">Phone</label>
              <input
                type="tel"
                placeholder="Phone Number"
                className={`w-full px-4 py-2 bg-[rgba(230,237,237,0.5)] border ${errors.phone ? 'border-red-500' : 'border-gray-200'} rounded-md outline-none`}
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors({...errors, phone: ''});
                }}
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
            </div>
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-600 text-sm mb-1">Email</label>
            <div className={`flex items-center bg-[rgba(230,237,237,0.5)] border ${errors.email ? 'border-red-500' : 'border-gray-200'} rounded-md px-3 py-2`}>
              <AiOutlineMail className="text-gray-500" />
              <input
                type="email"
                placeholder="Example@email.com"
                className="ml-2 flex-1 bg-transparent outline-none"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors({...errors, email: ''});
                }}
              />
            </div>
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-600 text-sm mb-1">Password</label>
            <div className={`flex items-center bg-[rgba(230,237,237,0.5)] border ${errors.password ? 'border-red-500' : 'border-gray-200'} rounded-md px-3 py-2`}>
              <FiLock className="text-gray-500" />
              <input
                // type="password"
                placeholder="At least 8 characters"
                className="ml-2 flex-1 bg-transparent outline-none"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors({...errors, password: ''});
                }}
              />
            </div>
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>
          
          <div className="mb-6">
            <label className="block text-gray-600 text-sm mb-1">Confirm Password</label>
            <div className={`flex items-center bg-[rgba(230,237,237,0.5)] border ${errors.confirmPassword ? 'border-red-500' : 'border-gray-200'} rounded-md px-3 py-2`}>
              <FiLock className="text-gray-500" />
              <input
                // type="password"
                placeholder="At least 8 characters"
                className="ml-2 flex-1 bg-transparent outline-none"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (errors.confirmPassword) setErrors({...errors, confirmPassword: ''});
                }}
              />
            </div>
            {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
          </div>
          
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-white border border-[#004D49] text-[#004D49] rounded-full py-2 mb-4 hover:bg-[#004D49] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Creating Account...' : 'Create Account'}
          </button>
          
          <div className="my-4 flex items-center justify-center">
            <span className="border-t border-gray-300 w-full"></span>
            <span className="mx-4 text-gray-500 text-sm">Or</span>
            <span className="border-t border-gray-300 w-full"></span>
          </div>
          
          <button 
            type="button"
            className="w-full flex items-center justify-center bg-gray-100 border border-gray-200 py-2 rounded-full cursor-pointer transition-colors hover:bg-gray-200" 
            onClick={handleGoogleLogin}
          >
            <span className="mr-2">
              <FcGoogle />
            </span>
            Sign in with Google
          </button>
          
          <p className="text-center mt-4 text-sm text-gray-600">
            Don&apos;t you have account? <a href="#" className="text-[#004D49]">Log in</a>
          </p>
        </form>
      )}
      
      <div className="mt-8 text-center">
        <p className="text-sm text-gray-500">© 2025 ALL RIGHTS RESERVED</p>
      </div>
    </div>
  );
}