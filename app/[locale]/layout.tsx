import { NextIntlClientProvider } from "next-intl";
import { getMessages, getLocale } from "next-intl/server";
import { SmoothScrollProvider } from "@/src/components/providers/SmoothScrollProvider";
import { Navbar } from "@/src/components/layout/Navbar";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const locale = params.locale;
  const messages = await getMessages({ locale });

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <SmoothScrollProvider>
        <Navbar />
        {children}
      </SmoothScrollProvider>
    </NextIntlClientProvider>
  );
}
