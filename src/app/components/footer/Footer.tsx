
import P from "../HtmlTools/P";
import PGray from "../HtmlTools/PGray";
import H2 from "../HtmlTools/H2";
import LinkRed from "../HtmlTools/LinkRed";
import LinkNormal from "../HtmlTools/LinkNormal";
import LinkGray from "../HtmlTools/LinkButton";
import Border_Row from "../HtmlTools/Border_Row";
import ButtonRed from "../HtmlTools/ButtonRed";
import SocialMedia from "./Socialmedia";
import FooterLinks from "./FooterLinks";

import Image from "next/image";

import { Gift, ShieldCheck } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const cards = [
    {
      id: 1,
      image: "/images/card1.jpg",
      title: "عنوان البطاقة الأولى",
      desc: "هنا تكتب وصفاً مختصراً وواضحاً يوضح تفاصيل الباقة أو الخدمة.",
      href: "/abonnement-iptv",
    },
  ];

  return (
    <footer
      className="relative flex flex-col items-center overflow-hidden bg-[#080808] text-white"
      role="contentinfo"
    >
      {/* الإضاءة الخلفية */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-64 bg-red-600/[0.07] blur-[120px] rounded-full"
        aria-hidden="true"
      />

      {/* CTA - تجربة مجانية */}
      <div className="relative z-10 m-3 mt-12 w-[96%] lg:w-[85%] overflow-hidden rounded-2xl border border-red-600/40 bg-gradient-to-br from-[#171010] via-[#100d0d] to-[#080808] shadow-2xl shadow-red-950/20 transition-all duration-500 hover:border-red-500/60">

        {/* خط أحمر علوي */}
        <div className="h-[3px] w-full bg-gradient-to-r from-transparent via-red-600 to-transparent" />

        <div className="flex flex-col-reverse sm:flex-row items-center">

          {/* المحتوى */}
          <div className="w-full sm:w-1/2 lg:w-[70%] md:w-[80%] p-5 md:p-7 lg:p-9 md:flex md:flex-row-reverse md:justify-around md:items-center">

            <div className="md:w-1/2 text-center md:text-right">

              <div className="inline-flex items-center gap-2 mb-3 rounded-full border border-red-500/25 bg-red-600/10 px-3 py-1 text-xs font-bold text-red-400">
                <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                ابدأ المشاهدة الآن
              </div>

              <H2>
                ابدأ تجربتك <LinkRed href="/abonnement-iptv"> الآن</LinkRed>
              </H2>

              <P>
                جرب أقوى خدمة IPTV بجودة عالية واستمتع بمحتوى لا محدود
              </P>

              <div className="mt-4 flex items-center justify-center md:justify-start gap-2 text-sm text-zinc-300">
                <ShieldCheck size={17} className="text-red-500 shrink-0" />
                <span>لا تحتاج لبطاقة ائتمان</span>
              </div>
            </div>

            <div className="flex flex-col justify-center mt-5 md:mt-0 md:px-5 md:w-1/2">
              <ButtonRed
                LinkText="ابدأ تجربة مجانية"
                href="/Test-Iptv"
                icon={<Gift />}
              />
            </div>
          </div>

          {/* الصورة */}
          <div className="relative w-full h-44 sm:w-1/2 md:w-[20%] lg:w-[30%] md:h-48 overflow-hidden">
            <Image
              src="/images/tv.webp"
              alt="الأجهزة المدعومة لخدمة IPTV"
              fill
              className="object-contain transition-transform duration-700 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#100d0d] via-transparent to-transparent sm:bg-gradient-to-r sm:from-[#100d0d] sm:via-transparent sm:to-transparent" />
          </div>
        </div>
      </div>

      {/* روابط الفوتر والمعلومات */}
      <div className="relative z-10 w-full px-5 py-12 md:px-8 lg:px-12">

        <div className="flex flex-wrap justify-center gap-y-12 gap-x-6 md:flex-row">

          {/* 1. روابط مهمة */}
          <FooterLinks
            title="روابط مهمة"
            links={[
              { label: "الصفحة الرئيسية", href: "#" },
              { label: "من نحن", href: "#" },
              { label: "باقات IPTV والأسعار", href: "#" },
              { label: "التجربة المجانية", href: "#" },
              { label: "اتصل بنا", href: "#" },
            ]}
          />

          {/* 2. خدمات IPTV */}
          <FooterLinks
            title="خدمات IPTV"
            links={[
              { label: "اشتراك IPTV المغرب", href: "#" },
              { label: "القنوات الرياضية", href: "#" },
              { label: "الأفلام والمسلسلات", href: "#" },
              { label: "قنوات الأطفال", href: "#" },
              { label: "الأجهزة المدعومة", href: "#" },
            ]}
          />

          {/* 3. الدليل والمحتوى */}
          <FooterLinks
            title="الدليل والمحتوى"
            links={[
              { label: "المدونة", href: "#" },
              { label: "دليل التثبيت", href: "#" },
              { label: "قائمة القنوات", href: "#" },
              { label: "الأسئلة الشائعة", href: "#" },
              { label: "آراء العملاء", href: "#" },
            ]}
          />

          {/* 4. السياسات القانونية */}
          <FooterLinks
            title="السياسات القانونية"
            links={[
              { label: "سياسة الخصوصية", href: "#" },
              { label: "الشروط والأحكام", href: "#" },
              { label: "سياسة aاسترجاع الأموال", href: "/remboursement" },
              { label: "سياسة الاستخدام", href: "#" },
              { label: "ملفات تعريف الارتباط", href: "#" },
            ]}
          />

          {/* معلومات الموقع والشعار */}
          <section className="w-full max-w-sm text-white flex flex-col items-center justify-center p-4 text-center rounded-2xl border border-white/[0.07] bg-white/[0.02]">

            {/* Logo */}
            <div className="relative w-52 h-20 mb-3">
              <Image
                src="/iptvforjaa.webp"
                alt="IPTV FORJA Logo"
                fill
                className="object-contain"
              />
            </div>

            {/* Description */}
            <p className="max-w-2xl text-zinc-400 text-sm leading-8">
              IPTVFORJA هي وجهتك الأولى لمشاهدة القنوات العالمية والمحتوى الترفيهي
              بجودة عالية وثبات لا مثيل له. استمتع بتجربة مشاهدة احترافية في أي
              وقت ومن أي مكان.
            </p>

            <div className="w-full my-5">
              <Border_Row width="w-[90%]" />
            </div>

            {/* Social Media */}
            <div className="flex flex-wrap justify-center gap-3">

              <SocialMedia
                ariaLabel="Facebook"
                href="https://www.facebook.com/profile.php?id=61588986598921"
              >
                icon
              </SocialMedia>

              <SocialMedia
                ariaLabel="Instagram"
                href="https://www.instagram.com/iptvforja?igsh=MW5qaWhjbjN2MmFvNQ=="
              >
                icon
              </SocialMedia>

              <SocialMedia
                ariaLabel="YouTube"
                href="https://www.youtube.com/channel/UCDIvL4bm2Hel87bC8gxyaOw"
              >
                icon
              </SocialMedia>

              <SocialMedia
                ariaLabel="TikTok"
                href="https://www.tiktok.com/@iptvforja"
              >
                icon
              </SocialMedia>

              <SocialMedia
                ariaLabel="X"
                href="https://x.com/IptvForja"
              >
                icon
              </SocialMedia>

            </div>
          </section>
        </div>
      </div>

      {/* الكلمات المفتاحية */}
      <div className="relative z-10 w-full border-y border-red-600/30 bg-[#0d0d0d] px-4 py-7">

        <div className="flex flex-wrap items-center justify-center gap-3">

          <LinkGray href="/abonnement-iptv">شراء اشتراك IPTV</LinkGray>

          <LinkGray href="/abonnement-iptv">طلب اشتراك IPTV</LinkGray>

          <LinkGray href="/abonnement-iptv">أفضل اشتراك IPTV</LinkGray>

          <LinkGray href="/abonnement-iptv">شراء IPTV بسعر مناسب</LinkGray>

          <LinkGray href="/abonnement-iptv">أفضل سعر اشتراك IPTV</LinkGray>

          <LinkGray href="/abonnement-iptv">اشتراك IPTV فوري التفعيل</LinkGray>

          <LinkGray href="/abonnement-iptv">شراء اشتراك IPTV سنوي</LinkGray>

          <LinkGray href="/abonnement-iptv">اشتراك IPTV لمدة 12 شهراً</LinkGray>

          <LinkGray href="/abonnement-iptv">شراء IPTV بجودة 4K</LinkGray>

          <LinkGray href="/abonnement-iptv">شراء IPTV للتلفاز الذكي</LinkGray>

          <LinkGray href="/abonnement-iptv">شراء IPTV لأجهزة Android TV</LinkGray>

          <LinkGray href="/abonnement-iptv">اشتراك IPTV لجميع الأجهزة</LinkGray>

        </div>
      </div>

      {/* إخلاء المسؤولية */}
      <section className="relative z-10 w-full px-5 py-10 md:px-10 lg:px-32">

        <div className="mx-auto max-w-6xl rounded-2xl border border-b-mist-900 bg-white/[0.02] p-5 md:p-7">

          <div className="flex items-center justify-center gap-2 mb-4">
            <ShieldCheck size={19} className="text-red-500" />
            <span className="text-sm font-bold text-zinc-300">
              إخلاء المسؤولية وحقوق النشر
            </span>
          </div>

          <PGray>
            IPTVFORJA لا يملك أو يدير أي قنوات تلفزيونية أو محتوى محمي بحقوق
            النشر. جميع العلامات التجارية والأسماء والشعارات المذكورة في هذا
            الموقع تعود إلى أصحابها الشرعيين. توفر IPTVFORJA خدمة تقنية تساعد
            المستخدمين على إدارة وتشغيل المحتوى الذي يملكون حق الوصول إليه. يتحمل
            المستخدم وحده مسؤولية استخدام الخدمة بما يتوافق مع القوانين المحلية
            وحقوق الملكية الفكرية المعمول بها في بلده. إذا كنت صاحب حقوق وترغب في
            الإبلاغ عن أي محتوى أو استفسار متعلق بحقوق النشر، يرجى التواصل معنا
            عبر صفحة اتصل بنا. باستخدامك لهذا الموقع فإنك توافق على سياسة الخصوصية
            وشروط الاستخدام الخاصة بنا.
          </PGray>

        </div>
      </section>

    </footer>
  );
}
