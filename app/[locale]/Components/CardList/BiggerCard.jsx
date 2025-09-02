import React from "react";

export default function BiggerCard({ card }) {
  return (
    <div className="h-[238px] flex flex-col items-center  bg-custom-whiteColor  rounded-[10px]">
      <figure className="pt-[32px] w-full px-[32px] h-[72.2%] mx-auto">
        <img
          src={card.image}
          alt="Product Image"
          className="w-full h-full object-contain"
        />
      </figure>
      <p className="text-custom-bluetext flex-grow  text-ellipsis-2 overflow-hidden  content-center text-[9px] leading-[37.48px] md:text-[12px] lg:text-[20px] h-[27.8%]">
        {card.name}
      </p>
    </div>
  );
}
