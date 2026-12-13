
import Grid from "./components/HtmlTools/Grid";
import Accordion from "./components/Accordion";
import H2 from "./components/HtmlTools/H2";
import P from "./components/HtmlTools/P";
import DivScreen from "./components/HtmlTools/DivScreen";
import My_List from "./components/ChannelList/My_List";
import { homeContent } from "./Data_Home/HomeContent";
import Subsciab from "./components/Subsciab";


 


export default function Home() {
  const { sports } = homeContent;
  const { news } = homeContent;
  const { movies } = homeContent;
  const { kids } = homeContent;
  const list = [
    { src: '/images/abonement-iptv-1mois.webp', alt: 'abonement-iptv-1mois',  href: 'https://wa.me/212609851199?text=اريد+اشتراك+شهر+واحد', title: 'Abonnement IPTV', },
    { src: '/images/abonement-iptv-3mois.webp', alt: 'abonement-iptv-3mois',  href: 'https://wa.me/212609851199?text=اريد+اشتراك+3+أشهر', title: 'Abonnement IPTV' },
    { src: '/images/abonement-iptv-6mois.webp', alt: 'abonement-iptv-6mois',  href: 'https://wa.me/212609851199?text=اريد+اشتراك+6+أشهر', title: 'Abonnement IPTV' },
    { src: '/images/abonement-iptv-12mois.webp', alt: 'abonement-iptv-12mois',  href: 'https://wa.me/212609851199?text=اريد+اشتراك+12+شهر', title: 'Abonnement IPTV' },
  
  ]
 
  return (
    <main className="  relative overflow-x-auto">
       
   
  
      <DivScreen></DivScreen>

      <My_List />
      

      <Grid alt={sports.alt} src="/images/sanae.png" title={sports.title} paragraph={sports.paragraph}  alt2="" src2="/images/beinsport-abonementiptv.webp" title2={sports.title2} paragraph2={sports.paragraph2} />
      
      <Grid alt={news.alt} src="/images/ghazza.webp" title={news.title} paragraph={news.paragraph}  alt2={news.alt2} src2="/images/news-abonementiptv.webp" title2={news.title2} paragraph2={news.paragrah2} />
      <Grid alt={movies.alt} src="/images/netflix.webp" title={movies.title} paragraph={movies.paragraph}  alt2={movies.alt2} src2="/images/netflix-abonementiptv.webp" title2={movies.title2} paragraph2={movies.paragraph2} />
      <Grid alt={kids.alt} src="/images/kids.webp" title={kids.title} paragraph={kids.paragraph}  alt2={kids.alt2} src2="/images/kids-abonementiptv.webp" title2={kids.title2} paragraph2={kids.paragraph2}   />
      <Subsciab items={list}/>







      {/* --- الأسئلة الشائعة --- */}
      <div className="py-10 text-center   px-4">
        <H2>الأسئلة الشائعة حول اشتراك IPTV</H2>

        <Accordion title="كم سعر اشتراك iptv؟">
          <P>تعتمد تكلفة الاشتراك على:</P>
          <P>• مدة الاشتراك (3 أشهر / سنة)</P>
          <P>يمكنك اختيار ما يناسبك… مع توفير كبير عند الاشتراك السنوي.</P>
        </Accordion>

        <Accordion title="ما هو iptv وكيف يعمل؟">
          <P>
            هو تلفزيون يعمل عبر الإنترنت بدلاً من الأقمار الصناعية. مع اشتراك
            iptv بدون تقطيع تستطيع مشاهدة:
          </P>
          <P>
            ✓ القنوات المباشرة ✓ القنوات المشفرة ✓ الأفلام ✓ المسلسلات ✓ المحتوى
            عند الطلب من أي مكان في العالم.
          </P>
        </Accordion>

        <Accordion title="ما هو اشتراك iptv">
          <P>
            هو اشتراك واحد يشمل: قناة تلفزيونية مباشرة، قنوات رياضية مشفرة، بث
            عالمي، باقات حسب الدولة، قنوات السعودية، مكتبة VOD ضخمة، بدون تقطيع.
          </P>
        </Accordion>

        <Accordion title="ما هو أفضل موقع اشتراكات iptv؟">
          <P>
            نحن نقدم: أفضل سيرفر iptv، ثبات عالي، أكثر من 46565 قناة، أكثر من 95
            باقة، دعم على مدار الساعة، تجارب مجانية حقيقية.
          </P>
        </Accordion>

        <Accordion title="كيف يتم الاشتراك في iptv؟">
          <P>
            اطلب التجربة المجانية 12 ساعة، اختر الباقة، ادفع عبر البطاقة، يصلك
            الاشتراك تلقائياً خلال دقائق.
          </P>
        </Accordion>

        <Accordion title="هل يمكن تشغيل اشتراكات iptv على اكثر من جهاز؟">
          <P>
            يمكن توصيل الاشتراك بعدة أجهزة، لكن جهاز واحد فقط يمكنه المشاهدة في
            نفس الوقت لضمان استقرار البث.
          </P>
        </Accordion>

        <Accordion title="هل لا يوجد اشتراك IPTV يعمل على جهازين؟">
          <P>
            نعم، بعض الاشتراكات تسمح بذلك لكن البث يكون ضعيفاً. نوصي بجهاز واحد
            لضمان جودة 4K المستقرة.
          </P>
        </Accordion>
      </div>
    </main>
  );
}
