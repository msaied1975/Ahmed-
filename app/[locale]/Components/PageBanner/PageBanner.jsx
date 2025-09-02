import { useTranslations } from "next-intl";
import React from "react";

export default function PageBanner({ title, desc }) {
  const t = useTranslations();
  return (
    <section
      className={`w-full h-[50vh] md:h-[60vh] bg-cover bg-no-repeat bg-center mt-[-90px] md:mt-[-90px] flex flex-col justify-center md:justify-center items-start `}
      style={{ backgroundImage: `url(/PageBanner/BannerImage.jpeg)` }}
    >
      <div className="overlay absolute w-full h-[50vh] md:h-[60vh] bg-black/20"></div>
      <div className="content relative z-10 w-[80%] md:w-[65%] px-[40px] md:px-[120px] pt-[25px] md:pt-0">
        <h1 className=" text-custom-whiteColor text-[32px]  lg:text-[64px] font-semibold lg:leading-[89.95px]">
          {title}
        </h1>
        {desc && (
          <p className="text-custom-whiteColor text-[16px] lg:text-[24px] text-start relative z-10 text-ellipsis-7">
            {desc}
          </p>
        )}
      </div>
    </section>
  );
}
