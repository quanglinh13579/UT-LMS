function FeatureCard({ icon, number, subtitle, description }) {
  return (
    <div
      className="bg-white flex flex-col gap-[12px] transition-transform duration-200 ease-in-out hover:-translate-y-[5px] w-[calc(25%-36px)]
        max-[1024px]:w-[calc(50%-20px)]
        max-[636px]:w-full max-[636px]:max-w-[320px] mx-auto"
    >
      <div className="w-[80px] h-[80px]">
        <img
          src={icon}
          alt={subtitle}
          className="w-full h-full rounded-[20px] object-cover"
        />
      </div>

      <h3 className="text-[24px] leading-[30px] text-[#333] font-[700]">{number}</h3>
      <p className="text-[24px] leading-[30px] font-[700]">{subtitle}</p>
      <span className="text-[14px] leading-[22px] font-[400] text-[rgba(108,117,125,1)] block">
        {description}
      </span>
    </div>
  );
}

export default FeatureCard;
