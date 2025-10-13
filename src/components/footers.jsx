
function Footers() {
  return (
    <section
      className="bg-[rgba(1,78,114,1)] w-full h-auto flex flex-col text-center justify-center px-[169px] py-[48px]
        max-[940px]:px-[60px] max-[940px]:py-[40px]
        max-[584px]:px-[20px] max-[584px]:py-[30px]"
    >
      <div
        className="footers-block w-full grid grid-cols-3 grid-rows-[auto_auto] gap-[30px]
          max-[940px]:grid-cols-2 max-[940px]:grid-rows-[auto_auto_auto]
          max-[584px]:grid-cols-1 max-[584px]:grid-rows-[auto_auto_auto_auto] max-[584px]:gap-[20px]"
      >
        <div className="footers-box flex flex-col items-start text-left gap-[32px]">
          <a className="footers-logo flex justify-center items-center">
            <img src="/image/Logo.png" alt="Logo" className="w-[40px] h-[40px]" />
          </a>

          <ul className="footers-links list-none m-0 p-0">
            <li className="footers-link-item flex gap-[8px] mb-[10px]">
              <a href="#" className="footers-link text-white text-[14px] leading-[22px] font-[400]">会社概要</a>
            </li>
            <li className="footers-link-item flex gap-[8px] mb-[10px]">
              <a href="#" className="footers-link text-white text-[14px] leading-[22px] font-[400]">ニュースセンタ</a>
            </li>
            <li className="footers-link-item flex gap-[8px] mb-[10px]">
              <a href="#" className="footers-link text-white text-[14px] leading-[22px] font-[400]">採用情報</a>
            </li>
            <li className="footers-link-item flex gap-[8px] mb-[10px]">
              <a href="#" className="footers-link text-white text-[14px] leading-[22px] font-[400]">ビジョン</a>
            </li>
          </ul>
        </div>

        {/* box 2 */}
        <div className="footers-box flex flex-col items-start text-left gap-[32px]">
          <h3 className="footers-title text-white font-[700] text-[18px] leading-[26px]">特徴</h3>
          <ul className="footers-links list-none m-0 p-0">
            <li className="footers-link-item flex gap-[8px] mb-[10px]">
              <a href="#" className="footers-link text-white text-[14px] leading-[22px] font-[400]">いつでもどこでも学習可能</a>
            </li>
            <li className="footers-link-item flex gap-[8px] mb-[10px]">
              <a href="#" className="footers-link text-white text-[14px] leading-[22px] font-[400]">自分のペースで学べる</a>
            </li>
            <li className="footers-link-item flex gap-[8px] mb-[10px]">
              <a href="#" className="footers-link text-white text-[14px] leading-[22px] font-[400]">豊富な教材とコンテンツ</a>
            </li>
            <li className="footers-link-item flex gap-[8px] mb-[10px]">
              <a href="#" className="footers-link text-white text-[14px] leading-[22px] font-[400]">録画された授業の視聴</a>
            </li>
            <li className="footers-link-item flex gap-[8px] mb-[10px]">
              <a href="#" className="footers-link text-white text-[14px] leading-[22px] font-[400]">インタラクティブな学習体験</a>
            </li>
          </ul>
        </div>

        {/* box 3 */}
        <div className="footers-box flex flex-col items-start text-left gap-[32px]">
          <h3 className="footers-title text-white font-[700] text-[18px] leading-[26px]">フォローしてください</h3>
          <div className="footers-social flex">
            <a href="#" className="footers-social-link text-white hover:opacity-80">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="#" className="footers-social-link text-white hover:opacity-80 ml-[20px]">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" className="footers-social-link text-white hover:opacity-80 ml-[20px]">
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </div>

        <div
          className="footers-bottom col-span-3 border-t border-white/20 pt-[15px] flex justify-between items-center text-[14px] mt-0
            max-[940px]:col-span-2 max-[940px]:flex-col max-[940px]:gap-[9px] max-[940px]:text-center
            max-[584px]:col-span-1 max-[584px]:flex-col max-[584px]:gap-[10px] max-[584px]:text-[12px]"
        >
          <div className="footers-bottom-left flex items-center gap-[14px] max-[470px]:gap-[5px]">
            <a className="footers-bottom-logo">
              <img src="/image/Logo.png" alt="Logo" className="w-[24px] h-[24px]" />
            </a>
            <h3 className="footers-bottom-title text-white text-[13px] font-[400] max-[584px]:text-[10px]">
              学習管理システムプラットフォームに関するすべての権利を留保します。
            </h3>
          </div>

          <div className="footers-bottom-right flex items-center gap-[24px] max-[584px]:flex-col max-[584px]:gap-[8px]">
            <span className="flex items-center gap-[8px] text-white text-[13px] max-[584px]:text-[12px]">
              <img src="./image/icon4.png" alt="phone" className="footers-bottom-icon w-[16px] h-[16px]" />
              098765432112
            </span>
            <span className="flex items-center gap-[8px] text-white text-[13px] max-[584px]:text-[12px]">
              <img src="./image/icon3.png" alt="email" className="footers-bottom-icon w-[16px] h-[16px]" />
              info@gmail.com
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Footers;
