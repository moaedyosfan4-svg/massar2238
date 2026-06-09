"use client";

import Image from "next/image";
import imageHome from "./Imag/image 215.png";
import web from "./Imag/web.png";
import scurity from "./Imag/scurity.png";
import Ai from "./Imag/AI.png";

import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { IoIosArrowBack } from "react-icons/io";

import { useAppContext } from "@/app/context/context";

import {
  FaBookOpen,
  FaUsers,
  FaCertificate,
} from "react-icons/fa";

export default function HomePage() {
  const { darkMode } = useAppContext();

  const pageDark = !darkMode;

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const courses = [
    { title: "دورة التصميم", image: web },
    { title: "دورة البرمجة", image: Ai },
    { title: "دورة التسويق", image: scurity },
  ];

  return (
    <main
      dir="rtl"
      className={`font-sans transition-all duration-300 ${
        pageDark ? "bg-[#112B46] text-[#E0E1DD]" : "bg-[#f5f4ef] text-[#111]"
      }`}
    >
      {/* Hero */}
      <section
        className={`w-full min-h-screen flex items-center px-6 md:px-16 ${
          pageDark ? "bg-[#0d2446]" : "bg-[#e8e9e6]"
        }`}
      >
        <div className="grid md:grid-cols-2 gap-10 items-center w-full">

          <div className="space-y-6 pr-10">
            <h1 className={`text-4xl md:text-5xl font-black leading-[10px] ${darkMode?"text-[#000000]":"text-[#ffffff]"}`}>
              ارسم مسارك نحو
            </h1>

            <h1 className={`text-4xl md:text-5xl font-black leading-[60px] ${darkMode?"text-[#a37f3b]":"text-[#c69945]"}`}>
              الاحتراف الأكاديمي
            </h1>

            <p className={pageDark ? "text-[#cfcfcf]" : "text-[#666]"}>
              منصة تعليمية متكاملة تدمج بين الجدية الأكاديمية ومتعة التعلم التفاعلي.
            </p>

            <p className={pageDark ? "text-[#cfcfcf]" : "text-[#666]"}>
              انضم لأكثر من 50,000 طالب وبدأ رحلة تطوير مهاراتك اليوم.
            </p>

            <div className="flex gap-4">
              <button className=" cursor-pointer border border-[#c69945] text-[#c69945] px-6 py-3 rounded-xl hover:bg-[#C5A059] hover:text-white active:scale-[0.98] transition-transform duration-100">
                استكشف الدورات
              </button>

              <button className="cursor-pointer bg-[#0b1d39] text-white px-6 py-3 rounded-xl active:scale-[0.98] transition-transform duration-100">
                ابدأ الآن
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <Image
              src={imageHome}
              alt="hero"
              width={450}
              height={400}
              className="rounded-2xl object-cover"
            />
          </div>

        </div>
      </section>

      {/* Why Us */}
      <section
  className={`px-6 md:px-16 py-16 ${
    pageDark ? "bg-[#0B132B]" : "bg-[#f5f4ef]"
  }`}
>
 

        <h2 className={`text-3xl font-bold text-center mb-2 ${
          pageDark ? "text-[#E0E1DD]" : "text-[#111]"
        }`}>
          لماذا تختار مسار؟
        </h2>

        <p className={`text-2xl text-center mb-8 ${
          pageDark ? "text-[#cfcfcf]" : "text-[#111]"
        }`}>
          نقدم لك بيئة تعليمية مصممة خصيصاً للنجاح
        </p>

        <div className="grid md:grid-cols-3 gap-6">

          <div className={`relative rounded-2xl p-8 text-center border-1 border-[#c69945]
            hover:-translate-y-3 active:scale-[0.98] transition-all duration-300
            hover:shadow-2xl hover:border-b-6 hover:border-[#c69945]
            ${pageDark ? "bg-[#0d2446]" : "bg-white"}`}>

            <FaBookOpen className={`mx-auto text-4xl   ${
              pageDark ? "  text-[#f1b74b]" : " text-[#c69945]"
         }`}  />

            <h3 className="text-xl font-bold mt-5 mb-3 text-[#c69945]">
              مسارات مخصصة
            </h3>

            <p className={pageDark ? "text-[#cfcfcf]" : "text-[#666]"}>
              خوارزميات ذكية ترسم لك المسار الأنسب بناءً على
              مهاراتك الحالية وأهدافك المستقبلية.
            </p>
          </div>

          <div className={`relative rounded-2xl p-8 text-center border-1 border-[#c69945]
            hover:-translate-y-3 active:scale-[0.98] transition-all duration-300
            hover:shadow-2xl hover:border-b-6 hover:border-[#c69945]
            ${pageDark ? "bg-[#0d2446]" : "bg-white"}`}>

            <FaUsers className={`mx-auto text-4xl   ${
              pageDark ? "  text-[#f1b74b]" : " text-[#c69945]"
         }`} />

            <h3 className="text-xl font-bold mt-5 mb-3 text-[#c69945]">
              تحديات محفزة
            </h3>

            <p className={pageDark ? "text-[#cfcfcf]" : "text-[#666]"}>
              نظام نقاط وأوسمة متكامل يجعل من كل درس مغامرة ممتعة تدفعك للإنجاز.
            </p>
          </div>

          <div className={`relative rounded-2xl p-8 text-center border-1 border-[#c69945]
            hover:-translate-y-3 active:scale-[0.98] transition-all duration-300
            hover:shadow-2xl hover:border-b-6 hover:border-[#c69945]
            ${pageDark ? "bg-[#0d2446]" : "bg-white"}`}>

            <FaCertificate className={`mx-auto text-4xl   ${
              pageDark ? " text-[#f1b74b]" : " text-[#c69945]"
         }`} />

            <h3 className="text-xl font-bold mt-5 mb-3 text-[#c69945]">
              شهادات معتمدة
            </h3>

            <p className={pageDark ? "text-[#cfcfcf]" : "text-[#666]"}>
              احصل على شهادات احترافية موثقة تعزز من سيرتك الذاتية في سوق العمل العالمي.
            </p>
          </div>

        </div>
      </section>
               {/* Courses */}
      <section className={`px-4 md:px-16 py-16 ${darkMode?"bg-[#f5f4ef]":"bg-[#0B132B]"}`}>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">

          <h2 className={`text-3xl md:text-4xl font-bold ${
            pageDark ? "text-[#E0E1DD]" : "text-[#111]"
          }`}>
            المسارات التعليمية
          </h2>

           <button className="group flex items-center justify-center md:justify-start gap-1 text-[#c69945] relative cursor-pointer w-fit mx-auto md:mx-0">
      عرض جميع المسارات
      <IoIosArrowBack className="w-4 h-4" />
      <span className="absolute bottom-[-4px] right-0 w-0 h-[2px] bg-[#c69945] transition-all duration-300 group-hover:w-full"></span>
    </button>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {courses.map((course, index) => (
            <div
              key={index}
              className={`
                group relative overflow-hidden rounded-[30px]
                transition-all duration-500 hover:-translate-y-2
                hover:shadow-[0_20px_50px_rgba(0,0,0,0.18)]
                border-2 border-[#c69945]
                active:scale-[0.98]
                ${pageDark ? "bg-[#0d2446]" : "bg-[#f5f4ef]"}
              `}
            >
              <Image
                src={course.image}
                alt={course.title}
                width={500}
                height={300}
                className="w-full h-[180px] object-cover group-hover:scale-105 transition-all duration-700"
              />

              <div className="relative p-5">

                <div className="flex items-center justify-between mb-3">
                  <span className={pageDark ? "text-[#cfcfcf]" : "text-[#666]"}>مدة الدورة</span>

                  <span className= {`${pageDark ? "text-[#d4af37]" : "text-[#080000]"} text-base font-extrabold group-hover:text-[#d4af37] transition-all duration-500`}>
                    32 ساعة
                  </span>
                </div>

                <h2 className={`text-[22px] leading-[38px] ${pageDark ? "text-[#d4af37]" : "text-[#080000]"} font-black  mb-3 group-hover:text-[#d4af37] transition-all duration-500"`}>
                  {course.title}
                </h2>

                <p className={`text-l font-bold leading-10 mb-3 ${
                  pageDark ? "text-[#cfcfcf]" : "text-[#555]"
                }`}>
                  تعلم بناء واجهات احترافية وتجارب مستخدم حديثة بأسلوب عصري وفخم.
                </p>

                <button className="cursor-pointer w-full mt-5 bg-[#f3b33bd8] hover:bg-[#d6af5b] text-white/80 hover:text-black py-3 rounded-2xl text-sm font-black transition-all duration-500 shadow-md hover:shadow-[0_10px_25px_rgba(212,175,55,0.35)] active:scale-[0.98]">
                  عرض التفاصيل
                </button>

              </div>
            </div>
          ))}

        </div>
      </section>
      {/* Stats */}
      <div className={`${darkMode?"bg-[#f5f4ef]":"bg-[#0B132B]"}`}>
      <section ref={ref} className={`${darkMode? "bg-[#ffffff]":"bg-[#112B46]"}  mx-5 py-20 px-6 md:px-10  border-b-6 border-t-2 border-l-2 border-r-2 border-[#f3b33b] rounded-xl `}>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center ">

          <div>
            <h2 className="text-5xl font-black text-[#f3b33b]">
              {inView && <CountUp end={50} />}K+
            </h2>
            <p className="text-xl pt-4">طالب</p>
          </div>

          <div>
            <h2 className="text-5xl font-black text-[#f3b33b]">
              {inView && <CountUp end={120} />}+
            </h2>
            <p className="text-xl pt-4">دورة</p>
          </div>

          <div>
            <h2 className="text-5xl font-black text-[#f3b33b]">
              {inView && <CountUp end={15} />}K+
            </h2>
            <p className="text-xl pt-4">شهادة</p>
          </div>

          <div>
            <h2 className="text-5xl font-black text-[#f3b33b]">
              {inView && <CountUp end={98} />}%
            </h2>
            <p className="text-xl pt-4">رضا العملاء</p>
          </div>

        </div>
      </section>
      </div>
   

      {/* CTA */}
      
        <section className={`px-4 md:px-16 py-20 ${darkMode?"bg-[#f5f4ef]":"bg-[#0B132B]"}`}>

        <div className={`  ${pageDark ? " bg-[#f1ce8f]" : "bg-[#FED48838]"}  rounded-3xl p-6 md:p-10 text-center text-white border-4 border-[#c69945] w-full`}>

          <h2 className="text-2xl md:text-4xl text-[#112B46] font-bold mb-6 leading-[50px]">
            هل أنت مستعد لبدء رحلتك؟
          </h2>

          <p className="text-[#112B46] mb-8 leading-8 md:leading-9 text-sm md:text-lg max-w-[900px] mx-auto font-normal">
            سجل الآن واحصل على وصول غير محدود لأول 3 دروس
            في أي مسار تختار. انضم للنخبة اليوم.
          </p>

          <button className={`  ${pageDark ? " bg-[#112B46]  " : "bg-[#c69945]"} cursor-pointer text-white px-6 md:px-8 py-3 rounded-xl text-base font-bold hover:opacity-90 active:scale-[0.98] transition-transform duration-100`}>
            أنشئ حسابك المجاني
          </button>

        </div>

      </section>

    </main>
  );
}