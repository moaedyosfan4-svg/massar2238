"use client";
import { Search } from "lucide-react";
import { useAppContext } from "@/app/context/context";
export default function Challenges() {
   
  const challenges = [
    {
      title: "UI UX App",
      level: "سهل",
      image:
        "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=1200&q=80",
      description:
        "تصميم واجهة مستخدم احترافية لتطبيق حديث مع التركيز على تجربة المستخدم.",
      requirements: ["مبادئ UI الأساسية", "ألوان وخطوط", "Figma Basics"],
      task: "تصميم 3 شاشات لتطبيق موبايل مع Prototype بسيط.",
    },
    {
      title: "Data Analysis",
      level: "متوسط",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
      description:
        "تحليل بيانات حقيقية وإنشاء Dashboard تفاعلي باستخدام أدوات التحليل.",
      requirements: ["Excel", "Python Basics", "Pandas"],
      task: "تحليل ملف بيانات وإنشاء Dashboard يوضح أهم النتائج.",
    },
    {
      title: "E-Commerce Dashboard",
      level: "صعب",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
      description:
        "بناء لوحة تحكم كاملة لمتجر إلكتروني مع إحصائيات وتقارير متقدمة.",
      requirements: ["React", "API Integration", "Charts"],
      task: "تطوير Dashboard متكاملة تعرض الطلبات والمبيعات والإحصائيات.",
    },
  ];

  const categories = [
    "الكل",
    "واجهات",
    "تحليل بيانات",
    "برمجة",
    "UI/UX",
    "React",
  ];
const { darkMode } = useAppContext();
  return (
    <main
      dir="ltr"
      className={`min-h-screen ${darkMode?"bg-[#F6F4F0] text-[#0B1232]":"bg-[#0c233b] "} `}
    >
      {/* Filters & Search */}
      <section className="container mt-16 mx-auto px-20">
        <div className="bg-white border border-[#C5A059]/20 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div dir="rtl" className="flex flex-wrap gap-4">
            {categories.map((item) => (
              <button
                key={item}
                className={`px-4 py-2 rounded-full border ${darkMode?" border-[#0B1232] text-[#142058de] hover:bg-[#0b132bd3] hover:text-white ":"border-[#C5A059] text-[#0B1232] hover:bg-[#C5A059] hover:text-white"} transition-all duration-300 cursor-pointer`}
              >
                {item}
              </button>
            ))}
          </div>

          <div dir="rtl" className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600"
            />
            <input
              type="text"
              placeholder="ابحث عن التحدي"
              className={`w-full ${darkMode?"focus:border-[#2740ad] border-2":"focus:border-[#fba80e] border-2 border-[#C5A059]"}  pr-3 pl-10 py-2  rounded-full  focus:outline-none `}
            />
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className={`text-4xl font-bold ${darkMode?"text-[#0B1232]":"text-[#e2b156]"} `}>
            تحديات مميزة هذا الأسبوع
          </h2>

          <p className={`mt-3 font-bold  ${darkMode?"text-[#0B1232]/70":"text-[#ffffff]"} `}>
            اختر التحدي المناسب وابدأ رحلة التعلم
          </p>
        </div>

        <div
          dir="rtl"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {challenges.map((challenge) => (
            <div
              key={challenge.title}
              className="bg-white border border-[#C5A059]/20 rounded-3xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 hover:border-[#C5A059] transition-all duration-300 cursor-pointer"
            >
              <img
                src={challenge.image}
                alt={challenge.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">
                <div className="flex justify-between mb-5">
                  <span className="bg-[#C5A059]/15 text-[#C5A059] font-bold border border-[#C5A059] text-sm px-3 py-1 rounded-full">
                    {challenge.level}
                  </span>
                </div>

                <h3 className="text-2xl font-bold mb-4 text-[#0B1232]">
                  {challenge.title}
                </h3>

                <p className="leading-7 text-[#0B1232]/75 mb-5">
                  {challenge.description}
                </p>

                {/* الشروط */}
                <div className="mb-5">


                  <div className="flex flex-wrap gap-2">
                    {challenge.requirements?.map((req) => (
                      <span
                        key={req}
                        className="bg-gray-100 border border-gray-200 text-sm px-3 py-1 rounded-full"
                      >
                        {req}
                      </span>
                    ))}
                  </div>
                </div>

   

                <button className="mt-5 font-semibold text-[#C5A059] hover:text-[#B08D4A] transition-colors cursor-pointer">
                  التفاصيل ←
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

          
{/* Steps */}
<section dir="rtl" className="py-24 overflow-hidden">
  <div className="container mx-auto px-6">
    <div className="text-center mb-20">
      <h2 className={`text-5xl font-bold ${darkMode?"text-[#0B1232] ":"text-[#ffffff] "}`}>
        كيف تبني <span className="text-[#C5A059]">خبرتك</span> معنا؟
      </h2>

      <p className={`mt-4 ${darkMode?"text-[#0B1232] ":"text-[#ffffff] "}  text-lg`}>
        طريقك الواضح من التعلم النظري إلى الإنجاز العملي الموثق
      </p>
    </div>

    
   <div dir="rtl" className="relative">
  {/* الخط الواصل */}
  <div className="hidden lg:block absolute top-14 left-[12%] right-[12%] h-[2px] bg-[#C5A059]/40" />

  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
    {[
      {
        number: 1,
        title: "اختر تحدياً",
        desc: "تصفح التحديات المتنوعة واختر ما يناسب مسارك ومستوى مهاراتك.",
        icon: "🖱️",
      },
      {
        number: 2,
        title: "اعمل على الحل",
        desc: "حمّل متطلبات المشروع وابدأ العمل باستخدام أدواتك المفضلة.",
        icon: "💻",
      },
      {
        number: 3,
        title: "سلّم مشروعك",
        desc: "ارفع حلك للمنصة لتلقي التقييم والتغذية الراجعة من الخبراء.",
        icon: "📤",
      },
      {
        number: 4,
        title: "عزز سيرتك",
        desc: "أضف المشروع لمعرض أعمالك واكسب نقاطاً تزيد فرصك المهنية.",
        icon: "💼",
      },
    ].map((item) => (
      <div
        key={item.number}
        className="group relative text-center cursor-pointer transition-all duration-500 hover:-translate-y-3"
      >
        {/* البطاقة */}
        <div
          className={`relative mx-auto w-28 h-28 rounded-3xl border shadow-lg flex items-center justify-center transition-all duration-500
          ${
            item.number === 4
              ? "bg-[#C5A059] border-[#C5A059] group-hover:shadow-2xl"
              : "bg-white border-[#C5A059]/40 group-hover:border-[#C5A059] group-hover:shadow-2xl"
          }`}
        >
          <span className="text-4xl transition-transform duration-500 group-hover:scale-125">
            {item.icon}
          </span>

          {/* الرقم */}
          <div
            className={`absolute -top-3 -right-3 w-11 h-11 rounded-full font-bold flex items-center justify-center shadow-md
            ${
              item.number === 4
                ? "bg-[#0B1232] text-[#C5A059] border-[#C5A059]"
                : "bg-[#C5A059] text-[#0B1232]"
            }`}
          >
            {item.number}
          </div>
        </div>

        <h3
          className={`mt-8 text-2xl  font-bold transition-colors duration-300
        ${
    item.number === 4
      ? darkMode
        ?"text-[#C5A059]" 
        : "text-[#C5A059]"
      : darkMode
        ? "text-[#212024]"
        : "text-[#ffffff]  "
  }
            group-hover:text-[#C5A059]`}
        >
          {item.title}
        </h3>

        <p className={`mt-3 ${darkMode?"text-[#0B1232]/70":"text-[#c4c4c4]"}  leading-7 max-w-xs mx-auto`}>
          {item.desc}
        </p>
      </div>
    ))}
  </div>
</div>
  </div>
</section>
{/* CTA */}
<section className="py-24">
  <div className="container mx-auto px-6">
    <div className={`group max-w-4xl mx-auto ${darkMode?"bg-white/90":"bg-[#e4e3e3]"} border-2 border-[#C5A059] shadow-xl rounded-3xl p-12 text-center transition-all duration-500 hover:bg-[#0B1232] hover:ring-1 hover:ring-[#C5A059] hover:shadow-2xl hover:-translate-y-2 cursor-pointer`}>

      <h2 className="text-4xl font-bold text-[#0B1232] group-hover:text-white transition-colors duration-500">
        مستعد لتحدي <span className="text-[#C5A059]">نفسك؟</span>
      </h2>

      <p className="mt-5 text-2xl text-[#0B1232]/75 group-hover:text-white/80 transition-colors duration-500">
        انضم إلى مجتمع المطورين وابدأ بتنفيذ مشاريع حقيقية تبني خبرتك
      </p>

      <button className="mt-8 bg-[#C5A059] hover:bg-[#B08D4A] text-white px-8 py-4 rounded-xl transition-all duration-300 cursor-pointer hover:scale-110 hover:shadow-lg active:scale-95">
        ابدأ رحلتك الآن
      </button>

    </div>
  </div>
</section>

    </main>
  );
}