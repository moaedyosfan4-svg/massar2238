"use client";
import Link from "next/link";
import { Eye, Lock, Mail } from "lucide-react";
import Image from "next/image";
import logo from "../masar-logo.png";
import { FaFacebookF } from "react-icons/fa6";
import { useAppContext } from "@/app/context/context";
export default function LoginForm() {
   const { darkMode } = useAppContext();
  return (
    <div className={`min-h-screen flex flex-col items-center justify-center ${darkMode ? "bg-gray-100" : "bg-[#0c233b]"} p-4`}>
      {/* Logo and Title - Outside the white box */}
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="border-1 rounded-xl p-2 bg-white shadow-lg" style={{borderColor: "#C5A059"}}>
            <Image
              src={logo}
              alt="Masar"
              width={80}
              height={80}
              className="rounded-lg"
            />
          </div>
        </div>
      
      </div>

      {/* Login Form Box */}
      <div
        dir="rtl"
        className={`w-full max-w-md   rounded-2xl shadow-sm p-8 font-roboto ${darkMode? "border-white border-1 bg-white ": "border-[#ebb551] border-2 bg-[#ffffffec]"}`}
      >
        {/* Heading */}
        <div className="mb-6 text-right">
          <h2 className={`text-2xl font-bold ${darkMode? " text-gray-900 ": " text-[#e2b156]"}  font-roboto`}>
            تسجيل الدخول
          </h2>

          <p className={`text-sm  mt-2  ${darkMode? " text-gray-600 ": " text-[#000000]"} font-roboto font-bold`}>
            أهلا بك ، يرجى إدخال بياناتك للمتابعة
          </p>
      </div>

      {/* Email */}
      <div className="mb-4">
        <label className="block text-base text-gray-700 mb-2 font-roboto font-bold">
          البريد الإلكتروني
        </label>

        <div className="relative">
          <Mail
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="email"
            placeholder="example@masar.com"
            className={`w-full h-12 rounded-xl border border-gray-200 ${darkMode?"focus:ring-amber-500":"focus:ring-blue-900"} bg-gray-50 px-4 pl-10 outline-none focus:ring-2  font-roboto`}
          />
        </div>
      </div>

      {/* Password */}
      <div className="mb-4">
        <label className="block text-base text-gray-700 mb-2 font-roboto font-bold">
          كلمة المرور
        </label>

        <div className="relative">
          <Lock
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <Eye
            size={18}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer"
          />

          <input
            type="password"
            placeholder="••••••••"
            className={`w-full h-12 rounded-xl border ${darkMode?"   focus:ring-amber-500  ":"   focus:ring-blue-950 "}px-10 bg-gray-50 outline-none focus:ring-2 font-roboto border-gray-200 `}
          />
        </div>
      </div>

      {/* Remember */}
      <div className="flex items-center justify-between mb-6 text-sm font-roboto">
        <a
          href="#"
          className="font-roboto font-semibold hover:opacity-80 transition"
          style={{ color: "#e2b35c" }}
        >
          نسيت كلمة المرور؟
        </a>

        <label className="flex items-center gap-2 cursor-pointer font-roboto">
          <input 
            type="checkbox" 
            className="w-4 h-4 rounded cursor-pointer accent-[#C5A059]"
          />
          <span>تذكرني</span>
        </label>
      </div>

      {/* Submit */}
      <button
        className={`w-full h-12 rounded-full ${darkMode? " bg-[#0B132B] text-white ": " bg-[#e2b156] text-[#000] "}  text-xl  font-medium hover:opacity-90 hover:shadow-lg active:scale-95 transition duration-200 font-roboto cursor-pointer`}
      >
        تسجيل الدخول
      </button>

      {/* Divider */}
      <div className="flex items-center gap-3 my-6">
        <div className="h-px flex-1 bg-gray-300" />
        <span className="text-sm text-gray-600 font-roboto font-bold">
          أو تابع بـ
        </span>
        <div className="h-px flex-1 bg-gray-300" />
      </div>

      {/* Social */}
      <div className="grid grid-cols-2 gap-3">
        <button className="border border-gray-200 rounded-xl h-12 font-medium hover:bg-gray-50 flex items-center justify-center gap-2 transition duration-200 font-roboto cursor-pointer hover:shadow-md active:scale-95">
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Google
        </button>

        <button className="border border-gray-200 rounded-xl h-12 font-medium hover:bg-gray-50 flex items-center justify-center gap-2 transition duration-200 font-roboto cursor-pointer hover:shadow-md active:scale-95">
          <svg className="w-8 h-8 text-blue-500 pt-1"  viewBox="0 0 24 24" fill="black">
             <FaFacebookF  />
          </svg>
          Facebook
        </button>
      </div>

      <p className="text-center text-sm text-gray-500 mt-6 font-roboto">
        ليس لديك حساب؟{" "}
        <Link
          href="/LoginForm/sign-in"
          className={`font-bold text-base ${darkMode?"text-[#C5A059]":"text-gray-900"} font-roboto hover:opacity-80 transition duration-200 cursor-pointer`}
           
        >
          إنشاء حساب
        </Link>
      </p>

      </div>
     <Link href="/LoginForm/Dashbord/Dashbord"> <button>Dashbord</button></Link>
    </div>
  );
}