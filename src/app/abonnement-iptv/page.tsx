import type { Metadata } from 'next';
import Subsciab from '../components/Subsciab';
import Reviews from '../components/Reviews';



export const metadata: Metadata = {
  title: 'باقات اشتراك IPTV في المغرب | أسعار IPTV Forja',

  description:
    'اكتشف باقات اشتراك IPTV Forja في المغرب بأسعار مناسبة، اشتراكات شهرية وسنوية، قنوات رياضية، أفلام ومسلسلات، جودة عالية وبث مستقر بدون تقطيع.',

  keywords: [
    'باقات IPTV',
    'اشتراك IPTV المغرب',
    'أسعار IPTV المغرب',
    'اشتراك IPTV Forja',
    'Forja IPTV',
    'IPTV Forja',
    'اشتراك IPTV شهري',
    'اشتراك IPTV سنوي',
    'IPTV بدون تقطيع',
    'أفضل اشتراك IPTV في المغرب',
    'abonnement IPTV Maroc',
    'prix IPTV Maroc',
  ],
};

export default function Page() {
  const pricingList = [
  { month: "شهر واحد", link: "https://wa.me/212609851199?text=أريد+اشتراك+شهر+واحد", mad: "99" },
  { month: "3 أشهر", link: "https://wa.me/212609851199?text=أريد+اشتراك+3+أشهر", mad: "149" },
  { month: "6 أشهر", link: "https://wa.me/212609851199?text=أريد+اشتراك+6+أشهر", mad: "199" },
  { month: "12 شهر", link: "https://wa.me/212609851199?text=أريد+اشتراك+12+شه", mad: "349" },
];

const reviewList = [
  { fullName: "أيوب العلوي", descUser: "تجربة ممتازة، جودة الصورة واضحة جداً والقنوات الرياضية تعمل بشكل مستقر. جربته في عدة مباريات وكانت التجربة رائعة.", subsciabDate: "قبل يومين • اشتراك 12 شهر" },
  { fullName: "إلياس المرابط", descUser: "سرعة التفعيل كانت مفاجأة بالنسبة لي، حصلت على بيانات الاشتراك بسرعة وكان الدعم متعاوناً في شرح خطوات التشغيل.", subsciabDate: "قبل 5 أيام • اشتراك 6 أشهر" },
  { fullName: "أنس الكتاني", descUser: "أكثر شيء أعجبني هو تنوع القنوات ومكتبة الأفلام والمسلسلات. أجد دائماً محتوى جديداً للمشاهدة.", subsciabDate: "قبل أسبوع • اشتراك 12 شهر" },
  { fullName: "خالد الزهراني", descUser: "استعمل الاشتراك يومياً على التلفاز الذكي، التشغيل سهل وجودة المشاهدة جيدة جداً. تجربة موفقة.", subsciabDate: "قبل 12 يوماً • اشتراك 3 أشهر" },
  { fullName: "محمد أمين الراشدي", descUser: "خدمة تستحق التجربة، تم مساعدتي في إعداد التطبيق على الهاتف والتلفاز بكل سهولة. أشكر فريق الدعم على حسن التعامل.", subsciabDate: "قبل 3 أيام • اشتراك 12 شهر" },
  { fullName: "نادية بنعيسى", descUser: "اشتراك مناسب للعائلة، توجد قنوات متنوعة للأطفال والأفلام والبرامج الترفيهية. واجهة التشغيل سهلة جداً.", subsciabDate: "قبل أسبوعين • اشتراك 6 أشهر" },
];


  return (
    <main>
      <section style={{ contentVisibility: 'auto' }}>
        <Subsciab items={pricingList} />
             <Reviews items={reviewList}/>
        
      </section>
    </main>
  );
}