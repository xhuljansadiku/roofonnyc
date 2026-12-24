import type { Metadata } from "next";
import Script from "next/script";
import { Manrope, Anton } from "next/font/google";
import { ADS_CALL_LABEL, ADS_ID, GA_ID, GTM_ID, PHONE, SITE_NAME, SITE_URL } from "@/lib/site";
import { servicePages, locationPages, plainText } from "@/lib/content";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyMobileBar from "@/components/StickyMobileBar";
import BackToTop from "@/components/BackToTop";
import PhoneClickTracker from "@/components/PhoneClickTracker";
import CallNumberSwap from "@/components/CallNumberSwap";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const services = servicePages().map((p) => ({ label: plainText(p.title), href: p.url }));
  const locations = locationPages().map((p) => ({ label: plainText(p.title), href: p.url }));

  return (
    <html lang="en" className={`${manrope.variable} ${anton.variable} h-full antialiased`}>
      <head>
        {/* Google tag (GA4), kodi zyrtar nga "Install manually". Vetëm në prodhim, që puna lokale të mos numërohet si vizitë. */}
        {process.env.NODE_ENV === "production" && (
          <>
            <script async src={`https://www.googletagmanager.com/gtm.js?id=${GA_ID}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${ADS_ID}');
gtag('config', '${ADS_ID}/${ADS_CALL_LABEL}', {
  phone_conversion_number: '${PHONE}',
  phone_conversion_callback: function (formatted, mobile) {
    window.__callNumber = { formatted: formatted, mobile: mobile };
    window.dispatchEvent(new Event('callnumber'));
  }
});`,
              }}
            />
          </>
        )}
        {/* Google Tag Manager  container-i ekzistues i sitit të vjetër */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      </head>
      {/* suppressHydrationWarning: ekstensione si Grammarly injektojnë atribute në <body> para hidratimit */}
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Header services={services} />
        <div className="flex-1">{children}</div>
        <Footer services={services} locations={locations} />
        <StickyMobileBar />
        <BackToTop />
        <PhoneClickTracker />
        <CallNumberSwap />
      </body>
    </html>
  );
}
