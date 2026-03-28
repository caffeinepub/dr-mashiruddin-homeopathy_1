import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useRef, useState } from "react";

const testimonials = [
  {
    id: "t1",
    name: "Priya Chatterjee",
    location: "Malda, West Bengal",
    rating: 5,
    text: "I had been suffering from chronic eczema for over 8 years. After just 3 months of treatment with Dr. Mashiruddin, my skin has completely cleared. I can hardly believe the transformation. His medicines are gentle and highly effective.",
    condition: "Chronic Eczema",
    initials: "PC",
  },
  {
    id: "t2",
    name: "Ramesh Kumar Sharma",
    location: "Dalkhola, Uttar Dinajpur",
    rating: 5,
    text: "My daughter had recurrent fever and tonsil infections every month. We tried many allopathic medicines but the problem kept returning. After Dr. Mashiruddin's treatment for 6 months, she has not had a single episode. Truly grateful.",
    condition: "Pediatric Infections",
    initials: "RK",
  },
  {
    id: "t3",
    name: "Anita Biswas",
    location: "Islampur, West Bengal",
    rating: 5,
    text: "Severe asthma had been controlling my life for years. The inhalers provided only temporary relief. Dr. Mashiruddin's constitutional treatment has dramatically reduced my attacks. My breathing is so much better now.",
    condition: "Bronchial Asthma",
    initials: "AB",
  },
  {
    id: "t4",
    name: "Mohammed Akhtar Hussain",
    location: "Raiganj, West Bengal",
    rating: 5,
    text: "After trying multiple dermatologists for my psoriasis, a friend suggested Dr. Mashiruddin. His deep understanding of homeopathy and his patience in understanding my case made all the difference. Significant improvement in just 4 months.",
    condition: "Psoriasis",
    initials: "MA",
  },
  {
    id: "t5",
    name: "Sunita Devi Agarwal",
    location: "Malda Town",
    rating: 5,
    text: "I have been Dr. Mashiruddin's patient for digestive disorders for over 2 years. The consistency and effectiveness of his treatment is remarkable. He listens carefully and explains everything clearly. A truly compassionate doctor.",
    condition: "Digestive Disorders",
    initials: "SD",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <section id="testimonials" ref={ref} className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-4 tracking-wide uppercase">
            Patient Stories
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-4">
            What Our Patients Say
          </h2>
          <p className="text-foreground/60 max-w-lg mx-auto text-base">
            Real stories from patients who have experienced the power of
            classical homeopathy.
          </p>
        </motion.div>

        {/* Testimonial carousel */}
        <div className="relative max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonials[current].id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="glass-card rounded-4xl p-8 lg:p-10 shadow-card border border-border"
            >
              <Quote className="w-8 h-8 text-primary/30 mb-4" />
              <p className="text-foreground/80 text-base lg:text-lg leading-relaxed mb-6 italic">
                &ldquo;{testimonials[current].text}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm flex-shrink-0">
                  {testimonials[current].initials}
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    {testimonials[current].name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonials[current].location}
                  </p>
                </div>
                <div className="ml-auto text-right">
                  <div className="flex gap-0.5 justify-end mb-1">
                    {Array.from({ length: testimonials[current].rating }).map(
                      (_, i) => (
                        <Star
                          key={`star-${testimonials[current].id}-${i}`}
                          className="w-4 h-4 text-amber-400 fill-amber-400"
                        />
                      ),
                    )}
                  </div>
                  <span className="text-xs text-primary font-medium px-2 py-0.5 bg-primary/10 rounded-full">
                    {testimonials[current].condition}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              type="button"
              onClick={prev}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-med-50 hover:border-primary/30 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setCurrent(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-6 h-2.5 bg-primary"
                      : "w-2.5 h-2.5 bg-border"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-med-50 hover:border-primary/30 transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
