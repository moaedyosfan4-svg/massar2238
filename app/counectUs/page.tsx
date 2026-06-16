"use client";
import { MdKeyboardArrowDown } from "react-icons/md";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
 
} from "lucide-react";

const faqs = [
  {
    question: "كيف يمكنني التسجيل؟",
    answer: "يمكنك التسجيل مباشرة عبر الموقع أو التواصل معنا من خلال صفحة التواصل.",
  },
  {
    question: "هل الدورات متاحة أونلاين؟",
    answer: "نعم، جميع الدورات متاحة أونلاين ويمكن حضورها من أي مكان.",
  },
  {
    question: "هل يوجد شهادات؟",
    answer: "نعم، يتم منح شهادة بعد إتمام الدورة بنجاح.",
  },
];

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="relative h-[450px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80"
          alt="Contact"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center text-white">
          <span className="mb-4 rounded-full bg-[#c69945]/20 px-5 py-2 text-sm font-medium text-[#c69945]">
            تواصل معنا
          </span>

          <h1 className="mb-4 text-4xl font-black md:text-6xl">
            كيف يمكننا مساعدتك؟
          </h1>

          <p className="max-w-2xl text-lg text-slate-200">
            نحن متواجدون دائماً للإجابة على استفساراتكم وتقديم الدعم اللازم لكم.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* Contact Cards */}
        <div className="relative z-20 -mt-20 grid gap-6 md:grid-cols-3">
          <InfoCard 
            icon={<MapPin />}
            title="مقر المنصة"
            text="دمشق - الميدان - مقابل جامع الحسن"
          />

          <InfoCard 
            icon={<Phone />}
            title="اتصل بنا"
            text="0997252065"
          />

          <InfoCard 
            icon={<Mail />}
            title="البريد الإلكتروني"
            text="mootasemzidane@gmail.com"
          />
        </div>

        {/* Contact Form Section */}
        <section className="py-20">
          {/* حاوية الفورم الفخم - متموضعة في المنتصف تماماً */}
          <div className="mx-auto max-w-5xl overflow-hidden rounded-[32px] bg-white shadow-2xl transition-all duration-300 hover:shadow-[#c69945]/10">
            <div className="grid overflow-hidden lg:grid-cols-12">
              
              {/* قسم الصورة والتفاصيل البصرية */}
              <div className="relative hidden flex-col justify-between bg-slate-900 p-12 text-white lg:col-span-5 lg:flex lg:order-1">
                {/* طبقة خلفية فخمة وعالية الوضوح */}
                <div className="absolute inset-0 opacity-40 mix-blend-normal">
                  <img
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=100"
                    alt="Modern Office Contact"
                    className="h-full w-full object-cover"
                  />
                </div>
                
                {/* طبقة لونية داكنة خفيفة لزيادة حدة وضوح النصوص البيضاء */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-slate-950/40" />
                
                {/* التوهج الديكوري الخلفي باللون الجديد */}
                <div className="absolute -right-20  -top-20 h-64 w-64 rounded-full bg-[#c69945]/20 blur-3xl" />
                <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#c69945]/10 blur-3xl" />

                <div className="relative  mt-40 z-10">
                  <span className="text-s leading-loose mr-30  font-bold uppercase tracking-widest text-[#c69945]">
                    تواصل مباشر
                  </span>
                  <h3 className="mt-2 text-3xl font-black leading-tight text-white">
                    دعنا ننقل أفكارك إلى أرض الواقع
                  </h3>
                  <p className="mt-4 text-m leading-relaxed text-slate-200">
                    املاً الاستمارة وسيقوم مستشارو المنصة بالتواصل معك خلال أقل من 24 ساعة لتقديم الدعم المخصص لك.
                  </p>
                </div>

                <div className="relative z-10 border-t border-slate-700/50 pt-8">
                  <p className="text-xs text-slate-300">جميع المراسلات آمنة ومشفرة بالكامل في نظامنا.</p>
                </div>
              </div>

              {/* قسم الفورم والحقول */}
              <div className="p-8 sm:p-12 lg:col-span-7 lg:order-2">
                <span className="block mb-2 text-xs font-bold tracking-wider text-[#c69945]">
                  يسعدنا سماع صوتك
                </span>
                <h2 className="text-3xl font-black text-slate-900">
                  أرسل رسالة مباشرة
                </h2>
                <div className="mt-3 h-1 w-16 rounded-full bg-[#c69945]" />

                <form className="mt-10 space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="block mr-1 text-xs font-bold text-slate-600">الاسم الكامل</label>
                      <input
                        type="text"
                        placeholder="الاسم الثلاثي"
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 p-4 text-sm outline-none transition focus:border-[#c69945] focus:bg-white focus:ring-4 focus:ring-[#c69945]/10"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block mr-1 text-xs font-bold text-slate-600">البريد الإلكتروني</label>
                      <input
                        type="email"
                        placeholder="example@gmail.com"
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 p-4 text-sm text-left outline-none transition focus:border-[#c69945] focus:bg-white focus:ring-4 focus:ring-[#c69945]/10"
                        dir="ltr"
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="block mr-1 text-xs font-bold text-slate-600">رقم الهاتف</label>
                      <input
                        type="text"
                        placeholder="0997252065"
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 p-4 text-sm text-left outline-none transition focus:border-[#c69945] focus:bg-white focus:ring-4 focus:ring-[#c69945]/10"
                        dir="ltr"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block mr-1 text-xs font-bold text-slate-600">نوع الاستفسار</label>
                      <select className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 p-4 text-sm outline-none transition focus:border-[#c69945] focus:bg-white focus:ring-4 focus:ring-[#c69945]/10 appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23c69945%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:1.25rem] bg-[position:left_1rem_center] bg-no-repeat pl-10">
                        <option>اختر نوع الاستفسار</option>
                        <option>الدورات التدريبية</option>
                        <option>الخدمات الاستشارية</option>
                        <option>الدعم الفني والتقني</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block mr-1 text-xs font-bold text-slate-600">رسالتك</label>
                    <textarea
                      rows={5}
                      placeholder="اكتب تفاصيل رسالتك أو استفسارك هنا..."
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 p-4 text-sm outline-none transition focus:border-[#c69945] focus:bg-white focus:ring-4 focus:ring-[#c69945]/10"
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#c69945] px-8 py-4 font-bold text-white transition duration-300 hover:bg-[#b08539] hover:shadow-lg hover:shadow-[#c69945]/20 sm:w-auto"
                    >
                      <Send size={18} />
                      إرسال الرسالة مباشرة
                    </button>
                  </div>
                </form>
              </div>

            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="pb-20">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-center text-4xl font-black">
              الأسئلة الشائعة
            </h2>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl bg-white shadow-sm"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="flex w-full items-center justify-between p-5"
                  >
                    <span>{faq.question}</span>

                    {openFaq === index ? (
                      <MdKeyboardArrowDown size={20} className="text-[#c69945]" />
                    ) : (
                      <MdOutlineKeyboardArrowUp size={18} className="text-[#c69945]" />
                    )}
                  </button>

                  {openFaq === index && (
                    <div className="border-t px-5 py-4 text-slate-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="pb-24">
          <div className="overflow-hidden rounded-[32px] bg-white shadow-xl">
            <iframe
              src="https://maps.google.com/maps?q=Damascus&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-[450px] w-full"
              title="Damascus Map"
            />
          </div>
        </section>
      </div>
    </main>
  );
}

function InfoCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <div className="mb-5 flex justify-center">
        <div className="rounded-2xl bg-[#c69945]/10 p-4 text-[#c69945]">
          {icon}
        </div>
      </div>

      <h3 className="mb-2 text-center text-xl font-bold">
        {title}
      </h3>

      <p className="text-center text-slate-500">
        {text}
      </p>
    </div>
  );
}