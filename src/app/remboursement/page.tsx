import type { Metadata } from "next";
import {
  ShieldCheck,
  CreditCard,
  Clock,
  Headphones,
  AlertCircle,
  CheckCircle2,
  XCircle,
  RefreshCw,
  FileText,
} from "lucide-react";
import Number from "../components/Refund/Number";
import Accordion from "../components/Accordion";
import { Refund } from "../Data_Home/Refund";
import P from "../components/HtmlTools/P";
import RefundCard from "../components/Refund/RefundCard";

export const metadata: Metadata = {
  title: "سياسة الاسترداد والاسترجاع | IPTVFORJA",
  description:
    "اطلع على سياسة الاسترداد والاسترجاع في IPTVFORJA، وتعرّف على شروط طلب استرداد الأموال، والحالات المقبولة، وكيفية التواصل مع فريق الدعم الفني.",
  alternates: {
    canonical: "https://www.iptvforja.com/remboursement",
  },
  openGraph: {
    title: "سياسة الاسترداد والاسترجاع | IPTVFORJA",
    description: "تعرف على شروط وأحكام الاسترداد والاسترجاع في IPTVFORJA.",
    url: "https://www.iptvforja.com/remboursement",
    siteName: "IPTVFORJA",
    locale: "ar_MA",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "سياسة الاسترداد والاسترجاع | IPTVFORJA",
    description:
      "تعرف على سياسة الاسترداد والاسترجاع وشروط طلب استرداد الأموال.",
  },
};

export default function RefundPolicyPage() {
  const { faqs } = Refund;
  return (
    <main dir="rtl" className="min-h-screen bg-black text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-red-600/10 blur-[100px]" />
        <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-red-800/10 blur-[100px]" />

        <div className="relative mx-auto max-w-5xl px-5 py-20 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-red-500/30 bg-red-600/10">
            <ShieldCheck className="h-9 w-9 text-red-500" />
          </div>

          <span className="mb-4 inline-block rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-400">
            الشفافية والثقة أولويتنا
          </span>

          <h1 className="mb-5 text-3xl font-extrabold leading-tight md:text-5xl">
            سياسة الاسترداد
            <span className="text-red-500"> والاسترجاع</span>
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            نحرص في IPTVFORJA على تقديم تجربة واضحة وموثوقة لعملائنا. يرجى قراءة
            سياسة الاسترداد بعناية لمعرفة الشروط والإجراءات المتعلقة بطلب
            استرجاع الأموال.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-red-500" />
              سياسة واضحة
            </div>
            <div className="flex items-center gap-2">
              <Headphones className="h-4 w-4 text-red-500" />
              دعم فني
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-red-500" />
              حماية العملاء
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-5xl px-5 py-14">
        {/* Introduction */}
        <RefundCard
          title="مقدمة"
          description=" توضح هذه السياسة الحالات والإجراءات المتعلقة بطلب استرداد الأموال عند شراء إحدى الخدمات الرقمية من IPTVFORJA. عند إتمام عملية الشراء، نوصيك بالاطلاع على تفاصيل الاشتراك والتأكد من توافقه مع جهازك واحتياجاتك قبل الدفع."
        >
          <AlertCircle className="h-6 w-6 text-red-500" />
        </RefundCard>

        {/* Section 1 */}
        <section className="mb-12">
          <Number title="شروط طلب الاسترداد">
            <span>01</span>
          </Number>

          <p className="mb-6 leading-8 text-gray-400">
            يمكن مراجعة طلب الاسترداد في الحالات التالية، وذلك بعد التحقق من
            تفاصيل الطلب والمشكلة:
          </p>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <RefundCard
              description="وجود خلل يمنع استخدام الخدمة، وتعذر حله بعد التواصل مع الدعم الفني."
              title="مشكلة تقنية مستمرة"
            >
              <CheckCircle2 className="mb-4 h-6 w-6 text-red-500" />
            </RefundCard>

            <RefundCard
              description="عدم وصول بيانات الاشتراك أو تعذر تفعيله بعد إتمام عملية الدفع والتحقق منها."
              title="عدم تفعيل الاشتراك"
            >
              <CheckCircle2 className="mb-4 h-6 w-6 text-red-500" />
            </RefundCard>

            <RefundCard
              description="خصم المبلغ أكثر من مرة مقابل الطلب نفسه، بعد التحقق من عمليات الدفع."
              title="عملية دفع مكررة"
            >
              <CheckCircle2 className="mb-4 h-6 w-6 text-red-500" />
            </RefundCard>

            <RefundCard
              description="وجود خطأ من جانبنا في تنفيذ الطلب يستدعي مراجعة العملية ومعالجتها."
              title="خطأ في معالجة الطلب"
            >
              <CheckCircle2 className="mb-4 h-6 w-6 text-red-500" />
            </RefundCard>
          </div>
        </section>
        {/* Section 2 */}
        <section className="mb-12">
          <Number title="الحالات التي قد لا يشملها الاسترداد">
            <span>02</span>
          </Number>

          <div className="rounded-2xl border border-white/10 bg-[#111214] p-6">
            <div className="space-y-5">
              {[
                "تغيير رأي العميل بعد تفعيل الاشتراك أو بدء استخدام الخدمة.",
                "إدخال بيانات أو معلومات خاطئة من طرف العميل أثناء عملية الشراء.",
                "مشكلات ناتجة عن جهاز العميل أو اتصاله بالإنترنت أو إعداداته الخاصة.",
                "عدم قراءة تفاصيل الاشتراك ومتطلبات التشغيل قبل إتمام عملية الشراء.",
                "مشاركة بيانات الاشتراك أو إساءة استخدامها بما يخالف شروط الخدمة.",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <XCircle className="mt-1 h-5 w-5 shrink-0 text-red-500" />
                  <p className="leading-7 text-gray-400">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Section 3 */}
        <section className="mb-12">
          <Number title="كيفية تقديم طلب الاسترداد">
            <span>03</span>
          </Number>

          <p className="mb-6 leading-8 text-gray-400">
            إذا كنت ترغب في تقديم طلب استرداد، يرجى اتباع الخطوات التالية:
          </p>

          <div className="space-y-4">
            {[
              {
                number: "1",
                title: "التواصل مع الدعم الفني",
                description:
                  "اشرح المشكلة التي تواجهك حتى يتمكن فريقنا من مساعدتك.",
              },
              {
                number: "2",
                title: "إرسال معلومات الطلب",
                description:
                  "قدم رقم الطلب وتاريخ الشراء وإثبات الدفع عند الحاجة.",
              },
              {
                number: "3",
                title: "مراجعة الطلب",
                description:
                  "سيتم التحقق من تفاصيل العملية والمشكلة والأسباب المقدمة.",
              },
              {
                number: "4",
                title: "إبلاغك بالنتيجة",
                description:
                  "سنخبرك بنتيجة المراجعة والإجراء المتخذ بخصوص طلبك.",
              },
            ].map((index) => (
              <RefundCard title={index.title} description={index.description}>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-600 font-bold text-white">
                  {index.number}
                </div>
              </RefundCard>
            ))}
          </div>
        </section>
        {/* Section 4 */}
        <section className="mb-12">

          <RefundCard description="تتم مراجعة كل طلب بشكل منفصل. وفي حال الموافقة على الاسترداد، تتم معالجة العملية وفق طريقة الدفع المستخدمة، وقد تختلف المدة اللازمة لظهور المبلغ في حسابك حسب البنك أو مزود خدمة الدفع.">
           <Number title="مدة معالجة الاسترداد">
            <Clock className="h-7 w-7 text-red-500" />
          </Number>
          </RefundCard>
          

          
        </section>
        {/* Section 5 */}
        <section className="mb-12">
          <Number title="معلومات مهمة قبل الشراء">
            <span>05</span>
          </Number>

          <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6">
            <div className="mb-4 flex items-center gap-3">
              <CreditCard className="h-6 w-6 text-red-500" />
              <h3 className="font-bold text-white">
                يرجى التأكد قبل إتمام الدفع
              </h3>
            </div>

            <ul className="space-y-3 text-sm leading-7 text-gray-300">
              <li>• اختيار الاشتراك المناسب لاحتياجاتك.</li>
              <li>• التأكد من توافق جهازك مع متطلبات الخدمة.</li>
              <li>• التحقق من صحة بياناتك قبل إرسال الطلب.</li>
              <li>• الاحتفاظ بإثبات الدفع ورقم الطلب.</li>
              <li>• قراءة شروط الخدمة قبل إتمام عملية الشراء.</li>
            </ul>
          </div>
        </section>
        {/* FAQ */}
        <section className="mb-12">
          <Number title="الأسئلة الشائعة حول الاسترداد">
            <span>06</span>
          </Number>

          <div className="space-y-3">
            {faqs.map((item, index) => (
              <Accordion key={index} title={item.question}>
                <P>{item.answer}</P>
              </Accordion>
            ))}
          </div>
        </section>
        {/* Contact */}
        <section className="rounded-2xl border border-red-500/20 bg-linear-to-bl from-red-950/50 to-red-900/15 p-7 text-center md:p-10">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600/15">
            <Headphones className="h-7 w-7 text-red-500" />
          </div>

          <h2 className="mb-3 text-2xl font-bold text-white">
            هل تحتاج إلى المساعدة؟
          </h2>

          <p className="mx-auto mb-6 max-w-xl leading-8 text-gray-400">
            إذا كانت لديك أي أسئلة بخصوص سياسة الاسترداد أو تواجه مشكلة في
            اشتراكك، يمكنك التواصل مع فريق الدعم الفني لمساعدتك.
          </p>

          <a
             href="https://wa.me/212609851199?text=أريد+مساعدة+بخصوص+الاسترداد"
            target="_blank"
             rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-7 py-3 font-bold text-white transition-colors hover:bg-red-700"
          >
            تواصل معنا
            <RefreshCw className="h-4 w-4" />
          </a>
        </section>
        {/* Footer Note */}
        <p className="mt-10 text-center text-xs leading-7 text-gray-500">
          تحتفظ IPTVFORJA بحق مراجعة وتحديث هذه السياسة عند الحاجة، مع مراعاة
          القوانين والحقوق المعمول بها.
        </p>
      </div>
    </main>
  );
}
