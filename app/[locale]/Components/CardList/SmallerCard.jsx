import React from "react";

export default function SmallerCard({ image, desc, locale }) {
  console.log(locale);
  const isRTL = locale === "ar";
  return (
    <div className="h-[190px] flex flex-col items-center  bg-custom-whiteColor  rounded-[10px]">
      <figure className="pt-[22.5px] w-full px-[8px] h-[64.4%] mx-auto">
        <img
          src={image}
          alt="Product Image"
          className="w-full h-full object-contain"
        />
      </figure>
      <p
        className={`${
          isRTL ? "lg:text-[20px]" : "lg:text-[14px] font-[700]"
        } text-custom-bluetext flex-grow text-center flex items-center justify-center  h-[35.6%] content-center text-[9px] leading-[37.48px] md:text-[12px]  min-h-[19.47%] text-ellipsis-2 overflow-hidden`}
      >
        {desc}
      </p>
    </div>
  );
}
