import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

const slides = [
  {
    id: 1,
    name: "Globule Granules",
    subtitle: "30C · Classical Dilution",
    bg: "#fefce8",
    bgGrad: "linear-gradient(135deg, #fefce8 0%, #fef9c3 50%, #fefce8 100%)",
    accentColor: "#d97706",
  },
  {
    id: 2,
    name: "Tincture Extract",
    subtitle: "Mother Tincture · Φ",
    bg: "#eff6ff",
    bgGrad: "linear-gradient(135deg, #eff6ff 0%, #dbeafe 50%, #eff6ff 100%)",
    accentColor: "#2563eb",
  },
  {
    id: 3,
    name: "Liquid Remedy",
    subtitle: "Diluted · Potentized",
    bg: "#fdf2f8",
    bgGrad: "linear-gradient(135deg, #fdf2f8 0%, #fce7f3 50%, #fdf2f8 100%)",
    accentColor: "#db2777",
  },
];

/* Globules Bottle SVG (Medicine 1) */
function GlobuleBottle({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 140 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-full transition-all duration-500 ${active ? "drop-shadow-2xl" : "drop-shadow-md"}`}
      role="img"
      aria-label="Homeopathic globule granules bottle"
    >
      <title>Homeopathic Globule Granules</title>
      <defs>
        <linearGradient id="glass1" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#bbf7d0" stopOpacity="0.9" />
          <stop offset="40%" stopColor="#f0fdf4" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#dcfce7" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="cap1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16a34a" />
          <stop offset="100%" stopColor="#065f46" />
        </linearGradient>
        <radialGradient id="globule" cx="35%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#f0f0f0" />
          <stop offset="100%" stopColor="#d4d4d4" />
        </radialGradient>
        <filter id="shadow1">
          <feDropShadow dx="0" dy="4" stdDeviation="8" floodOpacity="0.15" />
        </filter>
      </defs>
      <rect x="52" y="8" width="36" height="18" rx="9" fill="url(#cap1)" />
      <rect
        x="55"
        y="18"
        width="30"
        height="6"
        rx="3"
        fill="#065f46"
        opacity="0.5"
      />
      <path
        d="M58 22 L58 50 Q58 56 52 58 L38 62 Q30 64 30 72 L30 220 Q30 232 44 234 L96 234 Q110 234 110 220 L110 72 Q110 64 102 62 L88 58 Q82 56 82 50 L82 22 Z"
        fill="url(#glass1)"
        stroke="#86efac"
        strokeWidth="1.5"
        filter="url(#shadow1)"
      />
      <path
        d="M40 80 Q38 100 38 140 L38 210"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.7"
      />
      <rect
        x="36"
        y="130"
        width="68"
        height="72"
        rx="8"
        fill="white"
        opacity="0.85"
        stroke="#86efac"
        strokeWidth="1"
      />
      {[
        [55, 90],
        [70, 86],
        [85, 91],
        [62, 103],
        [77, 100],
        [88, 106],
        [52, 115],
        [65, 113],
        [80, 116],
        [90, 112],
        [58, 124],
        [72, 122],
      ].map(([cx, cy]) => (
        <circle
          key={`g-${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r="5.5"
          fill="url(#globule)"
          stroke="#e5e7eb"
          strokeWidth="0.8"
        />
      ))}
      <text
        x="70"
        y="150"
        textAnchor="middle"
        fontSize="8"
        fontWeight="700"
        fill="#065f46"
        fontFamily="Georgia, serif"
      >
        Dr. M. Mashiruddin
      </text>
      <text x="70" y="163" textAnchor="middle" fontSize="6.5" fill="#16a34a">
        GLOBULES
      </text>
      <text
        x="70"
        y="175"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fill="#1a1a1a"
      >
        30C
      </text>
      <line
        x1="44"
        y1="181"
        x2="96"
        y2="181"
        stroke="#86efac"
        strokeWidth="0.8"
      />
      <text x="70" y="191" textAnchor="middle" fontSize="5.5" fill="#6b7280">
        Classical Homeopathy
      </text>
      <ellipse cx="70" cy="234" rx="40" ry="6" fill="#d1fae5" opacity="0.8" />
    </svg>
  );
}

/* Amber Bottle SVG (Medicine 2) */
function AmberBottle({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 140 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-full transition-all duration-500 ${active ? "drop-shadow-2xl" : "drop-shadow-md"}`}
      role="img"
      aria-label="Standard homeopathic medicine bottle"
    >
      <title>Standard Homeopathic Bottle</title>
      <defs>
        <linearGradient id="amber" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#92400e" stopOpacity="0.9" />
          <stop offset="35%" stopColor="#d97706" stopOpacity="0.85" />
          <stop offset="70%" stopColor="#f59e0b" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#a16207" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="cap2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#44403c" />
          <stop offset="100%" stopColor="#1c1917" />
        </linearGradient>
        <filter id="shadow2">
          <feDropShadow dx="0" dy="4" stdDeviation="8" floodOpacity="0.2" />
        </filter>
      </defs>
      <rect x="50" y="6" width="40" height="22" rx="11" fill="url(#cap2)" />
      {[0, 4, 8, 12, 16].map((i) => (
        <rect
          key={`ridge-${i}`}
          x={53 + i * 5}
          y="7"
          width="3"
          height="20"
          rx="1.5"
          fill="#44403c"
          opacity="0.4"
        />
      ))}
      <path
        d="M56 26 L56 54 Q56 60 50 62 L36 66 Q28 68 28 76 L28 218 Q28 230 42 232 L98 232 Q112 232 112 218 L112 76 Q112 68 104 66 L90 62 Q84 60 84 54 L84 26 Z"
        fill="url(#amber)"
        stroke="#b45309"
        strokeWidth="1.5"
        filter="url(#shadow2)"
      />
      <path
        d="M38 82 Q36 120 36 170 L36 218"
        stroke="rgba(255,200,100,0.4)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <rect
        x="34"
        y="110"
        width="72"
        height="90"
        rx="6"
        fill="#fffbf0"
        stroke="#d97706"
        strokeWidth="1.5"
      />
      <rect x="34" y="110" width="72" height="12" rx="6" fill="#d97706" />
      <text
        x="70"
        y="120"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        fill="white"
        fontFamily="Georgia, serif"
      >
        HOMEOPATHIC
      </text>
      <text
        x="70"
        y="137"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        fill="#78350f"
        fontFamily="Georgia, serif"
      >
        Dr. M. Mashiruddin
      </text>
      <text x="70" y="150" textAnchor="middle" fontSize="6" fill="#92400e">
        B.H.M.S.
      </text>
      <line
        x1="42"
        y1="156"
        x2="98"
        y2="156"
        stroke="#d97706"
        strokeWidth="0.8"
      />
      <text
        x="70"
        y="166"
        textAnchor="middle"
        fontSize="8"
        fontWeight="700"
        fill="#1c1917"
      >
        SULPHUR
      </text>
      <text x="70" y="177" textAnchor="middle" fontSize="6" fill="#92400e">
        200C
      </text>
      <line
        x1="42"
        y1="183"
        x2="98"
        y2="183"
        stroke="#d97706"
        strokeWidth="0.8"
      />
      <text x="70" y="192" textAnchor="middle" fontSize="5" fill="#78350f">
        Classical Homoeopathy
      </text>
      <ellipse cx="70" cy="232" rx="42" ry="6" fill="#92400e" opacity="0.3" />
    </svg>
  );
}

/* Dropper Bottle SVG (Medicine 3) */
function DropperBottle({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 140 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-full transition-all duration-500 ${active ? "drop-shadow-2xl" : "drop-shadow-md"}`}
      role="img"
      aria-label="Liquid homeopathic dropper bottle"
    >
      <title>Liquid Homeopathic Dropper</title>
      <defs>
        <linearGradient id="liquid" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#d1fae5" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#6ee7b7" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="dropper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#be185d" />
          <stop offset="100%" stopColor="#9d174d" />
        </linearGradient>
        <linearGradient id="bottleBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#f0fdf4" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#cffafe" stopOpacity="0.88" />
        </linearGradient>
        <filter id="shadow3">
          <feDropShadow dx="0" dy="4" stdDeviation="8" floodOpacity="0.18" />
        </filter>
        <clipPath id="bottleClip">
          <path d="M52 62 L52 64 Q44 66 40 74 L36 220 Q36 232 50 234 L90 234 Q104 234 104 220 L100 74 Q96 66 88 64 L88 62 Z" />
        </clipPath>
      </defs>
      <ellipse cx="70" cy="18" rx="14" ry="16" fill="url(#dropper)" />
      <ellipse cx="70" cy="14" rx="8" ry="6" fill="#f9a8d4" opacity="0.4" />
      <rect x="66" y="28" width="8" height="30" rx="4" fill="#9d174d" />
      <rect
        x="67"
        y="30"
        width="3"
        height="26"
        rx="1.5"
        fill="#f9a8d4"
        opacity="0.4"
      />
      <rect x="56" y="52" width="28" height="14" rx="7" fill="#475569" />
      <rect
        x="57"
        y="53"
        width="26"
        height="4"
        rx="2"
        fill="#64748b"
        opacity="0.5"
      />
      <path
        d="M52 62 L52 64 Q44 66 40 74 L36 220 Q36 232 50 234 L90 234 Q104 234 104 220 L100 74 Q96 66 88 64 L88 62 Z"
        fill="url(#bottleBody)"
        stroke="#67e8f9"
        strokeWidth="1.5"
        filter="url(#shadow3)"
      />
      <rect
        x="36"
        y="130"
        width="68"
        height="104"
        rx="4"
        fill="url(#liquid)"
        clipPath="url(#bottleClip)"
      />
      <path
        d="M38 132 Q55 126 70 130 Q85 134 102 128"
        stroke="#34d399"
        strokeWidth="1.5"
        fill="none"
        opacity="0.8"
      />
      <path
        d="M46 80 Q44 120 44 180 L44 220"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.65"
      />
      <rect
        x="40"
        y="140"
        width="60"
        height="70"
        rx="6"
        fill="white"
        opacity="0.9"
        stroke="#67e8f9"
        strokeWidth="1"
      />
      <rect x="40" y="140" width="60" height="11" rx="6" fill="#0891b2" />
      <text
        x="70"
        y="149"
        textAnchor="middle"
        fontSize="6.5"
        fontWeight="700"
        fill="white"
      >
        MOTHER TINCTURE
      </text>
      <text
        x="70"
        y="163"
        textAnchor="middle"
        fontSize="6.5"
        fontWeight="700"
        fill="#0e7490"
        fontFamily="Georgia, serif"
      >
        Dr. Mashiruddin
      </text>
      <text
        x="70"
        y="175"
        textAnchor="middle"
        fontSize="7.5"
        fontWeight="700"
        fill="#1c1917"
      >
        CALENDULA Φ
      </text>
      <line
        x1="47"
        y1="181"
        x2="93"
        y2="181"
        stroke="#67e8f9"
        strokeWidth="0.8"
      />
      <text x="70" y="191" textAnchor="middle" fontSize="5" fill="#6b7280">
        Homoeopathic Tincture
      </text>
      <text x="70" y="201" textAnchor="middle" fontSize="5" fill="#6b7280">
        100ml
      </text>
      <ellipse cx="70" cy="234" rx="38" ry="5" fill="#0e7490" opacity="0.25" />
    </svg>
  );
}

const BottleComponents = [GlobuleBottle, AmberBottle, DropperBottle];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  const prev = useCallback(() => setCurrent((c) => (c - 1 + 3) % 3), []);
  const next = useCallback(() => setCurrent((c) => (c + 1) % 3), []);

  useEffect(() => {
    const t = setInterval(next, 4000);
    return () => clearInterval(t);
  }, [next]);

  const activeSlide = slides[current];

  const getPosition = (idx: number) => {
    const diff = (idx - current + 3) % 3;
    if (diff === 0) return "center";
    if (diff === 1) return "right";
    return "left";
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden hero-bg-transition pt-20"
      style={{ background: activeSlide.bgGrad }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-20 left-10 w-64 h-64 rounded-full opacity-20 blur-3xl transition-colors duration-700"
        style={{ background: activeSlide.accentColor }}
      />
      <div
        className="absolute bottom-20 right-10 w-80 h-80 rounded-full opacity-15 blur-3xl transition-colors duration-700"
        style={{ background: activeSlide.accentColor }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        {/* Hero text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-10 lg:mb-14"
        >
          <span className="inline-block px-4 py-1.5 bg-white/60 backdrop-blur-sm border border-white/80 text-xs font-semibold text-primary rounded-full mb-4 shadow-soft">
            25+ Years of Healing · 4,50,000+ Patients
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-5 max-w-3xl mx-auto">
            Natural Healing with
            <br />
            <span className="text-primary">Classical Homeopathy</span>
          </h1>
          <p className="text-base sm:text-lg text-foreground/70 font-medium max-w-xl mx-auto mb-8">
            25+ Years Experience&nbsp;|&nbsp;450,000+ Patients Treated
          </p>
          <button
            type="button"
            onClick={() =>
              document
                .querySelector("#appointment")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground font-semibold rounded-full shadow-card hover:shadow-xl hover:scale-105 transition-all duration-300 text-base"
            data-ocid="hero.primary_button"
          >
            Book Appointment
          </button>
        </motion.div>

        {/* Carousel */}
        <div className="relative w-full max-w-2xl h-72 sm:h-80 flex items-center justify-center">
          {slides.map((_, idx) => {
            const pos = getPosition(idx);
            const BottleComp = BottleComponents[idx];
            const isCenter = pos === "center";
            return (
              <motion.div
                key={slides[idx].id}
                animate={{
                  x: pos === "left" ? "-55%" : pos === "right" ? "55%" : "0%",
                  scale: isCenter ? 1 : 0.62,
                  opacity: isCenter ? 1 : 0.5,
                  zIndex: isCenter ? 10 : 5,
                }}
                transition={{ type: "spring", stiffness: 280, damping: 30 }}
                className="absolute w-44 sm:w-52"
                style={{ height: "100%" }}
                data-ocid={`hero.carousel.item.${idx + 1}`}
              >
                <button
                  type="button"
                  className={`w-full h-full block ${!isCenter ? "cursor-pointer" : "cursor-default"}`}
                  onClick={() => !isCenter && setCurrent(idx)}
                  aria-label={`View ${slides[idx].name}`}
                  tabIndex={isCenter ? -1 : 0}
                >
                  <div
                    className={`w-full h-full ${isCenter ? "animate-float" : ""}`}
                  >
                    <BottleComp active={isCenter} />
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Slide name */}
        <AnimatePresence mode="wait">
          <motion.p
            key={`name-${current}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="text-sm font-semibold text-foreground/60 mt-4 tracking-wide uppercase"
          >
            {activeSlide.name} · {activeSlide.subtitle}
          </motion.p>
        </AnimatePresence>

        {/* Navigation controls */}
        <div className="flex items-center gap-6 mt-6">
          <button
            type="button"
            onClick={prev}
            className="w-10 h-10 rounded-full glass-card border border-white/80 flex items-center justify-center hover:bg-white/90 hover:scale-110 transition-all shadow-soft"
            data-ocid="hero.carousel.pagination_prev"
          >
            <ChevronLeft className="w-5 h-5 text-foreground/70" />
          </button>

          {/* Dots */}
          <div className="flex items-center gap-2.5">
            {slides.map((slide, idx) => (
              <button
                key={`dot-${slide.id}`}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`Go to ${slide.name}`}
                className="transition-all duration-300"
              >
                <motion.div
                  animate={{
                    width: idx === current ? 24 : 8,
                    backgroundColor:
                      idx === current ? activeSlide.accentColor : "#d1d5db",
                  }}
                  transition={{ duration: 0.3 }}
                  className="h-2 rounded-full"
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            className="w-10 h-10 rounded-full glass-card border border-white/80 flex items-center justify-center hover:bg-white/90 hover:scale-110 transition-all shadow-soft"
            data-ocid="hero.carousel.pagination_next"
          >
            <ChevronRight className="w-5 h-5 text-foreground/70" />
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-50"
      >
        <div className="w-px h-8 bg-foreground/40" />
        <span className="text-[10px] uppercase tracking-widest text-foreground/40">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
