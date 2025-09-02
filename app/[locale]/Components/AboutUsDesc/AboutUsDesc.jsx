import { useTranslations } from "next-intl";
import React from "react";

export default function AboutUsDesc({ desc, locale }) {
  const isRtl = locale === "ar";
  const t = useTranslations();
  return (
    <>
      <div className="pt-[60px] lg:pt-[104px]  pb-[30px] lg:pb-[52px]">
        <div className={`flex flex-col md:flex-row gap-[12px] md:gap-x-[74px]`}>
          {/* Text */}
          <div
            className={`md:flex-[.6] flex flex-col justify-center gap-[12px] md:gap-[24px] order-2 md:order-1`}
          >
            <h3
              className={`relative w-fit text-custom-maincolor font-semibold text-[25px] md:text-[32px] after:absolute after:content-[''] after:w-[50%] after:h-[3px] after:bg-custom-secondarycolor after:bottom-[-2px] ${
                isRtl ? "after:right-0" : "after:left-0"
              } `}
            >
              {t("Home.aboutustitle")}
            </h3>
            <p className="mb-[12px] md:mb-[0] text-[14px] md:text-[24px] font-medium text-custom-lighttext">
              {desc.description_one}
            </p>
          </div>
          {/* Image */}
          <figure
            dir="rtl"
            className={`order-1 md:order-2 mb-[12px] md:mb-[0] md:flex-[.4] z-30 relative w-full h-[440px] after:content-[''] after:absolute after:w-full after:h-full after:bottom-[-12px] ${
              isRtl
                ? "after:right-[-12px] after:md:right-[-20px]"
                : "after:left-[-12px] after:md:left-[-20px]"
            } after:md:bottom-[-24px] 
           
              after:bg-custom-maincolor  after:rounded-[12px] after:-z-30`}
          >
            <img
              Two
              src="/AboutUs/AboutUs.svg"
              alt="Choose Us"
              className={`w-full h-full object-cover rounded-[8px]`}
            />
            <div className="overlay absolute top-0 w-full h-full z-[3] rounded-[8px] bg-[#00000027]"></div>
          </figure>
        </div>
      </div>
      <div className="pt-[60px] lg:pt-[104px]  pb-[30px] lg:pb-[52px]">
        <div className={`flex flex-col md:flex-row gap-[12px] md:gap-x-[74px]`}>
          {/* Image */}
          <figure
            className={`order-1 mb-[12px] md:mb-[0] md:flex-[.4] z-30 relative w-full h-[440px] after:content-[''] after:absolute after:w-full after:h-full after:bottom-[-12px] ${
              isRtl
                ? "after:right-[-12px] after:md:right-[-20px]"
                : "after:left-[-12px] after:md:left-[-20px]"
            } after:md:bottom-[-24px] 
           
              after:bg-custom-maincolor  after:rounded-[12px] after:-z-30`}
          >
            <img
              src="/AboutUs/AboutUsTwo.svg"
              alt="Choose Us"
              className={`w-full h-full object-cover rounded-[8px]`}
            />
            <div className="overlay absolute top-0 w-full h-full z-[3] rounded-[8px] bg-[#00000027]"></div>
          </figure>
          {/* Text */}
          <div
            className={` order-2 md:order-1 md:flex-[.6] flex flex-col justify-center gap-[12px] md:gap-[24px] `}
          >
            <p className="mb-[12px] md:mb-[0] text-[14px] md:text-[24px] font-medium text-custom-lighttext">
              {desc.description_two}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
