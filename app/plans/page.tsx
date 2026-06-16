"use client";

import Image from "next/image";
import { useState, forwardRef } from "react";
import { useAppContext } from "@/app/context/context";
const courses = [
  {
    id: 1,
    title: "تتطوير واجهات المستخدم React",
    type: "frontend",
    price: "250",
    students: "1200",
    instructor: "م. محمد حسن",
    instructorImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    hours: "80  ساعة تدريبية ",
    level: " متوسط",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "أساسيات الذكاء الاصطناعي",
    type: "ai",
    price: "320",
    students: "850",
    instructor: "د. أحمد العلي",
    instructorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    hours: "90  ساعة تدريبية ",
    level: " متقدم",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "تعلم الأمن السيبراني",
    type: "cyber",
    price: "410",
    students: "670",
    instructor: "م. سارة خالد",
    instructorImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    hours: "110  ساعة تدريبية ",
    level: "مبتدئ",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "تطوير Back-End مع Node.js",
    type: "backend",
    price: "300",
    students: "980",
    instructor: "م. علي يوسف",
    instructorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    hours: "100  ساعة تدريبية ",
    level: "متوسط",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "UI/UX Design من الصفر",
    type: "uiux",
    price: "270",
    students: "1100",
    instructor: "م. ريم أحمد",
    instructorImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
    hours: "70  ساعة تدريبية ",
    level: "مبتدئ",
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "تطوير تطبيقات الموبايل",
    type: "mobile",
    price: "350",
    students: "900",
    instructor: "م. خالد منصور",
    instructorImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    hours: "95  ساعة تدريبية ",
    level: " متقدم",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop",
  },
];

const filters = [
  { key: "all", label: "الكل" },
  { key: "ai", label: "ذكاء اصطناعي" },
  { key: "cyber", label: "أمن سيبراني" },
  { key: "frontend", label: "فرونت اند" },
  { key: "backend", label: "باك اند" },
  { key: "uiux", label: "UI/UX" },
  { key: "mobile", label: "موبايل" },
];

const PlansPage = forwardRef<HTMLDivElement>((props, ref) => {
  const [filter, setFilter] = useState("all");
 const { darkMode } = useAppContext();
  const filteredCourses =
    filter === "all" ? courses : courses.filter((c) => c.type === filter);

  return (
    <div
      ref={ref}
      dir="rtl"
      className={`min-h-screen ${darkMode?"bg-gradient-to-b  from-[#F7F5F1] to-[#ECE9E3]":"bg-gradient-to-b  bg-[#0c233b] bg-[#112B46]"}    px-6 py-14`}
    >
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className={`text-4xl font-extrabold ${darkMode?"text-[#0B132B]":"text-[#ebb551]"} `}>
          اختر مسارك التقني
        </h1>
        <p className={`mt-3 text-gray-600 ${darkMode?"text-gray-600 ":"text-white"} max-w-2xl mx-auto`}>
          تجربة تعليمية مصممة بأسلوب بصري احترافي يليق بالمستقبل.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap  justify-center gap-3 mb-10">
        {filters.map((f) => (
        <button
  key={f.key}
  onClick={() => setFilter(f.key)}
  className={`cursor-pointer px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
    filter === f.key
      ? darkMode
        ?"bg-[#0B132B] text-white border-[#0B132B]" 
        : "bg-[#ebb551] text-[#0B132B] border-[#c59843]"
      : darkMode
        ? "bg-white text-gray-700 border-[#05203a] hover:bg-gray-100"
        : "bg-[#242424a2] text-white border-[#c59843b0] hover:bg-[#05203a]"
  }`}
>
  {f.label}
</button>
        ))}
      </div>

      {/* Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            className={`group ${darkMode?"border-[#d6c9c9] border-2":"border-[#ebb551] border-2"} bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-100 `}
          >
            {/* Image Container with Overflow Hidden */}
            <div className="relative h-44 w-full overflow-hidden">
              <Image
                src={course.image}
                alt={course.title}
                fill
                unoptimized
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />

              {/* Category Badge */}
              <div className={`absolute top-3 right-3 ${darkMode?"bg-[#0B132B]/90  text-white ":"bg-[#f5b235d2]  text-[#13161f]"}  text-xs px-3 py-1 rounded-full z-10`}>
                {filters.find((f) => f.key === course.type)?.label}
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              {/* Rating */}
              <div className="flex items-center justify-end gap-1 text-sm mb-2">
                <span className="text-[#f3af31] text-xl">★</span>
                <span className="font-semibold ml-auto text-gray-700">4.9</span>
                <span className="text-gray-500">
                  {course.students} طالب
                </span>
              </div>

              {/* Title */}
              <h3 className="font-bold text-[#0B132B] text-2xl leading-7 mb-3 line-clamp-2">
                {course.title}
              </h3>

              {/* Instructor & Hours Section */}
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-300">
                {/* جهة اليمين: معلومات المدرب (الاسم والصورة) */}
                <div className="flex items-center gap-2">
                  {/* Instructor Avatar Image */}
                  <div className="relative w-7 h-7 rounded-full overflow-hidden border border-gray-200 shadow-sm">
                    <Image
                      src={course.instructorImage}
                      alt={course.instructor}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-700">
                      {course.instructor}
                    </p>
                  </div>
                </div>

                {/* جهة اليسار: عدد الساعات */}
                <div className="flex items-center font-bold gap-1 text-gray-400">
                  <span className="text-xs font-bold text-gray-500">
                    {course.hours}
                  </span>
                </div>
              </div>

              {/* Price & Register Action Footer */}
              <div className="p-5 pt-0">
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  {/* زر سجل الآن الفخم مع الأنيميشن والمؤشر التفاعلي */}
                  <button className={`group/btn relative flex items-center  ${darkMode?"hover:bg-[#0B132B]  bg-black":"hover:bg-[#ac7e2b]  bg-[#070b1a] "} gap-2 text-white text-sm font-bold px-6 py-2.5 rounded-full transition-all duration-300 ease-out cursor-pointer   hover:pl-5 hover:pr-7 hover:scale-[1.03] active:scale-[0.97] shadow-sm hover:shadow-xl hover:shadow-[#0B132B]/20`}>
                    {/* سهم تفاعلي ينزلق ويظهر بسلاسة عند تمرير الماوس */}
                    <span className="order-last transform transition-all duration-300 -translate-x-1 opacity-0 group-hover/btn:translate-x-0 group-hover/btn:opacity-100">
                      <svg 
                        className="w-4 h-4 text-white" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2.5" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                      </svg>
                    </span>
                    <span>سجل الآن</span>
                  </button>

                  {/* قسم عرض السعر */}
                  <div className="flex items-baseline gap-0.5">
                    <span className={`text-2xl font-black ${darkMode?"text-[#0B132B]":"text-[#ac7e2b]"} `}>
                      {course.price}
                    </span>
                    <span className={`text-xl font-bold ${darkMode?"text-gray-500":"text-[#a5854a] "}  `}>$</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

PlansPage.displayName = "PlansPage";
export default PlansPage;
