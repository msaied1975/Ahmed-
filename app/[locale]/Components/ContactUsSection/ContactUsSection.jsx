import ContactForm from "./form";
import { useTranslations } from "next-intl";

import Iframe from "../Iframe/Iframe";
import SectionTitle from "../SectionTitle/SectionTitle";
import SocialLinksDark from "../SocialLinks/SocialLinksDark";

const getContactDetails = async (locale) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_DBURL}/api/setting`,
      {
        next: { revalidate: 0 },
        headers: {
          Accept: "application/json",
          "Accept-Language": locale,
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

export default function ContactUsSection({ locale }) {
  const t = useTranslations();

  return (
    <>
      <ContactUsSectionContent locale={locale} t={t} />
    </>
  );
}

const ContactUsSectionContent = async ({ locale, t }) => {
  try {
    const contactDetails = await getContactDetails(locale);
    return (
      <section className=" pb-[20px] md:pb-[52px]">
        <div className="custom_container ">
          <SectionTitle
            title={t("Home.contactustitle")}
            desc={t("Home.contactusdesc")}
          />

          <div className="flex flex-col items-start justify-between gap-[16px] md:gap-[50px]">
            <div className="w-full md:w-[100%]">
              <Iframe />
            </div>

            <div className="flex flex-col md:flex-row w-full justify-between gap-[16px]">
              <div className="details w-full md:w-[35%] flex flex-col items-start justify-center gap-[16px] md:gap-[10px]">
                {contactDetails.address && (
                  <div className="flex flex-col gap-[2px]">
                    <h4 className="text-[15px] md:text-[20px] text-custom-lighttext">
                      {t("ContactPage.details.address")}
                    </h4>
                    <p className="text-[12px] md:text-[16px] text-custom-lightertext">
                      {contactDetails.address}
                    </p>
                  </div>
                )}

                {contactDetails.phone && (
                  <div className="flex flex-col gap-[2px]">
                    <h4 className="text-[15px] md:text-[20px] text-custom-lighttext">
                      {t("ContactPage.details.phone")}
                    </h4>
                    <p
                      dir="ltr"
                      className="text-[12px] md:text-[16px] text-custom-lightertext"
                    >
                      {contactDetails.phone}
                    </p>
                  </div>
                )}

                {contactDetails.email && (
                  <div className="flex flex-col gap-[2px]">
                    <h4 className="text-[15px] md:text-[20px] text-custom-lighttext">
                      {t("ContactPage.details.email")}
                    </h4>
                    <p className="text-[12px] md:text-[16px] text-custom-lightertext">
                      {contactDetails.email}
                    </p>
                  </div>
                )}
                {(contactDetails.whatsapp ||
                  contactDetails.facebook ||
                  contactDetails.instagram ||
                  contactDetails.x ||
                  contactDetails.linkedin) && (
                  <div className="flex flex-col gap-[2px]">
                    <h4 className="text-[15px] md:text-[20px] text-custom-lighttext">
                      {t("Home.contactussocials")}
                    </h4>
                    <SocialLinksDark
                      styles="flex items-center gap-[8px] md:gap-[24px]"
                      data={{
                        facebook: contactDetails.facebook,
                        x: contactDetails.x,
                        instagram: contactDetails.instagram,
                        whatsapp: contactDetails.whatsapp,
                        linkedin: contactDetails.linkedin,
                      }}
                    />
                  </div>
                )}
              </div>
              {/* contact form */}
              <div className="w-full md:w-[50%]">
                <ContactForm locale={locale} />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error(error);
  }
};
