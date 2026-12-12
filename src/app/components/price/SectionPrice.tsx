import React from 'react'
import Price from './Price'
import H1 from '../HtmlTools/H1'

export default function SectionPrice() {
  return (
    <section className="  flex flex-col mt-20 items-center justify-center " aria-labelledby="pricing-title">
      <div className="w-[90%]  ">
        <H1>
          افضل اشتراك iptv 
        </H1>
        
        <h2 id="pricing-title" className="text-3xl md:text-4xl font-black text-center tracking-tight">
          اختر خطة اشتراك IPTV المناسبة لك
        </h2>
        
        <p className="text-[14px] md:text-base text-[#8d8f94] max-w-lg mx-auto leading-relaxed">
          استمتع بأفضل  IPTV جودة بث بدون تقطيع 
          <span className="text-slate-200 block mt-2 font-medium">
           اشترك الآن في اشتراك IPTV واستمتع بمشاهدة مباريات  والقنوات الرياضية العالمية والأفلام والمسلسلات بجودة عالية
          </span>
        </p>
      </div>

      {/* تحسين الـ Grid لتقليل جهد المتصفح في الحسابات Layout Reflow */}
      <div className=" pb-5  flex flex-wrap  items-center justify-center  gap-4 w-full  px-4 ">
        <Price
          month="شهر واحد"
          eur="9"
          planId="1-month"
          link="https://wa.me/212609851199?text=أريد+الاشتراك+الشهر+الواحد"
        />
        <Price
          month="3 أشهر"
          eur="14"
          planId="3-months"
           link="https://wa.me/212609851199?text=أريد+الاشتراك+3+أشهر"
        />
        <Price
          month="6 أشهر"
          eur="20"
          planId="6-months"
           link="https://wa.me/212609851199?text=أريد+الاشتراك+6+أشهر"
        />
        <Price
          month="12 شهراً"
          eur="34"
          featured={true}
          planId="12-months"
           link="https://wa.me/212609851199?text=أريد+الاشتراك+12+أشهر"
        />
      </div>
    </section>
  )
}