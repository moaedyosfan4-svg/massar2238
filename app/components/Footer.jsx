"use client"
import Image from "next/image";
import logo from "../masar-logo.png";
import { FiFacebook } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";
import { TbBrandTelegram } from "react-icons/tb";
import { FaWhatsapp } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import { MdOutlineLocalPhone } from "react-icons/md";
import { MdOutlineMailOutline } from "react-icons/md";
import { IoIosArrowBack } from "react-icons/io";
import { IoPersonOutline } from "react-icons/io5";

export default function Footer(){
    return( <div>
    <div className="w-full h-2 bg-[#c69945]"></div>
    <footer dir="rtl" className="bg-gradient-to-r from-[#061830] via-[#061830] to-[#061830] text-white pt-14 pb-6 px-6 md:px-16 ">
 
  <div className="grid grid-cols-1 md:grid-cols-3 gap-10 border-b border-white/20 pb-10 rtl">

    <div className="space-y-5">
       <div className="flex items-center gap-3">

  {/* Logo */}
  <Image
    src={logo}
    alt="logo"
    width={65}
    height={65}
    className="object-contain bg-white rounded-xl p-2"
  />

  {/* Text */}
  <div className="flex flex-col font-roboto">
    <h2 className="text-3xl font-extrabold   text-white">
      مسار
    </h2>

    <p className="text-sm text-white/70 leading-5">
      منصة للتدريب والتأهيل المهني
    </p>
   
  </div>

</div>

          <p className="[word-spacing:5px] text-[15px] leading-9 font-medium text-white/90">
        منصة رائدة ومتخصصة لتقديم خدمات التدريب والتأهيل
        وتطوير الكوادر المهنية بأعلى معايير الجودة لنقل الخبرات
        العملية وتحقيق النجاح.</p>

    
      <div className="flex gap-3 pt-2">
        <a className="hover:border-[#c69945] transition-all hover:border-[3px] duration-500 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#ffffff] hover:text-[#ecaa30] duration-300">
        <i className="fab fa-linkedin-in"></i><FaWhatsapp className="w-5 h-5 "/> </a>

        <a className="hover:border-[#c69945] transition-all hover:border-[3px] duration-500 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#ffffff] hover:text-[#ecaa30] duration-300">
          <i className="fab fa-instagram"><FaInstagram className="w-5 h-5 "/></i>
        </a>

        <a className="hover:border-[#c69945] transition-all hover:border-[3px] duration-500 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#ffffff] hover:text-[#ecaa30] duration-300">
          <i className="fab fa-twitter"><TbBrandTelegram className="w-5 h-5"/></i>
        </a>

        <a className="hover:border-[#c69945] transition-all hover:border-[3px] duration-500 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#ffffff] hover:text-[#ecaa30] duration-300">
          <i className="    fab fa-facebook-f"><FiFacebook className="w-5 h-5 "/></i>
        </a>
      </div>
    </div> 
    
    <div  className="flex flex-col items-start text-right md:items-center md:text-center ">
      <h3 className="text-[#c69945] text-xl font-bold mb-5 pl-8">روابط هامة</h3>

      <ul className="space-y-4  text-white/80">
 
        <li className="flex items-center gap-2  ">
          <IoIosArrowBack className="text-[#c69945] w-4 h-4" />
          <a href="#" className="  duration-300 hover:text-[#ffffff]">
            عن المنصة
          </a>
        </li>

          <li className="flex items-center gap-2  ">
          <IoIosArrowBack className="text-[#c69945] w-4 h-4" />
          <a href="#" className="hover:text-white duration-300">
            الدورات المتاحة
          </a>
        </li>


        <li className="flex items-center gap-2  ">
          <IoIosArrowBack className="text-[#c69945] w-4 h-4" />
          <a href="#" className="hover:text-white duration-300">
            انضم كمدرب
          </a>
        </li>


        <li className="flex items-center gap-2  ">
          <IoIosArrowBack className="text-[#c69945] w-4 h-4" />
          <a href="#" className="hover:text-white duration-300">
            الأسئلة الشائعة
          </a>
        </li>


        <li className="flex items-center gap-2  ">
          <IoIosArrowBack className="text-[#c69945] w-4 h-4" />
          <a href="#" className="hover:text-white duration-300">
            سياسة الخصوصية
          </a>
        </li>
      </ul>
    </div>

    {/* Contact */}
    <div className="md:ms-13">
      <h3 className="text-[#c69945] text-xl font-bold mb-5  ">معلومات التواصل</h3>

      <div className="space-y-5  text-white/80">

        <div className="flex items-center gap-2">
  <IoLocationOutline className="text-[#c69945] text-lg w-6 h-6" />
  <p>الجمهورية العربية السورية - محافظة دمشق</p>
</div>
        <div className="flex items-center gap-3">
          <MdOutlineLocalPhone  className="text-[#c69945] text-lg w-6 h-6"/>
          <a
            href="tel:+963966558568"
            className="hover:text-white"
          >
            +963 966 558 568 
          </a>
        </div>

        <div className="flex items-center gap-3">
          <MdOutlineMailOutline className="text-[#c69945] text-lg w-6 h-6" />
          <a
            href="mailto:msar@adres.com"
            className="hover:text-white">
            msar@adres.com
          </a>
        </div>
   

      </div>
    </div>
  </div>

  {/* Bottom */}
  <div dir="ltr" className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 text-sm text-white/60">

    <div className="flex gap-5">
      <a href="#" className="hover:text-white">
        الشروط والأحكام
      </a>
      <span>|</span>
      <a href="#" className="hover:text-white">
        سياسة الاستخدام
      </a>
    </div>

    <p>
      جميع الحقوق محفوظة © 2026 منصة   <span className="text-[#c69945] text-xl">مسار</span>للتدريب والتأهيل
    </p>
  </div>
</footer></div>)
}