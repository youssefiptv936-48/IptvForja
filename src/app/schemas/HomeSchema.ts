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
    {
      "@type": "ItemList",
      "name": "باقات اشتراك IPTVFORJA",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "Product",
            "name": "اشتراك IPTV شهر واحد",
            "image": "https://iptvforja.com",
            "description":
              "اشتراك IPTV لمدة شهر واحد بجودة عالية 4K، خادم مستقر، يدعم جميع الأجهزة وقنوات عالمية.",
            "brand": { "@id": "https://iptvforja.com" },
            "offers": {
              "@type": "Offer",
              "price": "9.99",
              "priceCurrency": "USD",
              "availability": "https://schema.org",
              "url": "https://iptvforja.com",
            },
          },
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "Product",
            "name": "اشتراك IPTV 3 أشهر",
            "image": "https://iptvforja.com",
            "description":
              "اشتراك IPTV لمدة 3 أشهر بجودة عالية 4K، خادم مستقر، يدعم جميع الأجهزة وقنوات عالمية.",
            "brand": { "@id": "https://iptvforja.com" },
            "offers": {
              "@type": "Offer",
              "price": "14.99",
              "priceCurrency": "USD",
              "availability": "https://schema.org",
              "url": "https://iptvforja.com",
            },
          },
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "Product",
            "name": "اشتراك IPTV 6 أشهر",
            "image": "https://iptvforja.com",
            "description":
              "اشتراك IPTV لمدة 6 أشهر بجودة عالية 4K، خادم مستقر، يدعم جميع الأجهزة وقنوات عالمية.",
            "brand": { "@id": "https://iptvforja.com" },
            "offers": {
              "@type": "Offer",
              "price": "20.99",
              "priceCurrency": "USD",
              "availability": "https://schema.org",
              "url": "https://iptvforja.com",
            },
          },
        },
        {
          "@type": "ListItem",
          "position": 4,
          "item": {
            "@type": "Product",
            "name": "اشتراك IPTV 12 شهر",
            "image": "https://iptvforja.com",
            "description":
              "اشتراك IPTV سنوي لمدة 12 شهراً بجودة عالية 4K، خادم مستقر، يدعم جميع الأجهزة وقنوات عالمية.",
            "brand": { "@id": "https://iptvforja.com" },
            "offers": {
              "@type": "Offer",
              "price": "34.99",
              "priceCurrency": "USD",
              "availability": "https://schema.org",
              "url": "https://iptvforja.com",
            },
          },
        },
      ],
    },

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
