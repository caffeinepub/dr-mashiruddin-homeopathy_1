import { SiWhatsapp } from "react-icons/si";

export default function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 right-6 z-50" data-ocid="floating.button">
      {/* Pulse ring */}
      <span
        className="absolute inset-0 rounded-full bg-[#25D366] opacity-40"
        style={{ animation: "pulse-ring 2s ease-out infinite" }}
      />
      <a
        href="https://wa.me/918145778292"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative flex w-14 h-14 items-center justify-center rounded-full bg-[#25D366] shadow-xl hover:scale-110 hover:shadow-2xl transition-all duration-300"
      >
        <SiWhatsapp className="w-7 h-7 text-white" />
      </a>
    </div>
  );
}
