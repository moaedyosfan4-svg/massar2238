"use client";

import { useState } from "react";
import Image from "next/image";
import { HiMenu } from "react-icons/hi";

import { MdDashboard } from "react-icons/md";
import { FaGraduationCap, FaTrophy } from "react-icons/fa";
import { HiOutlineDocumentReport } from "react-icons/hi";
import { RiLogoutBoxRLine } from "react-icons/ri";
import { Users, BookOpen, Star, GraduationCap, Settings } from "lucide-react";
import { GoDotFill } from "react-icons/go";

import Photo from "../../../Imag/UiUx.png";

export default function DashboardPage() {
  const [open, setOpen] = useState(false);

  return (
    <div dir="rtl" className="min-h-screen bg-[#f6f6f4] flex text-slate-800">

      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
    fixed md:static
    top-0 right-0

    w-72 bg-[#0B132B] text-white flex flex-col z-50

    h-full md:h-screen

    transform transition-transform duration-300

    ${open ? "translate-x-0" : "translate-x-full md:translate-x-0"}
  `}>
              
        <div className="p-8 border-b border-white/10 relative">
          <h1 className="text-3xl font-bold">مسار</h1>
          <p className="text-sm text-slate-400">ادارة التعليم</p>

          <button
            onClick={() => setOpen(false)}
            className="md:hidden absolute top-4 left-4 text-white text-xl"
          >
            ✕
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          <button className="hover:text-white/700  transition duration-300 cursor-pointer w-full flex items-center gap-3 rounded-xl bg-[#f5d49b] text-slate-900 px-4 py-3">
            <MdDashboard size={18} />
            لوحة القيادة
          </button>

          <button className="hover:text-white/700  transition duration-300 cursor-pointer w-full flex items-center gap-3 px-4 py-3 text-slate-300">
            <Users size={18} />
            المستخدمون
          </button>

          <button className="hover:text-white/700  transition duration-300 cursor-pointer w-full flex items-center gap-3 px-4 py-3 text-slate-300">
            <FaGraduationCap size={18} />
            الدورات
          </button>

          <button className="hover:text-white/700  transition duration-300 cursor-pointer w-full flex items-center gap-3 px-4 py-3 text-slate-300">
            <FaTrophy size={18} />
            التحديات
          </button>

          <button className="hover:text-white/700  transition duration-300 cursor-pointer w-full flex items-center gap-3 px-4 py-3 text-slate-300">
            <HiOutlineDocumentReport size={18} />
            التقارير
          </button>

          <button className="hover:text-white/700  transition duration-300 cursor-pointer w-full flex items-center gap-3 px-4 py-3 text-slate-300">
            <Settings size={18} />
            الاعدادات
          </button>
        </nav>

        <div className=" p-4 border-t border-white/10">
          <button className="hover:text-white/700  transition duration-300  cursor-pointer w-full flex items-center gap-3 px-4 py-3 text-slate-300">
            <RiLogoutBoxRLine size={18} />
            تسجيل الخروج
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 p-4 md:p-6">

        {/* Mobile Menu */}
        <button
          onClick={() => setOpen(true)}
          className="md:hidden mb-4 text-2xl"
        >
          <HiMenu />
        </button>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <div className="h-10 w-10 rounded-lg flex items-center justify-center bg-[#0D1D2D]">
                <Users size={18} className="text-[#FFDEA5]" />
              </div>
              <span className="text-green-600 text-sm">+12%</span>
            </div>
            <p className="text-sm text-slate-500">إجمالي الطلاب</p>
            <h3 className="text-xl md:text-2xl font-bold mt-2">12,450</h3>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <div className="h-10 w-10 rounded-lg flex items-center justify-center bg-[#FED488]">
                <Star size={18} className="text-[#785A1A]" />
              </div>
              <span className="text-green-600 text-sm">4.8 من 5</span>
            </div>
            <p className="text-sm text-slate-500">متوسط التقييم</p>
            <h3 className="text-xl md:text-2xl font-bold mt-2">4.92</h3>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <div className="h-10 w-10 rounded-lg flex items-center justify-center bg-[#0D1D2D1A]">
                <BookOpen size={18} />
              </div>
              <span className="text-green-600 text-sm">+8%</span>
            </div>
            <p className="text-sm text-slate-500">ايرادات الشهر</p>
            <h3 className="text-xl md:text-2xl font-bold mt-2">45,200</h3>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <div className="h-10 w-10 rounded-lg flex items-center justify-center bg-[#FFDEA5]">
                <GraduationCap size={18} />
              </div>
              <span className="text-green-600 text-sm">معدل مرتفع</span>
            </div>
            <p className="text-sm text-slate-500">معدل النجاح</p>
            <h3 className="text-xl md:text-2xl font-bold mt-2">76%</h3>
          </div>
        </div>

        {/* Middle */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">

          {/* Courses */}
          <div className="bg-white rounded-2xl p-5 flex flex-col h-full">

            <h3 className="font-bold mb-4">الدورات الأكثر تسجيلًا</h3>

            <div className="space-y-4 flex-1">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-14 w-14 rounded-lg overflow-hidden bg-slate-200 flex-shrink-0">
                    <Image
                      src={Photo}
                      alt="Logo"
                      width={56}
                      height={56}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div>
                    <p className="font-medium">تطوير واجهات المستخدم</p>
                    <span className="text-xs text-slate-500">
                      450 طالب
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 mt-4">
              <button className="cursor-pointer w-full py-2 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition">
                عرض كافة الدورات
              </button>
            </div>
          </div>

          {/* Chart */}
          <div className="col-span-1 lg:col-span-2 bg-white rounded-2xl p-5">
            <h3 className="font-bold mb-4">نمو التسجيل</h3>

            <div className="h-72 rounded-xl border-2 border-dashed border-slate-200 flex items-center justify-center text-slate-400">
              Chart Area
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Students */}
          <div className="bg-white rounded-2xl p-5">
            <h3 className="font-bold mb-6">تفاعل الطلاب</h3>

            <div className="mb-5">
              <div className="flex justify-between text-sm mb-2">
                <span>18 - 24 سنة</span>
                <span>65%</span>
              </div>
              <div className="h-3 bg-slate-100 rounded-full">
                <div className="h-3 bg-slate-900 rounded-full" style={{ width: "65%" }} />
              </div>
            </div>

            <div className="mb-5">
              <div className="flex justify-between text-sm mb-2">
                <span>25 - 34 سنة</span>
                <span>42%</span>
              </div>
              <div className="h-3 bg-slate-100 rounded-full">
                <div className="h-3 bg-[#fcd38c] rounded-full" style={{ width: "42%" }} />
              </div>
            </div>

            <div className="mb-5">
              <div className="flex justify-between text-sm mb-2">
                <span>35+ سنة</span>
                <span>38%</span>
              </div>
              <div className="h-3 bg-slate-100 rounded-full">
                <div className="h-3 bg-[#c5c5bd] rounded-full" style={{ width: "38%" }} />
              </div>
            </div>
          </div>

          {/* Status */}
          <div className="bg-white rounded-2xl p-5">

            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold">حالة المنصة</h3>

              <div className="flex items-center gap-1 text-green-600">
                <GoDotFill className="text-xl" />
                <span className="text-sm">النظام يعمل بكفاءة</span>
              </div>
            </div>

            <div className="mb-5">
              <div className="flex justify-between text-sm mb-2">
                <span>التخزين</span>
                <span>45 / 100 TB</span>
              </div>

              <div className="h-3 bg-slate-100 rounded-full">
                <div className="h-3 w-[45%] bg-green-500 rounded-full" />
              </div>
            </div>

            <div className="flex gap-3">
              <button className="cursor-pointer px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-700 transition">
                تصدير تقرير PDF
              </button>

              <button className="cursor-pointer px-4 py-2 rounded-xl border border-[#f8af32] hover:bg-[#FFDEA5] transition">
                تحديث البيانات
              </button>
            </div>

          </div>

        </div>

      </main>
    </div>
  );
}