import { homeContent } from "@/app/Data_Home/HomeContent";

export const HomeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    // 1. تعريف الصفحة الرئيسية وربطها بالموقع والشركة
    {
      "@type": "WebPage",
      "@id": "https://iptvforja.com",
      "url": "https://iptvforja.com",
      "name": "أفضل اشتراك IPTV في المغرب 2026 – باقات متنوعة وسيرفرات بدون تقطيع",
      "isPartOf": { "@id": "https://iptvforja.com" },
      "about": { "@id": "https://iptvforja.com" },
      "inLanguage": "ar-MA",
    },

    // 2. سكيما باقات الاشتراك الأربعة (Product)
    

    // 3. سكيما الأسئلة الشائعة الجديدة (تُستدعى تلقائياً من HomeContent)
    {
      "@type": "FAQPage",
      "mainEntity": homeContent.faqs.map((item) => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.answer,
        },
      })),
    },
  ],
};
