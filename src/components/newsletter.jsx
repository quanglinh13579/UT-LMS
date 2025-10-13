function Newsletter() {
  return (
    <section className="w-full bg-white flex items-center justify-center h-[164px] px-4 md:px-8">
      <div className="w-full max-w-[1346px] flex justify-between items-center gap-5 flex-col md:flex-row">
        <div className="flex flex-col gap-2 text-center md:text-left">
          <h2 className="text-[24px] md:text-[20px] lg:text-[24px] font-bold leading-[30px] text-[rgba(1,78,114,1)] font-['Noto_Sans_JP','sans-serif']">
            本日ご参加ください
          </h2>
          <p className="text-[14px] md:text-[13px] lg:text-[14px] font-medium leading-[22px] text-[rgba(73,80,87,1)] font-['Noto_Sans_JP','sans-serif']">
            お得な情報や特別なオファーをメールでお届けします。
          </p>
        </div>

        <div
          className="flex items-center justify-between w-full md:w-[577px] max-w-[577px] h-[68px] md:h-[68px] rounded-[50px] border border-[rgba(222,226,230,1)] shadow-[0_2px_6px_rgba(27,60,108,0.16)] px-[10px] gap-[10px]
            sm:max-w-[500px] sm:h-[56px]
            xs:max-w-[300px]"
        >
          <input
            type="email"
            className="flex-1 border-none outline-none bg-transparent text-[16px] font-medium leading-[24px] text-[#6C757D] 
              font-['Noto_Sans_JP','sans-serif']"
            placeholder="メールアドレスを入力"
            required
          />
          <button
            type="submit"
            className="bg-[#45B6EB] hover:bg-[rgba(9,128,183,1)] text-white text-[16px] font-medium h-[40px] w-[80px] rounded-[9999px] flex items-center justify-center transition sm:h-[44px] sm:w-[100px] sm:text-[18px]"
          > 
          join
          </button>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
