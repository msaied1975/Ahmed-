import React from "react";

export default function SectionTitle({ title, desc }) {
  return (
    <div className="py-[16px] lg:py-[32px] flex flex-col items-center">
      {title && (
        <h2 className="text-center leading-[59.97px]  font-semibold text-[22px] md:text-[26px] lg:text-[32px]  text-custom-maincolor  ">
          {title}
        </h2>
      )}
      {desc && (
        <p className="leading-[37.48px] mt-[8px] md:mt-[16px] text-center font-medium text-[14px] lg:text-[20px] text-custom-lighttext w-[80%] lg:w-[70%]">
          {desc}
        </p>
      )}
    </div>
  );
}
