"use client";
import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import PaginationComponent from "./PaginationComponent";
import BiggerCard from "../../Components/CardList/BiggerCard";
import { Icon } from "@iconify/react";

const getProducts = async (locale, currentPage, categoryId) => {
  try {
    // Use category_id to filter products
    const endpoint =
      categoryId === "All"
        ? `${process.env.NEXT_PUBLIC_DBURL}/api/product?page=${currentPage}`
        : `${process.env.NEXT_PUBLIC_DBURL}/api/product?category_id=${categoryId}&page=${currentPage}`;

    const response = await fetch(endpoint, {
      next: { revalidate: 0 },
      headers: {
        "Accept-Language": locale,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

// Fetch categories from your API endpoint
const getCategories = async () => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_DBURL}/api/category`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch categories");
    }
    const data = await response.json();
    return data.data; // Assuming categories are in `data` array
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
};

export default function ProductsSection({ locale }) {
  const [cardData, setCardData] = useState(null);
  const [categories, setCategories] = useState([]);
  const [page, setPage] = useState(1);
  const t = useTranslations();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  // Fetch categories with locale-based Accept-Language header
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_DBURL}/api/category`,
          {
            headers: {
              "Accept-Language": locale,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch categories");
        }

        const categoriesData = await response.json();

        setCategories([
          { id: "All", name: t("ProductsPage.category.all") },
          ...categoriesData.data,
        ]);
      } catch (error) {
        console.error(error);
      }
    };

    fetchCategories();
  }, [locale, t]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const productsData = await getProducts(
          locale,
          page,
          selectedCategory === "All" ? "All" : selectedCategory
        );
        setCardData(productsData);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [locale, page, selectedCategory]);

  if (!cardData) {
    return <div>No products available</div>;
  }

  const totalPages = cardData.meta.last_page;

  return (
    <section className="pt-[60px] pb-[30px] lg:pt-[104px] lg:pb-[52[x]]">
      <div className="custom_container">
        {/* Category Selection */}
        <div className="category-selection mb-6">
          <select
            className="block md:hidden w-full text-custom-maincolor text-[12px] py-[5px]"
            onChange={(e) => setSelectedCategory(e.target.value)}
            value={selectedCategory}
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          <div className="hidden md:flex">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`mr-[20px] w-fit text-[12px] md:text-[14px] lg:text-[20px] flex items-center gap-3 relative transition-all duration-300 ease-in-out ${
                  selectedCategory === category.id
                    ? "text-custom-whiteColor bg-custom-maincolor rounded-[10px] px-[20px] py-[8px] transition-all duration-300 ease-in-out"
                    : "text-custom-maincolor bg-[#f0f0f0] rounded-[10px] px-[20px] py-[8px] transition-all duration-300 ease-in-out"
                }`}
              >
                {typeof category.id === "number" && (
                  <Icon
                    icon={
                      category.id === 1
                        ? "fluent-emoji-high-contrast:cut-of-meat"
                        : "icon-park-outline:cooking"
                    }
                    className="text-[24px]"
                  />
                )}{" "}
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-x-[24px] gap-y-[12px] md:gap-y-[24px] mb-[35px]">
          {cardData.data.map((card) => (
            <div key={card.id} className="block">
              <BiggerCard card={card} />
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center md:justify-end">
            <PaginationComponent
              locale={locale}
              currentPage={page}
              totalPages={totalPages}
              handlePageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </section>
  );
}
