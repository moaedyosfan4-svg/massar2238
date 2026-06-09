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
  const [activeIndex, setActiveIndex] =useState<number | null>(null);
  const [mobileOpen, setMobileOpen] =useState(false);
  const [darkMode, setDarkMode] =useState(true);

  
 
  return (
    <AppContext.Provider
      value={{
         
   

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