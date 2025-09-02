"use client";
import { useEffect, useState } from "react";
import styles from "./footer.module.css";
import SocialLinks from "../SocialLinks/SocialLinks";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { IoMdHeart } from "react-icons/io";

function Footer({ locale }) {
  const [data, setData] = useState(null);
  const t = useTranslations();
  const isRtl = locale === "ar";

  const footerLinks = [
    { title: t("Footer.links.home"), href: "/" },
    { title: t("Footer.links.products"), href: `/${locale}/products` },
    { title: t("Footer.links.about"), href: `/${locale}/about-us` },
    { title: t("Footer.links.contact"), href: `/${locale}/contact-us` },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_DBURL}/api/setting`,
          {
            headers: {
              "Accept-Language": locale,
            },
          }
        );

        if (!response.ok) {
          throw new Error(
            `Failed to fetch footer data: ${response.statusText}`
          );
        }

        const { data } = await response.json();
        setData(data);
      } catch (error) {
        console.error("Error fetching footer data:", error);
      }
    };

    fetchData();
  }, [locale]);

  return (
    <footer className="w-full text-custom-footercolor">
      <div className="relative w-full h-full py-[50px] lg:pt-[129px] lg:pb-[53px]">
        <img
          src="/Footer/FooterImage.svg"
          alt="Footer Background"
          className={`${styles.footerBg} absolute top-0 left-0 w-full h-full object-cover`}
        />
        <div
          className={`${styles.footerOverlay} absolute top-0 left-0 w-full h-full bg-black opacity-50`}
        />
        <div className="w-[80%] mx-auto flex flex-col lg:flex-row gap-[25px] md:gap-[30px] mb-[20px] justify-center">
          {data && (
            <>
              <div className="flex flex-col md:flex-row items-start gap-[25px] md:gap-[30px] lg:w-[70%]">
                {/* About Section */}
                {data.logo && (
                  <div className="w-full md:w-[50%] lg:w-[50%]">
                    <div className="flex items-center mb-[30px] md:mb-[40px]">
                      <figure className="mx-auto md:mx-0 h-[117px] w-[200px]">
                        <img
                          className="h-full w-full object-cover"
                          src={data.logo}
                          alt="Logo"
                        />
                      </figure>
                    </div>
                    <h3
                      className={`text-custom-whiteColor font-[600] text-[20px] md:text-[24px] mb-[18px] md:mb-[20px] lg:mb-[40px] ${
                        styles.h3Border
                      } ${isRtl ? styles.rtlBorder : styles.ltrBorder}`}
                    >
                      {t("Footer.aboutUs.title")}
                    </h3>
                    {data.footer_description && (
                      <p className="font-[400] text-[14px] md:text-[20px]">
                        {data.footer_description}
                      </p>
                    )}
                  </div>
                )}

                {/* Links Section */}
                <div className="w-full md:w-[50%] lg:w-[50%] items-center">
                  <h3
                    className={`text-custom-whiteColor font-[600] text-[20px] md:text-[24px] mb-[18px] md:mb-[20px] lg:mb-[40px] ${
                      styles.h3Border
                    } ${isRtl ? styles.rtlBorder : styles.ltrBorder}`}
                  >
                    {t("Footer.links.title")}
                  </h3>
                  <div className="flex flex-col items-start text-[14px] md:text-[20px] font-[500] gap-[16px] md:gap-[32px]">
                    {footerLinks.map(
                      (link) =>
                        link.title && (
                          <a key={link.title} href={link.href}>
                            {link.title}
                          </a>
                        )
                    )}
                  </div>
                </div>
              </div>

              {/* Contacts Section */}
              <div className="w-full lg:w-[30%] flex flex-col items-start">
                <h3
                  className={`text-custom-whiteColor font-[600] text-[20px] md:text-[24px] mb-[18px] md:mb-[20px] lg:mb-[40px] ${
                    styles.h3Border
                  } ${isRtl ? styles.rtlBorder : styles.ltrBorder}`}
                >
                  {t("Footer.contacts.title")}
                </h3>
                <div className="flex flex-col gap-[16px] md:gap-[32px]">
                  {/* Address */}
                  {data.address && (
                    <div className="flex items-start gap-[8px]">
                      <img src="/Footer/MapPin.svg" alt="MapPin" />
                      <p className="text-[13px] md:text-[16px] font-[500]">
                        {data.address}
                      </p>
                    </div>
                  )}
                  {/* Phone */}
                  {data.phone && (
                    <div className="flex items-start gap-[8px]">
                      <img src="/Footer/Phone.svg" alt="Phone" />
                      <p
                        dir="ltr"
                        className="text-[13px] md:text-[16px] font-[500]"
                      >
                        {data.phone}
                      </p>
                    </div>
                  )}
                  {/* Email */}
                  {data.email && (
                    <div className="flex items-start gap-[8px]">
                      <img
                        src="/Footer/EnvelopeSimple.svg"
                        alt="EnvelopeSimple"
                      />
                      <p className="text-[13px] md:text-[16px] font-[500]">
                        {data.email}
                      </p>
                    </div>
                  )}

                  {/* Social Links */}
                  <SocialLinks
                    styles="flex items-center gap-[8px] md:gap-[16px]"
                    data={data}
                  />
                </div>
              </div>
            </>
          )}
        </div>
        {/* copy rights */}
        <div className="text-center flex items-center justify-center gap-[3px] md:gap-[9px] w-[98%]">
          <p className="text-[#fff] text-[10px] md:text-[18px] font-[500]">
            {t("Footer.rights")}{" "}
          </p>
          <Link
            href={`https://da3em.co`}
            target="_blank"
            className="flex items-center justify-center gap-[3px] md:gap-[9px] font-[700] text-[16px] md:text-[24px] text-[#fff]"
          >
            <IoMdHeart className="text-[#dcc428]" /> {t("Footer.da3em")}
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
