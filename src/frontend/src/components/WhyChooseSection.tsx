import { CheckCircle2 } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface CounterProps {
  target: number;
  suffix?: string;
  duration?: number;
  active: boolean;
}

function AnimatedCounter({
  target,
  suffix = "",
  duration = 2200,
  active,
}: CounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutCubic
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, target, duration]);

  return (
    <span>
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

const stats = [
  { value: 25, suffix: "+", label: "Years Experience", note: "Since 1999" },
  {
    value: 450000,
    suffix: "+",
    label: "Patients Treated",
    note: "Pan West Bengal",
  },
  {
    value: 6,
    suffix: "",
    label: "Specializations",
    note: "Chronic Conditions",
  },
  {
    value: 100,
    suffix: "%",
    label: "Natural Medicines",
    note: "Zero Side Effects",
  },
];

const trustCards = [
  {
    title: "25+ Years Experience",
    desc: "Decades of refined clinical expertise and deep knowledge of Materia Medica.",
  },
  {
    title: "450,000+ Patients",
    desc: "A legacy of trust built through thousands of successful treatments.",
  },
  {
    title: "Safe Natural Medicines",
    desc: "100% natural homeopathic remedies with zero harmful side effects.",
  },
  {
    title: "Personalized Treatment",
    desc: "Every prescription is uniquely crafted for the individual patient's constitution.",
  },
  {
    title: "Root Cause Healing",
    desc: "Addresses the origin of disease for deep, lasting, and holistic recovery.",
  },
];

export default function WhyChooseSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="why-choose"
      ref={ref}
      className="py-24 lg:py-32"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.97 0.018 145) 0%, #eff6ff 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-4 tracking-wide uppercase">
            Why Choose Us
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Why Choose Dr. Mashiruddin?
          </h2>
          <p className="text-foreground/60 max-w-xl mx-auto text-base">
            Decades of proven expertise, compassionate care, and a commitment to
            natural healing.
          </p>
        </motion.div>

        {/* Animated counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card rounded-3xl p-6 text-center shadow-soft hover:shadow-card transition-all duration-300"
            >
              <p className="font-serif text-3xl lg:text-4xl font-bold text-primary mb-1">
                <AnimatedCounter
                  target={s.value}
                  suffix={s.suffix}
                  active={isInView}
                />
              </p>
              <p className="font-semibold text-foreground text-sm mb-1">
                {s.label}
              </p>
              <p className="text-xs text-muted-foreground">{s.note}</p>
            </motion.div>
          ))}
        </div>

        {/* Trust cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {trustCards.map((tc, i) => (
            <motion.div
              key={tc.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              className="glass-card rounded-3xl p-5 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300"
            >
              <CheckCircle2 className="w-6 h-6 text-primary mb-3" />
              <h3 className="font-serif text-sm font-bold text-foreground mb-2 leading-snug">
                {tc.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {tc.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
