"use client";
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import styles from "./herosection.module.css";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa6";
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function HeroSection({ locale }) {
  const [data, setData] = useState(null);

  const getSlides = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_DBURL}/api/hero`,
        {
          next: { revalidate: 0 },
          headers: {
            "Accept-Language": locale,
            Accept: "application/json",
          },
        }
      );
      if (!response.ok) {
        throw new Error("Failed to fetch");
      }

      const data = await response.json();

      setData(data.data);
    } catch (error) {
      console.error("Error fetching articles:", error);
      throw error;
    }
  };

  useEffect(() => {
    getSlides();
  }, []);

  const t = useTranslations();
  const isRtl = locale === "ar";

  return (
    <>
      <Swiper
        pagination={{ clickable: true }}
        speed={1000}
        autoplay={{
          delay: 40000,
          disableOnInteraction: false,
          waitForTransition: false,
        }}
        loop={true}
        modules={[Pagination, Autoplay]}
        className="hero_swiper mt-[-80px] md:mt-[-90px]"
      >
        {data?.map((slide, index) => {
          return (
            <SwiperSlide key={index}>
              <div
                className={`content w-full h-[100vh] bg-no-repeat bg-cover bg-center md:bg-right relative`}
              >
                <div
                  className="absolute inset-0 bg-no-repeat bg-cover bg-right"
                  style={{
                    backgroundImage: `url(${slide.image})`,
                    transform: isRtl ? "scaleX(-1)" : "none",
                    transformOrigin: "center",
                    zIndex: -1,
                  }}
                ></div>
                <div className="overlay absolute w-full h-full bg-black bg-opacity-30"></div>
                <div className="custom_container  relative w-full h-full z-10 flex items-end pb-[60px] md:pb-[0]  md:items-center ">
                  <div className="w-full md:w-full pb-[65px] min-h-[375px] md:pb-0 flex flex-col items-center justify-start md:items-start gap-[15px] md:gap-[0] lg:gap-[30px]">
                    {index === 0 ? (
                      <h1
                        className={`font-semibold text-white text-[24px] md:text-[32px] lg:text-[80px] text-center md:text-start md:leading-[40px] lg:leading-[55.45px] xl:leading-[149.92px] md:mb-[20px] lg:mb-[0]`}
                      >
                        {slide.title}
                      </h1>
                    ) : (
                      <h2
                        className={`font-semibold text-white text-[24px] md:text-[32px] lg:text-[80px] text-center md:text-start md:leading-[40px] lg:leading-[55.45px] xl:leading-[149.92px] md:mb-[20px] lg:mb-[0]`}
                      >
                        {slide.title}
                      </h2>
                    )}

                    <p
                      className={`text-custom-whiteColor min-h-[180px]  text-[18px] lg:text-[24px] text-center md:text-start w-full md:w-[50%] xl:mb-[32px] leading-[44.98px] ${styles.hero_desc}`}
                    >
                      {slide.description}
                    </p>
                    <Link
                      href={`/${locale}/about-us`}
                      className=" transition-all  duration-300 hover:bg-custom-whiteColor  hover:text-custom-secondarycolor bg-custom-maincolor text-custom-whiteColor text-[14px] md:text-[16] lg:text-[24px] rounded-[20px] w-[150px] h-[50px] md:w-[180px] md:h-[64px] flex items-center justify-center"
                    >
                      <div className="flex items-center justify-center gap-[16px]">
                        {isRtl ? (
                          <>
                            {t("Link.KnowMore")}{" "}
                            <span>
                              {" "}
                              <FaArrowLeft />{" "}
                            </span>
                          </>
                        ) : (
                          <>
                            {t("Link.KnowMore")}{" "}
                            <span>
                              {" "}
                              <FaArrowRight />{" "}
                            </span>
                          </>
                        )}
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </>
  );
}
