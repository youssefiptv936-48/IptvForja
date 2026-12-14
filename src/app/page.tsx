import type { Metadata } from "next";
import Grid from "./components/HtmlTools/Grid";
import Accordion from "./components/Accordion";
import H2 from "./components/HtmlTools/H2";
import P from "./components/HtmlTools/P";
import DivScreen from "./components/HtmlTools/DivScreen";
import My_List from "./components/ChannelList/My_List";
import { homeContent } from "./Data_Home/HomeContent";
import { HomeSchema } from "./schemas/HomeSchema";
import Subsciab from "./components/Subsciab";

export const metadata: Metadata = {
  title: {
    absolute:
      "أفضل اشتراك IPTV في المغرب 2026 – باقات متنوعة وسيرفرات بدون تقطيع",
  },
  description:
    "اشترك الآن في أقوى سيرفر IPTV في المغرب بجودة 4K وبدون تقطيع. باقات مرنة (شهر، 3، 6، 12 شهراً) تشمل القنوات الرياضية والأفلام مع تفعيل فوري ودعم فني عبر واتساب.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "أفضل اشتراك IPTV في المغرب 2026 – باقات متنوعة وسيرفرات بدون تقطيع",
    description:
      "باقات IPTV مرنة (شهر، 3، 6، 12 شهراً) بجودة 4K وتفعيل فوري عبر واتساب. جرب الخدمة مجاناً الآن!",
    url: "https://iptvforja.com",
    images: ["/images/iptv.png"],
  },
};

export default function Home() {
  // ✅ 1. تصحيح: استخراج faqs مع باقي البيانات من homeContent
  const { sports, news, movies, kids, faqs } = homeContent;

  const list = [
    {
      src: "/images/abonement-iptv-1mois.webp",
      alt: "اشتراك IPTV شهر واحد",
      href: "https://wa.me/212609851199?text=اريد+اشتراك+شهر+واحد",
      title: "اشتراك IPTV شهر واحد - $9.99",
    },
    {
      src: "/images/abonement-iptv-3mois.webp",
      alt: "اشتراك IPTV 3 أشهر",
      href: "https://wa.me/212609851199?text=اريد+اشتراك+3+أشهر",
      title: "اشتراك IPTV 3 أشهر - $14.99",
    },
    {
      src: "/images/abonement-iptv-6mois.webp",
      alt: "اشتراك IPTV 6 أشهر",
      href: "https://wa.me/212609851199?text=اريد+اشتراك+6+أشهر",
      title: "اشتراك IPTV 6 أشهر - $20.99",
    },
    {
      src: "/images/abonement-iptv-12mois.webp",
      alt: "اشتراك IPTV 12 شهر",
      href: "https://wa.me/212609851199?text=اريد+اشتراك+12+شهر",
      title: "اشتراك IPTV 12 شهر - $34.99",
    },
  ];

  return (
    <section className="relative overflow-x-auto">
      {/* ✅ 2. تصحيح: وضع السكريبت داخل return بعد فتح <section> مباشرة */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(HomeSchema).replace(/</g, "\\u003c"),
        }}
      />

      <DivScreen></DivScreen>

      <My_List />

      <Grid
        alt={sports.alt}
        src="/images/iptv.png"
        title={sports.title}
        paragraph={sports.paragraph}
        alt2={sports.alt2}
        src2="/images/beinsport-abonementiptv.webp"
        title2={sports.title2}
        paragraph2={sports.paragraph2}
      />

      <Grid
        alt={news.alt}
        src="/images/ghazza.webp"
        title={news.title}
        paragraph={news.paragraph}
        alt2={news.alt2}
        src2="/images/news-abonementiptv.webp"
        title2={news.title2}
        paragraph2={news.paragrah2}
      />

      <Grid
        alt={movies.alt}
        src="/images/netflix.webp"
        title={movies.title}
        paragraph={movies.paragraph}
        alt2={movies.alt2}
        src2="/images/netflix-abonementiptv.webp"
        title2={movies.title2}
        paragraph2={movies.paragraph2}
      />

      <Grid
        alt={kids.alt}
        src="/images/kids.webp"
        title={kids.title}
        paragraph={kids.paragraph}
        alt2={kids.alt2}
        src2="/images/kids-abonementiptv.webp"
        title2={kids.title2}
        paragraph2={kids.paragraph2}
      />

      <Subsciab items={list} />

      {/* --- الأسئلة الشائعة --- */}
      <div className="py-10 text-center px-4">
        <H2>الأسئلة الشائعة حول اشتراك IPTV</H2>
        {faqs.map((item, index) => (
          <Accordion key={index} title={item.question}>
            <P>{item.answer}</P>
          </Accordion>
        ))}
      </div>
    </section>
  );
}
