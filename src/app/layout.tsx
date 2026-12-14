import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/footer/Footer";
import { Organization } from "./schemas/organization/Organization";
import { GoogleAnalytics } from "@next/third-parties/google";

export const metadata: Metadata = {
  // 1. الرابط الأساسي للموقع (ممتاز كما هو، لا تغيره)
  metadataBase: new URL("https://iptvforja.com"),

  // 2. تعديل العنوان ليدعم الصفحات الفرعية تلقائياً ويمنع التكرار
  title: {
    // يظهر هذا العنوان في الصفحة الرئيسية أو أي صفحة لم تحدد لها عنواناً
    default: "أفضل اشتراك IPTV في المغرب 2026 – سيرفرات بدون تقطيع ودعم فني",
    // يضيف اسم موقعك تلقائياً بجانب عنوان أي صفحة فرعية (مثلاً: باقات الأسعار | IPTV Forja)
    template: "%s | IPTVForja",
  },

  // 3. الوصف الافتراضي العام (ممتاز، وسيتم استبداله تلقائياً عندما تكتب وصفاً في أي صفحة فرعية)
  description:
    "استمتع بأقوى سيرفرات IPTV في المغرب مع دعم فني مستمر وجودة 4K فائقة السرعة.",

  // ⚠️ تنبيه: تم حذف alternates: { canonical: "/" } من هنا!
  // السبب: وجودها في layout يجعل جوجل يعتبر كل صفحات موقعك الفرعية مجرد نسخة مكررة من الرئيسية.
  // الحل: انقل سطر canonical: "/" إلى ملف الصفحة الرئيسية (app/page.tsx) فقط.

  // 4. إضافة إعدادات Open Graph (مهمة جداً عند مشاركة رابط موقعك في واتساب وتيليجرام وفيسبوك)
  openGraph: {
    type: "website",
    locale: "ar_MA",
    siteName: "IPTV Forja",
    title: "أفضل اشتراك IPTV في المغرب 2026 – سيرفرات بدون تقطيع",
    description:
      "استمتع بأقوى سيرفرات IPTV في المغرب مع دعم فني مستمر وجودة 4K فائقة السرعة.",
    // أضف رابط صورة بانر احترافية لموقعك (يفضل بمقاس 1200x630) لتظهر في واتساب
    images: ["/images/iptv.png"], 
  },

  // 5. أيقونات الموقع (ممتازة ومكتملة كما كتبتها تماماً)
  icons: {
    icon: [
      { url: "/iptvforja.png", sizes: "any" },
      {
        url: "/iptvforja-48x48.png",
        sizes: "48x48",
        type: "image/png",
      },
      {
        url: "/iptvforja-96x96.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        url: "/iptvforja-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/iptvforja-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/iptvforja-180x180.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="ar" dir="rtl">
      <body className="bg-black font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(Organization).replace(/</g, "\\u003c"),
          }}
        />

        <Navbar />

        <main className="h-auto">{children}</main>

        <Footer />

        {gaId && <GoogleAnalytics gaId={gaId} />}

        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "zqkp1tm7rs");
  `}
        </Script>
      </body>
    </html>
  );
}
