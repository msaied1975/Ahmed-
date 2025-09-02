"use client";
import { useTranslations } from "next-intl";
import Link from "next/link";
import React, { useState } from "react";

export default function ServiceCard({ item, locale }) {
  const t = useTranslations();
  const [isHovered, setIsHovered] = useState(false);
  const isRTL = locale === "ar";

  // short text
  const shortTitle = item.title.split(" ").slice(0, 4).join(" ");
  const shortText = item.description.split(" ").slice(0, 7).join(" ");

  return (
    <div
      className="relative w-full min-h-[200px] bg-cover bg-center rounded-[20px] transition-all duration-500"
      dir="ltr"
      style={{ backgroundImage: `url(${item.image})` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black opacity-20 rounded-[20px] z-0"></div>

      {/* Text Section */}
      <div
        className={`relative ${
          isHovered ? "w-full" : "w-[37.5%] md:w-[50%] xl:w-[37.5%]"
        } z-[1] h-full flex flex-col gap-[6px] justify-center items-center transition-all duration-500`}
      >
        {/* heavier Overlay */}
        <div
          className={`absolute inset-0 bg-black opacity-50 ${
            isHovered ? "rounded-[20px]" : "rounded-s-[20px]"
          } z-[1]`}
        ></div>

        {/* Text */}
        <p
          className={` overflow-hidden leading-[40px] px-[8px] ${
            isHovered ? "text-center h-auto" : " h-[90px]"
          } ${
            isRTL ? "text-end" : "text-start"
          } font-semibold relative z-[2] text-white text-[16px] lg:text-[24px]`}
        >
          {isHovered ? item.title : shortTitle}
        </p>
        <p
          className={`overflow-hidden content-center w-full h-[74px] leading-[24px] px-[8px] ${
            isHovered ? "text-center" : isRTL ? "text-end" : "text-start"
          } bg-custom-maincolor relative z-[2] text-white text-[12px] md:text-[14px] font-semibold`}
        >
          {isHovered ? item.description : shortText}
        </p>
      </div>
    </div>
  );
}
