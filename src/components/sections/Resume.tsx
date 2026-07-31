"use client";

export default function Resume() {
  return (
    <section id="resume" className="py-20">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <a
          href="/Rohit_B_Tech_2027.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300 hover:scale-105"
          style={{
            background:
              "linear-gradient(135deg, #10b981 0%, #10b981 100%)",
          }}
        >
          📄 View Resume
        </a>
      </div>
    </section>
  );
}
