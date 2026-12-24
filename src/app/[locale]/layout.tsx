import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { QuoteProvider } from "@/components/QuoteStore";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { siteUrl } from "@/data/business";
import { routing } from "@/i18n/routing";
import { localesFor, postSlugs } from "@/lib/content";
import { organizationLd } from "@/lib/seo";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
};
export const viewport: Viewport = { themeColor: "#f4f0e8" };
export const dynamicParams = false;
export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const all = await getMessages();
  // Only what the interactive components need is sent to the browser.
  const messages = { nav: all.nav, quote: all.quote, mesh: all.mesh };
  const partial = Object.fromEntries(postSlugs.flatMap((s) => {
    const l = localesFor(`blog/${s}`);
    return l.length < routing.locales.length ? [[`/blog/${s}`, l]] : [];
  }));
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} data-scroll-behavior="smooth">
      <body>
        <NextIntlClientProvider messages={messages}>
          <QuoteProvider>
            <JsonLd data={organizationLd} />
            <Header partial={partial} />
            <main id="main">{children}</main>
            <Footer />
            <WhatsAppFloat />
          </QuoteProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
