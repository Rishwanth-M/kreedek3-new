import SectionWrapper from "../components/ui/SectionWrapper";
import { motion } from "framer-motion";

export default function Problem() {
  return (
    <SectionWrapper>

      {/* ================= PROBLEM ================= */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
        className="flex flex-col md:flex-row items-center gap-10 md:gap-16 mb-20 md:mb-28"
      >
        {/* IMAGE */}
        <div className="w-full md:w-1/2">
          <img
            src="https://akm-img-a-in.tosshub.com/indiatoday/images/story/202507/screen-use-among-indian-children-under-five-at-alarming-levels--shows-study-125652319-16x9_0.jpg?VersionId=Z3mpV3F_f_4WxMx2ZtkkvdEV9N2ylMpA"
            className="w-full h-[220px] sm:h-[260px] md:h-[300px] object-cover rounded-2xl shadow-lg"
          />
        </div>

        {/* CONTENT */}
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-400 mb-4">
            Where We Stand Today
          </h2>

          <p className="text-gray-400 text-sm sm:text-base md:text-lg mb-6 leading-relaxed">
            Most kids are spending more time indoors than ever before.
          </p>

          <ul className="space-y-3 text-gray-300 text-sm sm:text-base">
            <li className="flex items-start gap-3">
              <span className="text-green-400 mt-1">✔</span>
              Increased screen time affecting health
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-400 mt-1">✔</span>
              Lack of structured physical training
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-400 mt-1">✔</span>
              Reduced focus, discipline, and confidence
            </li>
          </ul>
        </div>
      </motion.div>

      {/* ================= SOLUTION ================= */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
        className="flex flex-col md:flex-row-reverse items-center gap-10 md:gap-16"
      >
        {/* IMAGE */}
        <div className="w-full md:w-1/2">
          <img
            src="https://res.cloudinary.com/dafoanpxr/image/upload/v1774452839/WhatsApp_Image_2026-03-25_at_9.02.32_PM_ynogcw.jpg"
            className="w-full h-[220px] sm:h-[260px] md:h-[300px] object-cover rounded-2xl shadow-lg"
          />
        </div>

        {/* CONTENT */}
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-400 mb-4">
            The Kreedentials Way
          </h2>

          <p className="text-gray-400 text-sm sm:text-base md:text-lg mb-6 leading-relaxed">
            KⅢ introduces a structured, coach-led system inside the township.
          </p>

          <ul className="space-y-3 text-gray-300 text-sm sm:text-base">
            <li className="flex items-start gap-3">
              <span className="text-green-400 mt-1">✔</span>
              6-day training schedule
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-400 mt-1">✔</span>
              Certified, experienced coaches
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-400 mt-1">✔</span>
              Measurable performance tracking
            </li>
          </ul>
        </div>
      </motion.div>

    </SectionWrapper>
  );
}