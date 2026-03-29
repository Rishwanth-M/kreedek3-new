import SectionWrapper from "../components/ui/SectionWrapper";
import Heading from "../components/ui/Heading";
import StatCard from "../components/ui/StatCard";

import {
  BarChart3,
  Activity,
  Trophy,
  LineChart,
} from "lucide-react";

export default function Progress() {
  const stats = [
    {
      icon: BarChart3,
      title: "Data-Driven Insights",
      description:
        "Data-driven tracking of strength, endurance, mobility",
    },
    {
      icon: Activity,
      title: "Visible Growth Metrics",
      description:
        "Visible improvement metrics",
    },
    {
      icon: LineChart,
      title: "Quarterly progress reports",
      description:
        "Structured assessments ensure continuous development.",
    },
    {
      icon: Trophy,
      title: "Gamified Learning",
      description:
        "- Gamified system to keep kids engaged",
    },
  ];

  return (
    <SectionWrapper>

      <Heading
        title="Built to Measure Progress"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((item, i) => (
          <StatCard key={i} {...item} />
        ))}
      </div>

    </SectionWrapper>
  );
}