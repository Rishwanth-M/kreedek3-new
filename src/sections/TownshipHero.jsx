import { motion } from "framer-motion";
import Button from "../components/ui/Button";
import logo from "../assets/k3.png";
import { Link } from "react-router-dom";

export default function TownshipHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden px-5 sm:px-6">

      {/* 🌟 Background Glow */}
      <div className="absolute w-[500px] sm:w-[700px] h-[500px] sm:h-[700px] bg-green-500/20 blur-[150px] rounded-full top-[-200px] left-1/2 -translate-x-1/2"></div>

      <div className="relative z-10 max-w-4xl mx-auto">

        {/* 🔥 LOGO */}
        <motion.img
          src={logo}
          alt="Kreedentials Logo"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 0.95, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-20 sm:w-24 md:w-50 mx-auto mb-4"
        />

        {/* 🏆 MAIN TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight tracking-tight"
        >
          KREEDENTIALS
          <span className="block text-green-400 mt-2 text-2xl sm:text-3xl md:text-4xl font-semibold">
            KⅢ Township Program
          </span>
        </motion.h1>

        {/* 💬 TAGLINE */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-green-400 mt-5 text-lg sm:text-xl md:text-2xl font-medium"
        >
          No off season. Champions are built daily.
        </motion.p>

        {/* 📄 SUBTEXT */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-gray-400 mt-6 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
        >
          We bring structured, professional sports training directly into your
          community. This isn’t just an activity class — it’s a system designed
          to build strength, discipline, and confidence in children.
        </motion.p>

        {/* 🚀 CTA BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button
            as={Link}
            to="/signup"
            className="w-full sm:w-auto px-8 py-3 text-base font-semibold"
          >
            Enroll Now
          </Button>

          <Button
            as={Link}
            to="/contact"
            variant="outline"
            className="w-full sm:w-auto px-8 py-3 text-base font-semibold"
          >
            Book Demo
          </Button>
        </motion.div>

      </div>
    </section>
  );
}