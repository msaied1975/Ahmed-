import React from "react";
import SectionTitle from "../../SectionTitle/SectionTitle";
import { useTranslations } from "next-intl";
import ServiceCard from "../../CardList/ServiceCard";

const getServices = async (locale) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_DBURL}/api/service`,
      {
        next: { revalidate: 0 },
        headers: {
          "Accept-Language": locale,
          Accept: "application/json",
        },
      }
    );
    if (!response.ok) {
      throw new Error("Failed to fetch categories");
    }

    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error("Error fetching articles:", error);
    throw error;
  }
};

export default function ServicesSection({ locale }) {
  const t = useTranslations();

  return (
    <>
      <ServicesSectionContent t={t} locale={locale} />
    </>
  );
}

const ServicesSectionContent = async ({ locale, t }) => {
  try {
    const services = await getServices(locale);
    return (
      <section className="relative pt-[40px] pb-[20px] lg:pt-[104px] lg:pb-[52px] overflow-x-hidden">
        <div className=" custom_container">
          <SectionTitle
            title={t("Home.servicestitle")}
            desc={t("Home.servicesdesc")}
          />
          <div className="relative grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-[16px] md:gap-[24px] mx-auto">
            {services.map((service, index) => (
              <ServiceCard locale={locale} key={index} item={service} />
            ))}
            <img
              className="w-[120px] h-[128px] md:w-[163px] md:h-[171px] absolute bottom-0 -left-[143px]"
              src="/background/ryash.svg"
              alt="meat"
            />
          </div>
        </div>
        <div>
          <img
            className="absolute w-[100px] h-[120px] md:w-[155px] md:h-[174px] top-[0] right-0"
            src="/background/shesh.svg"
            alt="meat"
          />
        </div>
      </section>
    );
  } catch (error) {
    console.log(error);
  }
};
