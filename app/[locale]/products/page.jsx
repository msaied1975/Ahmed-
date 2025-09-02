import React from "react";
import { useTranslations } from "next-intl";
import PageBanner from "../Components/PageBanner/PageBanner";
import ProductsSection from "./ProductsSection/ProductsSection";

export async function generateMetadata({ params: { locale } }) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_DBURL}/api/seo/products`,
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
    `${process.env.NEXT_PUBLIC_DBURL}/api/banner/products`,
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
  return data?.products_desc;
}

export default function Products({ params, searchParams }) {
  const t = useTranslations();
  return (
    <div>
      <ProductsContent t={t} params={params} searchParams={searchParams} />
    </div>
  );
}

async function ProductsContent({ t, params, searchParams }) {
  const banner = await fetchBanner(params.locale);
  const currentPage = parseInt(searchParams.page) || 1;

  return (
    <>
      <PageBanner title={t("Products.title")} desc={banner} />
      <ProductsSection locale={params.locale} currentPage={currentPage} />
    </>
  );
}
