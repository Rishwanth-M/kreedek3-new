import SectionWrapper from "../components/ui/SectionWrapper";
import Heading from "../components/ui/Heading";
import BenefitCard from "../components/ui/BenefitCard";

export default function Benefits() {
  const data = [
  {
    title: "For Children",
    items: [
      "Structured physical activity",
      "Athletic skill development",
      "Increased confidence and discipline",
      "Reduced screen time",
      "Healthier lifestyle",
    ],
  },
  {
    title: "For Parents",
    items: [
      "Professional coaching within the township",
      "No travel required",
      "Measurable progress tracking",
      "Safe and structured environment",
    ],
  },
  {
    title: "For the Community",
    items: [
      "Stronger engagement",
      "Better use of facilities",
      "Active and healthy culture",
    ],
  },
];

  return (
    <SectionWrapper id="benefits">
  <Heading
    title="Why KⅢ ?"
    subtitle="This is more than sport. It is a system to build athletes and strong individuals"
  />

  <div className="max-w-4xl mx-auto mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">

  <div className="bg-white/5 border border-white/10 rounded-xl p-4">
    <p className="text-green-400 font-semibold text-sm mb-1">Discover Talent</p>
    <p className="text-gray-400 text-xs">
      We don’t entertain kids. We train them
    </p>
  </div>

  <div className="bg-white/5 border border-white/10 rounded-xl p-4">
    <p className="text-green-400 font-semibold text-sm mb-1">2-2-2 System</p>
    <p className="text-gray-400 text-xs">
      Discipline is built through consistency
    </p>
  </div>

  <div className="bg-white/5 border border-white/10 rounded-xl p-4">
    <p className="text-green-400 font-semibold text-sm mb-1">Build Champions</p>
    <p className="text-gray-400 text-xs">
      Real physical and mental development
    </p>
  </div>

</div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-10">
    {data.map((item, i) => (
      <BenefitCard key={i} {...item} />
    ))}
  </div>
</SectionWrapper>
  );
}