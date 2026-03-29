import SectionWrapper from "../components/ui/SectionWrapper";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

// 👉 If you have auth context, import it
// import { useAuth } from "../context/AuthContext";

export default function ProgramDetails({ user }) {
  const navigate = useNavigate();

  return (
    <SectionWrapper>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto text-center"
      >

        {/* 🔥 TITLE */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
          Program Details
        </h2>

        <p className="text-gray-400 mb-12 text-sm sm:text-base">
          Everything you need to know about the K3 Athlete Batch
        </p>

        {/* 💎 GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

          {/* 📍 LOCATION */}
          <div className="group p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl hover:border-green-400/40 hover:shadow-lg transition-all duration-300">
            <div className="text-3xl mb-4">📍</div>

            <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">
              Location
            </p>

            <h3 className="text-lg font-semibold text-white leading-snug">
              Begonia Homes – K3 Athlete Batch
            </h3>
          </div>

          {/* ⏰ TIMINGS */}
          <div className="group p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl hover:border-green-400/40 hover:shadow-lg transition-all duration-300">
            <div className="text-3xl mb-4">⏰</div>

            <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">
              Timings
            </p>

            <h3 className="text-lg font-semibold text-white">
              4 PM – 6 PM
            </h3>
          </div>

          {/* ⚠️ LIMITED */}
          <div className="group p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl hover:border-green-400/40 hover:shadow-lg transition-all duration-300">
            <div className="text-3xl mb-4">⚠️</div>

            <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">
              Availability
            </p>

            <h3 className="text-lg font-semibold text-green-400">
              Limited Batch Size
            </h3>
          </div>

        </div>

        {/* 🚀 CTA */}
        <div className="mt-12">
          <button
            onClick={() => {
              if (!user) {
                navigate("/login");
              } else {
                navigate("/enroll");
              }
            }}
            className="px-8 py-3 rounded-xl bg-green-500 hover:bg-green-600 transition font-semibold text-black shadow-lg hover:shadow-green-500/20"
          >
            Secure Your Spot
          </button>

          <p className="text-xs text-gray-500 mt-3">
            Limited seats. Enrollment closes once full.
          </p>
        </div>

      </motion.div>

    </SectionWrapper>
  );
}