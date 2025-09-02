import React from "react";
import Rater from "react-rater";
import "react-rater/lib/react-rater.css";

export default function TestimonialsCard({ item, className }) {
  return (
    <div className={`${className}  flex items-center`}>
      <div className="relative w-full h-[85%] rounded-[4px] flex items-center justify-center">
        <div className="absolute h-[110%] w-[90%] bg-custom-maincolor rounded-[4px] z-0"></div>
        <div className="absolute h-[52px] w-[52px] bg-custom-maincolor rounded-full z-20 top-[-30px] left-0 flex justify-center items-center p-3">
          <img src="/quotes.svg" alt="" width={36} height={36} />
        </div>
        <div className="content relative z-10 shadow-lg bg-custom-whiteColor h-full w-full rounded-[4px] px-[16px] py-[20px] flex flex-col justify-between">
          <Rater total={5} rating={item.rating} interactive={false} />
          <p className="text-[12px] md:text-[14px] leading-[20px] md:leading-[26.24px] text-custom-lighttext text_ellipsis_4">
            {item.review}
          </p>
          <div className="client flex items-center gap-2">
            <img
              src={item.image}
              alt="avatar"
              width={48}
              height={28}
              className="rounded-full"
            />
            <h4 className="text-[12px] md:text-[14px] leading-[20px] md:leading-[26.24px] text-custom-bluetext font-semibold">
              {item.name}
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
}
