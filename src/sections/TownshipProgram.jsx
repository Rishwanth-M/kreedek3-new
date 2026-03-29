import SectionWrapper from "../components/ui/SectionWrapper";
import Heading from "../components/ui/Heading";
import ProgramItem from "../components/ui/ProgramItem";

import boxingImg from "../assets/boxing.jpeg";
import mudgarImg from "../assets/mudgar.jpeg";
import mobilityImg from "../assets/mobility.jpeg";

export default function Program() {
  return (
    <SectionWrapper id="program">

      {/* 🔥 HEADING */}
      <Heading
        title="What the KⅢ Program Includes"
        subtitle="A complete system built on three pillars"
      />

      

      {/* 🧩 PROGRAM ITEMS */}
      <div className="space-y-20 md:space-y-28">

        <ProgramItem
          number="01"
          title="Boxing Fundamentals"
          description=" Coordination, Reflexes, Confidence, Discipline"
          image={boxingImg}
        />

        <ProgramItem
          number="02"
          title="Mudgar Strength Training"
          description="Grip strength, Posture, Full-body strength"
          image={mudgarImg}
          reverse
        />

        <ProgramItem
          number="03"
          title="Mobility & Functional Conditioning"
          description="Flexibility, Balance, Injury resistance"
          image={mobilityImg}
        />

      </div>

    </SectionWrapper>
  );
}