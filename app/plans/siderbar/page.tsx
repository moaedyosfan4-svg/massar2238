// app/course/[id]/lesson/[lessonId]/page.tsx

export default function LessonPage() {
  const lessons = [
    {
      id: 1,
      title: "مقدمة في عالم UI/UX",
      duration: "15 دقيقة",
      completed: true,
    },
    {
      id: 2,
      title: "فهم قيم المستخدم",
      duration: "22 دقيقة",
      completed: true,
    },
    {
      id: 3,
      title: "مبادئ التسلسل الهرمي البصري",
      duration: "45 دقيقة",
      active: true,
    },
    {
      id: 4,
      title: "الألوان وتأثيرها",
      duration: "38 دقيقة",
      locked: true,
    },
    {
      id: 5,
      title: "اختيار الخطوط",
      duration: "30 دقيقة",
      locked: true,
    },
  ];

  return (
    <div dir="rtl" className="min-h-screen bg-[#f6f4ef]">
      <div className="mx-auto max-w-7xl p-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Main Content */}
          <div className="col-span-12 lg:col-span-8">
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
              {/* Video */}
              <div className="relative aspect-video bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1496171367470-9ed9a91ea931"
                  alt=""
                  className="h-full w-full object-cover opacity-70"
                />

                <button className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#E5C16A] text-3xl">
                  ▶
                </button>

                <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-4">
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-white">
                      45:00 / 12:45
                    </span>

                    <div className="h-1 flex-1 rounded bg-white/20">
                      <div className="h-full w-2/3 rounded bg-[#E5C16A]" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Lesson Info */}
              <div className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <button className="rounded-lg border border-[#E5C16A] px-4 py-2 text-sm text-[#B18A2F]">
                    ⭐ تقييم الدرس
                  </button>

                  <div className="text-right">
                    <h1 className="font-bold text-slate-900">
                      الدرس الرابع: مبادئ التسلسل الهرمي البصري
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                      دروس تصميم تجربة وواجهة المستخدم المتقدمة • 45 دقيقة
                    </p>
                  </div>
                </div>

                {/* Tabs */}
                <div className="mb-6 flex gap-8 border-b">
                  <button className="border-b-2 border-[#E5C16A] pb-3 font-medium text-[#B18A2F]">
                    وصف الدرس
                  </button>

                  <button className="pb-3 text-slate-500">
                    المصادر والملفات
                  </button>

                  <button className="pb-3 text-slate-500">
                    ملاحظات
                  </button>
                </div>

                <div className="leading-8 text-slate-600">
                  في هذا الدرس العملي، ستتعرف على كيفية توجيه عين المستخدم
                  عبر الواجهة باستخدام مبادئ التسلسل الهرمي البصري،
                  واستعمال الحجم والألوان والمحاذاة والمسافات لإنشاء
                  واجهات أكثر وضوحاً وسهولة في الاستخدام.
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="col-span-12 lg:col-span-4">
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="rounded-xl bg-slate-900 p-4 text-white">
                <div className="mb-3 flex justify-between text-sm">
                  <span>12 / 3</span>
                  <span>محتوى الدورة</span>
                </div>

                <div className="h-2 rounded bg-white/20">
                  <div className="h-full w-3/4 rounded bg-[#E5C16A]" />
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {lessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className={`rounded-xl border p-4 transition ${
                      lesson.active
                        ? "border-[#E5C16A] bg-[#FFF8E7]"
                        : "border-gray-100 bg-gray-50"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-medium">
                          {lesson.id}. {lesson.title}
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                          {lesson.duration}
                        </p>
                      </div>

                      {lesson.completed && (
                        <div className="text-green-600">✓</div>
                      )}

                      {lesson.locked && (
                        <div className="text-slate-400">🔒</div>
                      )}

                      {lesson.active && (
                        <div className="text-[#B18A2F]">◉</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <button className="mt-6 w-full rounded-xl bg-black py-4 text-white">
                ← الدرس التالي
              </button>

              <div className="mt-5 flex items-center justify-between rounded-xl bg-gray-100 p-4">
                <span>2450 نقطة</span>
                <span>12 يوم</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}