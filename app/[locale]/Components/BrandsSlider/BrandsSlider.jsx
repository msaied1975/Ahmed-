"use client";
import React from "react";
import "swiper/css";
import "swiper/css/navigation";
import { useTranslations } from "next-intl";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import SectionTitle from "../SectionTitle/SectionTitle";
import BrandsCard from "../CardList/BrandsCard";

export default function BrandsSlider({ data }) {
  const t = useTranslations();
  const slidesPerView = data?.length || 1;

  return (
    <section className="mb-[32px]">
      <div className="custom_container">
        <SectionTitle title={t("Navbar.brands")} />
        <Swiper
          slidesPerView={Math.min(slidesPerView, 5)}
          spaceBetween={24}
          grabCursor={true}
          loop={slidesPerView > 2}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            waitForTransition: false,
          }}
          breakpoints={{
            320: { slidesPerView: 2 },
            640: { slidesPerView: Math.min(slidesPerView, 4) },
            768: { slidesPerView: Math.min(slidesPerView, 3) },
            1024: { slidesPerView: Math.min(slidesPerView, 2) },
            1280: { slidesPerView: Math.min(slidesPerView, 3) },
          }}
          modules={[Navigation, Autoplay]}
        >
          {data?.map((item, index) => (
            <SwiperSlide key={item.id || `slide-${index}`}>
              <BrandsCard item={item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
