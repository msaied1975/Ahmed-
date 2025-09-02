import "./globals.css";
import { getMessages } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";
import ContactBtn from "./Components/ContactBtn/ContactBtn";

export async function generateMetadata({ params: { locale } }) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_DBURL}/api/seo/home`,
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
    siteName: data.site_name,
    referrer: "origin-when-cross-origin",
    metadataBase: new URL("https://da3em.co"),
    openGraph: {
      images: data.image,
    },
  };
}

export default async function RootLayout({ children, params: { locale } }) {
  const messages = await getMessages();

  return (
    <html lang={locale} dir={locale === "en" ? "ltr" : "rtl"}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@200..1000&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`bg-[#f0f0f0] font-cairo min-h-screen flex flex-col`}>
        <NextIntlClientProvider messages={messages}>
          <Navbar locale={locale} />
          <main>{children}</main>

          <ContactBtn locale={locale} />

          <Footer locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
