import BrandsSlider from "../BrandsSlider/BrandsSlider";
import PartnersSlider from "../PartnersSlider/PartnersSlider";

async function fetchPartnerData(locale) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_DBURL}/api/partner`, {
    headers: {
      Accept: "application/json",
      "Accept-Language": locale,
    },
    next: { revalidate: 0 },
  });
  if (!response.ok) {
    throw new Error("Failed to fetch settings");
  }

  const data = await response.json();
  return data?.data;
}
async function fetchBrandsData(locale) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_DBURL}/api/brand`, {
    headers: {
      Accept: "application/json",
      "Accept-Language": locale,
    },
    next: { revalidate: 0 },
  });
  if (!response.ok) {
    throw new Error("Failed to fetch settings");
  }

  const data = await response.json();
  return data?.data;
}

export default async function SectionSwiperParent({ locale }) {
  try {
    const supporters = await fetchPartnerData(locale);
    const brands = await fetchBrandsData(locale);
    return (
      <div>
        <BrandsSlider data={brands} />
        <PartnersSlider data={supporters} />
      </div>
    );
  } catch (error) {
    console.log(error);
  }
}
