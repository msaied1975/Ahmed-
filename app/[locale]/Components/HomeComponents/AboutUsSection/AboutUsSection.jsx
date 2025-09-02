import { useTranslations } from "next-intl";
import React from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import Link from "next/link";

const getAboutDesc = async (locale) => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_DBURL}/api/banner/about-us`,
    {
      headers: {
        Accept: "application/json",
        "Accept-Language": locale,
      },
      next: { revalidate: 0 },
    }
  );
  if (!response.ok) {
    throw new Error("Failed to fetch settings");
  }

  const data = await response.json();
  return data?.about_us_desc;
};

export default function AboutUsSection({ locale }) {
  const t = useTranslations();
  return (
    <>
      <AboutUsContent t={t} locale={locale} />
    </>
  );
}

const AboutUsContent = async ({ t, locale }) => {
  try {
    const isRtl = locale === "ar";
    const desc = await getAboutDesc(locale);

    return (
      <section className="pt-[40px] lg:pt-[104px]  pb-[20px] lg:pb-[52px]">
        <div className={`flex flex-col md:flex-row gap-[12px] md:gap-x-[74px]`}>
          {/* Text */}
          <div
            className={`md:flex-[.6] flex flex-col justify-center gap-[12px] md:gap-[24px] order-2 md:order-1`}
          >
            <h3
              className={`relative w-fit text-custom-maincolor font-semibold text-[20px] md:text-[32px] after:absolute after:content-[''] after:w-[50%] after:h-[2px] after:bg-custom-secondarycolor after:bottom-[-2px] ${
                isRtl ? "after:right-0" : "after:left-0"
              } `}
            >
              {t("Home.aboutustitle")}
            </h3>

            <p className="mb-[8px] md:mb-[0] text-[12px] md:text-[22px] font-medium text-custom-lighttext">
              {desc}
            </p>

            <Link
              href={`${locale}/contact-us`}
              className={`transition-all duration-300 hover:bg-custom-whiteColor hover:text-custom-secondarycolor text-custom-whiteColor text-[12px] md:text-[22px] font-medium bg-custom-secondarycolor w-[160px] md:w-[183px] h-[50px] md:h-[64px] flex items-center justify-center gap-[12px] md:gap-[16px] overflow-hidden rounded-[8px]`}
            >
              {isRtl ? (
                <>
                  {t("Link.KnowMore")} <FaArrowLeft />
                </>
              ) : (
                <>
                  {t("Link.KnowMore")} <FaArrowRight />
                </>
              )}
            </Link>
          </div>
          {/* Image */}
          <figure
            className={`mb-[8px] md:mb-[0] md:flex-[.4] z-30 relative w-full h-[320px] md:h-[440px] after:content-[''] after:absolute after:w-full after:h-full after:bottom-[-8px] ${
              isRtl
                ? "after:right-[-8px] after:md:right-[-16px]"
                : "after:left-[-8px] after:md:left-[-16px]"
            } after:md:bottom-[-20px] 
  after:bg-custom-maincolor after:rounded-[12px] after:-z-30`}
          >
            <img
              src="/AboutUs/AboutUs.svg"
              alt="Choose Us"
              className={`w-full h-full object-cover rounded-[8px]`}
            />
            <div className="overlay absolute top-0 w-full h-full z-[3] rounded-[8px] bg-[#00000027]"></div>
          </figure>
        </div>
      </section>
    );
  } catch (error) {
    console.log(error);
  }
};
