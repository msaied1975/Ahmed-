import React from "react";
import SectionTitle from "../../SectionTitle/SectionTitle";
import { useTranslations } from "next-intl";
import SmallerCard from "../../CardList/SmallerCard";
import Link from "next/link";

const getProducts = async (locale) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_DBURL}/api/product/featured`,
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

export default function OurProductsSection({ locale }) {
  const t = useTranslations();

  return (
    <>
      <ProductsSectionContent t={t} locale={locale} />
    </>
  );
}

async function ProductsSectionContent({ t, locale }) {
  const products = await getProducts(locale);

  return (
    <section className="pt-[20px] lg:pt-[52px]">
      <div className="custom_container">
        <SectionTitle
          title={t("Home.productstitle")}
          desc={t("Home.productsdesc")}
        />
        <Link href={`/${locale}/products`} className="block">
          <div
            className={`pb-[16px] lg:pb-[32px] grid grid-cols-2 md:grid-cols-3 gap-x-[20px] gap-y-[32px] ${
              products.length < 6 ? "lg:grid-cols-4" : "lg:grid-cols-6"
            }`}
          >
            {products.map((product, index) => (
              <SmallerCard
                locale={locale}
                key={index}
                image={product.image}
                desc={product.name}
              />
            ))}
          </div>
        </Link>

        <Link
          href={`/${locale}/products`}
          className="transition-all duration-300 hover:bg-custom-whiteColor hover:text-custom-secondarycolor mx-auto bg-custom-maincolor flex items-center justify-center text-custom-whiteColor text-[12px] md:text-[16] lg:text-[24px]	 font-medium w-[160px] md:w-[284px] h-[50px] md:h-[64px] rounded-[8px] md:rounded-[20px]"
        >
          {t("Link.products")}
        </Link>
      </div>
    </section>
  );
}
