function Footer() {
  return (
    <section className="bg-[rgba(69,182,235,1)] flex items-center justify-center text-center w-full h-auto py-[50px] px-[20px]">
      <div className="w-full h-[98px] mx-auto flex flex-col items-center justify-center">
        <h3
          className="font-[700] text-[24px] leading-[30px] text-[rgba(255,255,255,1)] mb-[8px]
            max-624:text-[18px] max-624:leading-[26px]
            max-529:text-[14px] max-529:leading-[20px]"
        >
          本当に大切なことに集中-創造的で役立つレッスンを。
        </h3>

        <p
          className="font-[400] text-[14px] leading-[22px] text-[rgba(255,255,255,1)]
            max-624:text-[13px] max-624:leading-[20px]
            max-529:text-[10px] max-529:leading-[16px]"
        >
          <span className="block">
            学習の機会を広げ、地理的な障壁を打ち破り、学習者に柔軟性をもたらすうえで
          </span>
          <span className="block">
            のテクノロジーの役割を重視し、学びをより簡単かつ効果的なものにします。
          </span>
        </p>
      </div>
    </section>
  );
}

export default Footer;
