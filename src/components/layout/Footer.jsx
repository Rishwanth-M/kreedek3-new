import { Link, useNavigate } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import logo from "../../assets/logo.png";

export default function Footer() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <footer className="relative mt-24 border-t border-white/10 bg-black/50 backdrop-blur-xl">

      {/* 🌟 TOP GLOW */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-green-500/10 blur-[120px]"></div>

      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-4 gap-10 relative z-10">

        {/* 🔥 BRAND */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={logo} className="w-12 h-12" />
            <h2 className="text-xl font-bold text-white">KREEDENTIALS</h2>
          </div>

          <p className="text-gray-400 text-sm leading-relaxed">
            Building disciplined, confident, and strong children through
            structured sports training systems.
          </p>
        </div>

        {/* 🔗 QUICK LINKS */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>

          <div className="flex flex-col gap-2 text-gray-400">

            <Link to="/" className="hover:text-green-400 transition">
              Home
            </Link>

            <button
              onClick={() => navigate("/#program")}
              className="text-left hover:text-green-400 transition"
            >
              Program
            </button>

            <Link to="/coaches" className="hover:text-green-400 transition">
              Coaches
            </Link>

            <Link to="/contact" className="hover:text-green-400 transition">
              Contact
            </Link>

          </div>
        </div>

        {/* 🏋️ PROGRAM LINKS */}
        <div>
          <h3 className="text-white font-semibold mb-4">Explore</h3>

          <div className="flex flex-col gap-2 text-gray-400">

            <button
              onClick={() => navigate("/township")}
              className="text-left hover:text-green-400 transition"
            >
              Township Program
            </button>

            <a
              href="https://kreedentials.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-green-400 transition"
            >
              Our Merchandise
            </a>

            <button
              onClick={() => {
                if (!user) navigate("/login");
                else navigate("/enroll");
              }}
              className="text-left text-green-400 font-medium mt-2"
            >
              Enroll Now →
            </button>

          </div>
        </div>

        {/* 📞 CONTACT + SOCIAL */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact</h3>

          <div className="space-y-3 text-gray-400 text-sm">

            <div className="flex items-center gap-2">
              <Mail size={16} className="text-green-400" />
              support@kreedentials.com
            </div>

            <div className="flex items-start gap-2">
              <MapPin size={16} className="text-green-400 mt-1" />
              Hyderabad, India
            </div>

            {/* 📸 INSTAGRAM */}
            <a
  href="https://instagram.com/k3_by_kreedentials"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-2 hover:text-green-400 transition mt-3"
>
  {/* Instagram SVG */}
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-green-400"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37a4 4 0 1 1-7.75 1.13 4 4 0 0 1 7.75-1.13z" />
    <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
  </svg>

  Instagram
</a>

          </div>
        </div>

      </div>

      {/* 🔻 BOTTOM */}
      <div className="border-t border-white/10 py-4 text-center text-xs text-gray-500">
        © 2026 Kreedentials. All rights reserved.
      </div>

    </footer>
  );
}