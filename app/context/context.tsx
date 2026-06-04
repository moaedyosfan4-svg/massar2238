"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  Dispatch,
  SetStateAction,
} from "react";

type Course = {
  id: number;
  title: string;
  type: string;
  price: string;
  students: string;
  instructor: string;
  hours: string;
  level: string;
  image: string;
};

type TypeLabel = {
  frontend: string;
  backend: string;
  ai: string;
  cyber: string;
  uiux: string;
  mobile: string;
};

type AppContextType = {
  courses: Course[];
 

  user: any;
  setUser: Dispatch<SetStateAction<any>>;

  activeIndex: number | null;
  setActiveIndex: Dispatch<SetStateAction<number | null>>;

  mobileOpen: boolean;
  setMobileOpen: Dispatch<SetStateAction<boolean>>;

  darkMode: boolean;
  setDarkMode: Dispatch<SetStateAction<boolean>>;
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState(null);
  const [activeIndex, setActiveIndex] =
    useState<number | null>(null);
  const [mobileOpen, setMobileOpen] =
    useState(false);
  const [darkMode, setDarkMode] =
    useState(true);

  const courses: Course[] = [
    {
      id: 1,
      title: "تطوير واجهات المستخدم React",
      type: "frontend",
      price: "250",
      students: "1200",
      instructor: "م. محمد حسن",
      hours: "80 ساعة",
      level: "متوسط",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "أساسيات الذكاء الاصطناعي",
      type: "ai",
      price: "320",
      students: "850",
      instructor: "د. أحمد العلي",
      hours: "90 ساعة",
      level: "متقدم",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "تعلم الأمن السيبراني",
      type: "cyber",
      price: "410",
      students: "670",
      instructor: "م. سارة خالد",
      hours: "110 ساعة",
      level: "مبتدئ",
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 4,
      title: "تطوير Back-End مع Node.js",
      type: "backend",
      price: "300",
      students: "980",
      instructor: "م. علي يوسف",
      hours: "100 ساعة",
      level: "متوسط",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 5,
      title: "UI/UX Design من الصفر",
      type: "uiux",
      price: "270",
      students: "1100",
      instructor: "م. ريم أحمد",
      hours: "70 ساعة",
      level: "مبتدئ",
      image:
        "https://images.unsplash.com/photo-1559028012-481c04fa702d?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 6,
      title: "تطوير تطبيقات الموبايل",
      type: "mobile",
      price: "350",
      students: "900",
      instructor: "م. خالد منصور",
      hours: "95 ساعة",
      level: "متقدم",
      image:
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop",
    },
  ];

 
  return (
    <AppContext.Provider
      value={{
        courses,
   

        user,
        setUser,

        activeIndex,
        setActiveIndex,

        mobileOpen,
        setMobileOpen,

        darkMode,
        setDarkMode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error(
      "useAppContext must be used inside AppProvider"
    );
  }

  return context;
}