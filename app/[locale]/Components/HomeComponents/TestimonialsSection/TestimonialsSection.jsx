import React from "react";
import SectionTitle from "../../SectionTitle/SectionTitle";
import { useTranslations } from "next-intl";
import TestimonialsSwiper from "../TestimonialsSwiper/TestimonialsSwiper";

const getReviews = async (locale) => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_DBURL}/api/review`, {
      headers: {
        "Accept-Language": locale,
        Accept: "application/json",
      },
      next: { revalidate: 0 },
    });

    if (!res.ok) {
      throw Error("Failed To Fetch Data");
    }

    const data = await res.json();
    return data.data;
  } catch (error) {
    console.log(error);
  }
};

export default function TestimonialsSection({ className }) {
  const t = useTranslations();
  return (
    <>
      <TestimonialsSectionContent t={t} className={className} />
    </>
  );
}

const TestimonialsSectionContent = async ({ t, className }) => {
  try {
    const reviews = await getReviews(t("locale"));
    return (
      <section
        className={`${
          className ? className : "py-[20px] md:py-[52px]"
        } relative overflow-x-hidden`}
      >
        <div className="custom_container">
          <SectionTitle
            title={t("Testimonials.title")}
            desc={t("Testimonials.desc")}
          />
          <TestimonialsSwiper cards={reviews} />
        </div>
        <img
          className="absolute w-[155px] h-[174px] top-[0] -right-[50px] md:right-0"
          src="/background/ryash.svg"
          alt="meat"
        />
        <img
          className="absolute w-[254px] h-[169px] top-[80px] -left-[85px]"
          src="/background/fa5da.svg"
          alt="meat"
        />
      </section>
    );
  } catch (error) {
    console.log(error);
  }
};
