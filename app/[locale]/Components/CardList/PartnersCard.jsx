import React from "react";

export default function PartnersCard({ item }) {
  return (
    // ////////
    <div className=" w-[120px] h-[150px] lg:w-[300px] lg:h-[330px] flex flex-col items-center justify-center mx-auto  xl:mx-auto rounded-[15px] bg-[#fff] border-[.5px] border-[#BEBEBE]">
      <figure className="rounded-tr-[15px] rounded-tl-[15px] w-full h-[83%] flex justify-center items-center overflow-hidden bg-[#efedf3]">
        <img
          className="w-full h-full object-cover"
          src={item.image}
          alt={item.name}
        />
      </figure>
      <h4 className="text-custom-maincolor text-center  text-[10px] xl:text-[20px]  font-medium  flex-grow  flex items-center justify-center content-center overflow-hidden text-ellipsis-2">
        {item.name}
      </h4>
    </div>
  );
}
