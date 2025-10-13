import { features } from "../data/features";
import FeatureItem from "./featureItem";
import { useLmsContext } from "../context/LmsContext";

function Feature() {
  const { query } = useLmsContext();

  const filteredFeatures = features.filter(
    (item) =>
      item.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section
      className="flex items-center justify-center py-[72px] px-[168px] bg-white
        max-[1024px]:px-[48px] max-[1024px]:py-[56px]
        max-[636px]:py-[30px] max-[636px]:px-[16px]"
    >
      <div
        className="flex flex-wrap justify-between w-full gap-y-[48px] gap-x-[48px]
          max-[1024px]:gap-x-[32px] max-[1024px]:gap-y-[40px]
          max-[636px]:flex-col max-[636px]:gap-y-[24px]"
      >
        {filteredFeatures.length > 0 ? (
          filteredFeatures.map((item) => (
            <FeatureItem key={item.id} {...item} />
          ))
        ) : (
          <p className="text-center text-gray-500 w-full">Không tìm thấy</p>
        )}
      </div>
    </section>
  );
}

export default Feature;
