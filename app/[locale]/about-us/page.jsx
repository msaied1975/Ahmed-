import { useTranslations } from "next-intl";
import AboutUsDesc from "../Components/AboutUsDesc/AboutUsDesc";
import TestimonialsSection from "../Components/HomeComponents/TestimonialsSection/TestimonialsSection";
import PageBanner from "../Components/PageBanner/PageBanner";

export async function generateMetadata({ params: { locale } }) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_DBURL}/api/seo/about_us`,
    {
      next: { revalidate: 0 },
      headers: {
        "Accept-Language": locale,
      },
    }
  );
  const { data } = await response.json();
  return {
    title: data.title || "da3em",
    description: data.description,
    keywords: data.keyword,
    referrer: "origin-when-cross-origin",
  };
}

async function fetchBanner(locale) {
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
}

const getAboutDesc = async (locale) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_DBURL}/api/about_us`,
      {
        next: { revalidate: 0 },
        headers: {
          "Accept-Language": locale,
          "ngrok-skip-browser-warning": "skip-browser-warning",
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

export default function AboutUs({ params }) {
  const t = useTranslations();
  return (
    <>
      <AboutContent locale={params.locale} t={t} />
    </>
  );
}

const AboutContent = async ({ locale, t }) => {
  try {
    const desc = await getAboutDesc(locale);
    const banner = await fetchBanner(locale);

    return (
      <>
        <PageBanner title={t("AboutUs.pageTitle")} desc={banner} margin_false />

        <div className="custom_container">
          <AboutUsDesc desc={desc} locale={locale} />
        </div>
        <TestimonialsSection />
      </>
    );
  } catch (error) {
    console.log(error);
  }
};
