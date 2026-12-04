import type { Metadata } from "next";
import Script from "next/script";
import { Newsreader, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/ui/BackToTop";
import GaPageViewTracker from "@/components/analytics/GaPageViewTracker";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://delitweb.com"),
  title: {
    default: "Del IT+Web | Practical software, client systems, and IT support",
    template: "%s | Del IT+Web",
  },
  description:
    "Del IT+Web builds practical websites, client systems, and learning tools in South Africa — home of delegateiT and DelegateIT Practice.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://delitweb.com",
    siteName: "Del IT+Web",
    title: "Del IT+Web | Practical software, client systems, and IT support",
    description:
      "Practical websites, client systems, and learning tools built in South Africa — home of delegateiT and DelegateIT Practice.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Del IT+Web | Practical software, client systems, and IT support",
    description:
      "Practical websites, client systems, and learning tools built in South Africa — home of delegateiT and DelegateIT Practice.",
  },
  icons: {
    icon: "/images/icononly.png",
    shortcut: "/images/icononly.png",
    apple: "/images/icononly.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID;

  return (
    <html lang="en" className={`${newsreader.variable} ${inter.variable}`}>
      <body className="bg-white font-sans text-[#4B5563] antialiased selection:bg-[#0F766E]/15 selection:text-[#111827]">
        <div className="flex min-h-dvh flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <BackToTop />

        {gaId ? (
          <>
            <Script
              id="ga4-src"
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', { send_page_view: false });
              `}
            </Script>
            <GaPageViewTracker gaId={gaId} />
          </>
        ) : null}

        {clarityId ? (
          <Script id="clarity-init" strategy="afterInteractive">
            {`
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "${clarityId}");
            `}
          </Script>
        ) : null}
      </body>
    </html>
  );
}
