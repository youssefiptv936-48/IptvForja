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

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTiktok,
  FaX,
} from "react-icons/fa6";

import Image from "next/image";

import { Gift, ShieldCheck } from "lucide-react";
export default function Footer() {
  // الحصول على السنة الحالية تلقائياً لجعل المحتوى يبدو "محدثاً" دائماً أمام جوجل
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
      className="h-auto  flex flex-col items-center"
      role="contentinfo"
    >
      <div className=" m-1 border border-solid border-red-600 rounded-2xl overflow-hidden min-h-40  md:h-20 md:w-[95%] p-1    lg:w-[80%] flex  flex-row ">
        {/* المحتوى فوق الصورة */}
        <div className=" w-1/2 lg:w-[70%] md:w-[80%] h-auto md:flex md:flex-row-reverse md:justify-around p-2    ">
          <div className=" md:w-1/2">
            <H2>
              ابدأ تجربتك <LinkRed href="/abonnement-iptv"> الآن</LinkRed>
            </H2>
            <P>جرب أقوى خدمة IPTV بجودة عالية واستمتع بمحتوى لا محدود</P>
            <div className="mt-2 flex items-center gap-2 text-sm text-white/80">
              <ShieldCheck size={16} />
              <span>لا تحتاج لبطاقة ائتمان</span>
            </div>
          </div>
          <div className="flex flex-col justify-center  md:px-10 md:w-1/2">
            <ButtonRed
              LinkText="ابدأ تجربة مجانية"
              href="/Test-Iptv"
              icon={<Gift />}
            />
          </div>
        </div>
        <div className="relative min-h-40 md:h-20 w-1/2 lg:w-[30%] md:w-[20%] overflow-hidden">
          <Image
            src="/images/tv.webp"
            alt="الأجهزة المدعومة لخدمة IPTV"
            fill
            className=" object-fill md:object-contain "
          />
        </div>
      </div>

      <div className="  w-full  p-4  flex flex-wrap md:flex-row   ">
        {/* 1. روابط مهمة */}
        <FooterLinks
          title="روابط مهمة"
          links={[
            { label: "الصفحة الرئيسية", href: "/" },
            { label: "من نحن", href: "/about" },
            { label: "باقات IPTV والأسعار", href: "/pricing" },
            { label: "التجربة المجانية", href: "/free-trial" },
            { label: "اتصل بنا", href: "/contact" },
          ]}
        />

        {/* 2. خدمات IPTV */}
        <FooterLinks
          title="خدمات IPTV"
          links={[
            { label: "اشتراك IPTV المغرب", href: "/iptv-morocco" },
            { label: "القنوات الرياضية", href: "/sports-channels" },
            { label: "الأفلام والمسلسلات", href: "/movies-series" },
            { label: "قنوات الأطفال", href: "/kids-channels" },
            { label: "الأجهزة المدعومة", href: "/supported-devices" },
          ]}
        />

        {/* 3. الدليل والمحتوى */}
        <FooterLinks
          title="الدليل والمحتوى"
          links={[
            { label: "المدونة", href: "/blog" },
            { label: "دليل التثبيت", href: "/installation-guide" },
            { label: "قائمة القنوات", href: "/channels-list" },
            { label: "الأسئلة الشائعة", href: "/faq" },
            { label: "آراء العملاء", href: "/reviews" },
          ]}
        />

        {/* 4. السياسات القانونية */}
        <FooterLinks
          title="السياسات القانونية"
          links={[
            { label: "سياسة الخصوصية", href: "/privacy-policy" },
            { label: "الشروط والأحكام", href: "/terms" },
            { label: "سياسة استرجاع الأموال", href: "/refund-policy" },
            { label: "سياسة الاستخدام", href: "/acceptable-use" },
            { label: " ملفات تعريف الارتباط", href: "/cookies-policy" },
          ]}
        />

        <section className="w-96  text-white flex flex-col items-center justify-center p-2 text-center">
          {/* Logo */}
          <div className="relative w-50 h-18  ">
            <Image
              src="/iptvforjaa.webp"
              alt="IPTV FORJA Logo"
              fill
              className="object-contain"
            />
          </div>

          {/* Description */}
          <p
            className="
          max-w-2xl
          text-slate-300
          text-[16px]
          
      
        "
          >
            IPTVFORJA هي وجهتك الأولى لمشاهدة القنوات العالمية والمحتوى الترفيهي
            بجودة عالية وثبات لا مثيل له. استمتع بتجربة مشاهدة احترافية في أي
            وقت ومن أي مكان.
          </p>

          <Border_Row width="w-[90%]" />
          <div className="flex gap-2">
            <SocialMedia
              ariaLabel="Facebook"
              href="https://www.facebook.com/profile.php?id=61588986598921"
            >
              <FaFacebookF />
            </SocialMedia>

            <SocialMedia
              ariaLabel="Instagram"
              href="https://www.instagram.com/iptvforja?igsh=MW5qaWhjbjN2MmFvNQ=="
            >
              <FaInstagram />
            </SocialMedia>

            <SocialMedia
              ariaLabel="YouTube"
              href="https://www.youtube.com/channel/UCDIvL4bm2Hel87bC8gxyaOw"
            >
              <FaYoutube />
            </SocialMedia>

            <SocialMedia
              ariaLabel="TikTok"
              href="https://www.tiktok.com/@iptvforja"
            >
              <FaTiktok />
            </SocialMedia>

            <SocialMedia ariaLabel="X" href="https://x.com/IptvForja">
              <FaX />
            </SocialMedia>
          </div>
        </section>
      </div>

      <div className=" border-y  border-red-600 border-solid flex items-center justify-center flex-wrap gap-1  p-5  w-full">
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
      <section className="text-center p-10 md:px-10 lg:px-35">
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
      </section>
    </footer>
  );
}
