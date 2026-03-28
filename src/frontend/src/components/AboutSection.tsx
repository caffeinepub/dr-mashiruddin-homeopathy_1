import { Award, Clock, Heart, Users } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const qualities = [
  {
    icon: Award,
    title: "Accurate Diagnosis",
    desc: "Thorough case analysis following classical homeopathic principles for precise prescriptions.",
  },
  {
    icon: Users,
    title: "Individualized Prescriptions",
    desc: "Every patient receives a unique treatment tailored to their specific constitution and symptoms.",
  },
  {
    icon: Heart,
    title: "Compassionate Care",
    desc: "A deeply human approach — listening, understanding, and caring for each patient personally.",
  },
  {
    icon: Clock,
    title: "Root Cause Healing",
    desc: "Treats the underlying cause, not just symptoms, for long-lasting natural recovery.",
  },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 lg:py-32"
      style={{
        background:
          "linear-gradient(180deg, #ffffff 0%, oklch(0.97 0.018 145) 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: doctor info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-4 tracking-wide uppercase">
              About the Doctor
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-2 leading-tight">
              Dr. M. Mashiruddin
            </h2>
            <p className="text-primary font-semibold text-sm mb-6">
              B.H.M.S. (Calcutta University) · Classical Homeopath
            </p>
            <p className="text-foreground/70 text-base leading-relaxed mb-6">
              With over{" "}
              <strong className="text-foreground">
                25 years of clinical practice
              </strong>{" "}
              and a record of treating more than{" "}
              <strong className="text-foreground">4,50,000 patients</strong>,
              Dr. M. Mashiruddin is one of the most trusted homeopathic
              physicians in West Bengal.
            </p>
            <p className="text-foreground/70 text-base leading-relaxed mb-8">
              Specializing in chronic and difficult diseases, Dr. Mashiruddin
              follows the classical homeopathic approach — identifying the root
              cause of illness and providing safe, gentle, and long-lasting
              natural treatment through individualized prescriptions.
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6">
              {[
                { value: "25+", label: "Years Experience" },
                { value: "450K+", label: "Patients Treated" },
                { value: "6", label: "Specializations" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="glass-card rounded-2xl px-5 py-3 shadow-soft"
                >
                  <p className="font-serif text-2xl font-bold text-primary">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: quality cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {qualities.map((q, i) => (
              <motion.div
                key={q.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.15 + i * 0.1,
                  ease: "easeOut",
                }}
                className="glass-card rounded-3xl p-6 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <q.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-serif text-base font-bold text-foreground mb-2">
                  {q.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {q.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
