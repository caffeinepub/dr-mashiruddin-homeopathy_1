import { Activity, HeartPulse, Leaf, Shield, Star, Wind } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const treatments = [
  {
    icon: Leaf,
    title: "Skin Diseases",
    desc: "Eczema, psoriasis, urticaria, acne, and all forms of chronic and acute skin conditions treated naturally.",
    color: "bg-green-50 text-green-700",
    border: "border-green-100",
  },
  {
    icon: Wind,
    title: "Respiratory Disorders",
    desc: "Asthma, bronchitis, sinusitis, chronic cough, and allergic rhinitis addressed at the root level.",
    color: "bg-blue-50 text-blue-700",
    border: "border-blue-100",
  },
  {
    icon: Activity,
    title: "Digestive Disorders",
    desc: "IBS, acidity, gastritis, constipation, and other digestive complaints resolved with gentle remedies.",
    color: "bg-amber-50 text-amber-700",
    border: "border-amber-100",
  },
  {
    icon: Shield,
    title: "Allergies",
    desc: "Food, seasonal, and environmental allergies managed safely without side effects using homoeopathy.",
    color: "bg-purple-50 text-purple-700",
    border: "border-purple-100",
  },
  {
    icon: Star,
    title: "Pediatric Diseases",
    desc: "Safe, gentle homeopathic care for children — ear infections, colic, recurrent fever, and growth issues.",
    color: "bg-pink-50 text-pink-700",
    border: "border-pink-100",
  },
  {
    icon: HeartPulse,
    title: "Chronic Disease Treatment",
    desc: "Hypertension, diabetes complications, arthritis, thyroid disorders, and other chronic ailments managed holistically.",
    color: "bg-teal-50 text-teal-700",
    border: "border-teal-100",
  },
];

export default function TreatmentsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="treatments" ref={ref} className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-4 tracking-wide uppercase">
            Specializations
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Conditions We Treat
          </h2>
          <p className="text-foreground/60 max-w-xl mx-auto text-base">
            Dr. Mashiruddin specializes in chronic and difficult-to-treat
            conditions using time-tested classical homeopathic methods.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {treatments.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.09, ease: "easeOut" }}
              className={`group glass-card border ${t.border} rounded-3xl p-7 shadow-soft hover:shadow-card hover:-translate-y-2 transition-all duration-300 cursor-default`}
            >
              <div
                className={`w-12 h-12 rounded-2xl ${t.color.split(" ")[0]} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
              >
                <t.icon className={`w-6 h-6 ${t.color.split(" ")[1]}`} />
              </div>
              <h3 className="font-serif text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {t.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t.desc}
              </p>
              <div className="mt-5 w-8 h-0.5 bg-primary/30 group-hover:w-16 transition-all duration-500 rounded-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
