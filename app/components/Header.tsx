"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useAppContext } from "@/app/context/context";
import logo from "../masar-logo.png";

export default function Header() {
  const pathname = usePathname();
  const { darkMode, setDarkMode, mobileOpen, setMobileOpen } =
    useAppContext();

  const menuItems = [
    { label: "الرئيسية", href: "/" },
    { label: "الكورسات", href: "/plans" },
    { label: "التحديات", href: "/challenges" },
    { label: "فرص العمل", href: "/chalnges" },
    { label: "تواصل معنا  ", href: "/counectUs" },
  ];

  return (
    <div
      dir="rtl"
      className={`relative flex h-[70px] w-full items-center justify-between px-3 md:px-6 transition-all duration-300 ${
        darkMode
          ? "bg-[#0B132B] text-[#E0E1DD]"
          : "bg-[#E0E1DD] text-[#0B132B]"
      }`}
    >
      {/* LEFT SIDE */}
      <div className="flex items-center gap-3">
        {/* LOGO (نفس ستايلك القديم) */}
        <div
          className={`flex h-[42px] min-w-[42px] items-center justify-center overflow-hidden rounded-[10px] p-1 md:h-[52px] md:min-w-[52px] md:p-[6px] ${
            darkMode ? "bg-[#E0E1DD]" : "bg-[#0B132B]"
          }`}
        >
          <Image
            src={logo}
            alt="Logo"
            className="h-full w-full object-contain"
            priority
          />
        </div>

        {/* MOBILE MENU BUTTON (نفس أيقونتك) */}
        <button
          aria-label="open mobile menu"
          className={`flex h-10 w-10 items-center justify-center md:hidden ${
            darkMode ? "text-[#E0E1DD]" : "text-[#0B132B]"
          }`}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M3 6h18M3 12h18M3 18h18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* DESKTOP MENU (نفس ستايلك تقريباً) */}
      <ul className="hidden flex-1 items-center justify-center gap-[50px] text-[20px] font-bold md:flex">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`cursor-pointer underline-offset-[6px] transition-all ${
                  isActive
                    ? "text-[#C5A059] underline decoration-[#C5A059]"
                    : ""
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* RIGHT BUTTONS (نفس ستايلك القديم) */}
      <div className="flex items-center gap-3 md:gap-5">
        {/* DARK MODE */}
       <button
  onClick={() => setDarkMode(!darkMode)}
  className={`flex h-[38px] w-[38px] items-center justify-center rounded-full transition-all duration-300 md:h-[45px] md:w-[45px] ${
    darkMode
      ? "bg-[#E0E1DD] text-[#0B132B]"
      : "bg-[#0B132B] text-[#E0E1DD]"
  }`}
>
  {darkMode ? (
    // Sun Icon (نهار)
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="h-5 w-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3v2.25M12 18.75V21M4.22 4.22l1.591 1.591M18.189 18.189l1.591 1.591M3 12h2.25M18.75 12H21M4.22 19.78l1.591-1.591M18.189 5.811l1.591-1.591M15.75 12A3.75 3.75 0 1112 8.25 3.75 3.75 0 0115.75 12z"
      />
    </svg>
  ) : (
    // Moon Icon (ليل)
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="h-5 w-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21.752 15.002A9.718 9.718 0 0112 21c-5.385 0-9.75-4.365-9.75-9.75 0-4.07 2.493-7.558 6.033-9.033a.75.75 0 01.98.98A7.5 7.5 0 0019.823 13.77a.75.75 0 01.98.98z"
      />
    </svg>
  )}
</button>

        {/* START */}
        <button className="h-[38px] w-[90px] rounded-[10px] border-2 border-[#C5A059] bg-[#C5A059] text-[14px] font-bold text-[#E0E1DD] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E0E1DD] hover:text-[#0B132B] hover:shadow-[0_8px_20px_rgba(197,160,89,0.4)] md:h-[45px] md:w-[110px] md:text-base">
          ابدأ الآن
        </button>

        {/* LOGIN */}
        <Link href="/LoginForm"> 
        <button
          className={`h-[38px] w-[90px] cursor-pointer rounded-[10px] border-2 text-[14px] font-bold transition-all duration-300 hover:-translate-y-1 md:h-[45px] md:w-[110px] md:text-base ${
            darkMode
              ? "border-[#0B132B] bg-[#E0E1DD] text-[#0B132B]"
              : "border-[#E0E1DD] bg-[#0B132B] text-[#E0E1DD]"
          }`}
        >
      تسجيل الدخول  
        </button> 
        </Link>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`absolute left-0 right-0 top-[70px] z-[999] border-t p-4 shadow-[0_8px_24px_rgba(2,6,23,0.6)] md:hidden ${
          darkMode
            ? "border-[#243b53] bg-[#0B132B]"
            : "border-gray-300 bg-[#E0E1DD]"
        } ${mobileOpen ? "block" : "hidden"}`}
      >
        <ul className="flex flex-col">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <li
                key={item.href}
                className={`cursor-pointer border-b py-[10px] text-[16px] ${
                  isActive
                    ? "text-[#C5A059]"
                    : darkMode
                    ? "text-[#E0E1DD] border-[#243b53]"
                    : "text-[#0B132B] border-gray-300"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                <Link href={item.href}>{item.label}</Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}