"use client";

import Image from "next/image";
import { useState } from "react";
import { useAppContext } from "@/app/context/context";



export default function PlansPage() {
   const { courses } = useAppContext();
  const [filter, setFilter] = useState("all");
  const filteredCourses =
    filter === "all"
      ? courses
      : courses.filter((c) => c.type === filter);

  const filters = [
    { key: "all", label: "الكل" },
    { key: "ai", label: "ذكاء اصطناعي" },
    { key: "cyber", label: "أمن سيبراني" },
    { key: "frontend", label: "فرونت اند" },
    { key: "backend", label: "باك اند" },
    { key: "uiux", label: "UI/UX" },
    { key: "mobile", label: "موبايل" },
  ];

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-gradient-to-b from-[#F7F5F1] to-[#ECE9E3] px-6 py-14"
    >
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-[#0B132B]">
          اختر مسارك التقني
        </h1>

        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
          تجربة تعليمية مصممة بأسلوب بصري احترافي يليق بالمستقبل.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border
              ${
                filter === f.key
                  ? "bg-[#0B132B] text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3 max-w-7xl mx-auto">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            className="group relative rounded-3xl overflow-hidden bg-white shadow-md hover:-translate-y-2 hover:shadow-xl transition"
          >
            {/* Image */}
            <div className="relative h-40 w-full overflow-hidden">
              <Image
                src={course.image}
                alt={course.title}
                fill
                unoptimized
                className="object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

              {/* PRICE (LEFT) */}
              <div className="absolute top-3 left-3 bg-white/90 px-2 py-1 rounded-full text-xs font-bold text-[#0B132B]">
                {course.price}$
              </div>

              {/* TYPE (RIGHT) */}
              <div className="absolute top-3 right-3 bg-[#0B132B]/80 text-white px-3 py-1 rounded-full text-xs font-medium">
                {course.type}
              </div>
            </div>

            {/* Body */}
            <div className="p-4">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs px-2 py-1 rounded-full bg-[#F0EDE6]">
                  👥 {course.students}
                </span>

                <span className="text-xs font-semibold text-[#C5A059]">
                  ⭐ 4.9
                </span>
              </div>

              <h3 className="text-lg font-extrabold text-[#0B132B] mb-3">
                {course.title}
              </h3>

              {/* META */}
              <div className="space-y-3 mb-4 text-sm">
                <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-gray-50 border border-gray-200">
                  <span className="text-xl">👨‍🏫</span>
                  <div>
                    <p className="text-xs text-gray-500">المدرب</p>
                    <p className="text-base font-bold tracking-wide text-[#0B132B]">
                      {course.instructor}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-gray-50 border border-gray-200">
                  <span className="text-xl">⏱</span>
                  <div>
                    <p className="text-xs text-gray-500">عدد الساعات</p>
                    <p className="text-base font-bold tracking-wide text-[#0B132B]">
                      {course.hours}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-gray-50 border border-gray-200">
                  <span className="text-xl">📊</span>
                  <div>
                    <p className="text-xs text-gray-500">المستوى</p>
                    <p className="text-base font-bold tracking-wide text-[#0B132B]">
                      {course.level}
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <button className="w-full py-2.5 rounded-2xl text-sm bg-[#0B132B] text-white font-semibold hover:bg-[#C5A059] transition">
                ابدأ التعلم
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}