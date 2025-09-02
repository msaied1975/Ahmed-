import { useTranslations } from "next-intl";
import React from "react";

export default function BreakSection() {
  const t = useTranslations();
  return (
    <section className="py-[20px] lg:py-[52px] relative " dir="rtl">
      <div className="custom_container relative md:min-h-[400px] xl:h-[400px] rounded-[10px] overflow-hidden flex flex-row-reverse">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/Break/sausage.jpeg"
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="bg-black/20 absolute inset-0 z-[1]"></div>

        {/* Text Content */}
        <div className="py-[50px]  xl:py-[0] w-full  md:w-[50%] h-full relative z-[2] flex flex-col gap-[12px] xl:gap-[20px] items-center justify-center  text-center text-custom-whiteColor ">
          <h2 className="text-[22px] md:text-[30px] xl:text-[58px] font-bold md:leading-[60px] ">
            {t("Home.break.title")}
          </h2>
          <p className="text-[16px] md:text-[20px] leading-[1.875] max-w-[800px] px-[32px]">
            {t("Home.break.desc")}
          </p>
        </div>
      </div>
    </section>
  );
}
