import React from "react";

export default function Banner() {
  return (
    <section className="flex flex-wrap items-center justify-center px-[72px] py-[24px] mt-[50px] mb-[50px] bg-transparent
      max-[1024px]:flex-col max-[1024px]:text-center
      max-[683px]:px-[24px] max-[683px]:py-[16px]">

      <div className="flex-1 max-[683px]:mb-[24px]">
        <h2 className="text-[55px] font-[700] text-[rgba(9,128,183,1)] leading-[72px] mb-[48px]
          max-[1024px]:text-[36px] max-[1024px]:leading-[44px]
          max-[683px]:text-[34px] max-[683px]:leading-[40px] 
          font-['Noto_Sans_JP','sans-serif']">
          <span className="block">学びと教えることの</span>
          <span className="block">喜び...</span>
        </h2>

        <p className="text-[18px] leading-[26px] text-[rgba(52,58,64,1)]
          mb-[48px] font-[500] tracking-[0px] align-middle
          max-[683px]:text-[16px] max-[683px]:leading-[24px]
          font-['Noto_Sans_JP','sans-serif']"
         > UT LMSは、講師がビデオコース、ライブクラス、テキスト<br />コースを作成・公開して収益を得られるようにし、学生が最も <br />簡単な方法で学習できるよう支援する、充実した教育プラッ <br />トフォームです。
        </p>

        <div className="w-[505px] max-w-full h-[68px] flex items-center gap-4 bg-[rgba(255,255,255,1)] rounded-[50px] px-[16px] py-[12px] shadow-[0_2px_6px_rgba(27,60,108,0.16)] border border-[rgba(222,226,230,1)]
          max-[683px]:w-full max-[683px]:h-[56px]"
					>
          <input
            type="text"
            placeholder="コース、講師を検索"
            className="flex-1 text-[16px] leading-[24px] font-[500] text-[rgba(108,117,125,1)] placeholder:text-[rgba(108,117,125,1)] border-none outline-none rounded-[60px] px-3
            font-['Noto_Sans_JP','sans-serif']"
          />

          <button
            type="submit"
            className="flex items-center justify-center flex-none w-[80px] h-[44px] leading-none bg-[#45B6EB] text-white text-[18px] font-[500] rounded-[24px] shadow-[#A58D8D29] hover:bg-[rgba(9,128,183,1)] transition
            font-['Noto_Sans_JP','sans-serif']"
          > 検索
          </button>
        </div>
      </div>
        <img
          src="/image/Group 1000004723.png"
          alt="banner"
          className="max-w-full block translate-x-[10px] -translate-y-[5px]"
        />
    </section>
  );
}
