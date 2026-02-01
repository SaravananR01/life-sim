import React, { useEffect, useRef, useState } from "react";

const steps = [
  {
    title: "Face Real Choices",
    text: "You’re placed in realistic life situations. No right answers — only tradeoffs.",
    image: "/images/choice.svg",
  },
  {
    title: "Every Choice Matters",
    text: "Your decisions affect money, mental health, relationships, and career.",
    image: "/images/stats.svg",
  },
  {
    title: "Discover Your Outcome",
    text: "After a few minutes, see the kind of person your choices shaped.",
    image: "/images/result.svg",
  },
];

function HowItWorks() {
  const itemRefs = useRef([]);
  const [visible, setVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = entry.target.dataset.index;

          setVisible((prev) => ({
            ...prev,
            [index]: entry.isIntersecting,
          }));
        });
      },
      {
        threshold: 0.4,
      }
    );

    itemRefs.current.forEach((el) => el && observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-[#FAB12F] py-24 px-6">
      <h2 className="happy-monkey-regular text-5xl text-center text-[#FEF3E2] mb-24">
        How LifeSim Works
      </h2>

      <div className="max-w-6xl mx-auto space-y-32">
        {steps.map((step, idx) => {
          const isEven = idx % 2 !== 0;
          const isVisible = visible[idx];

          return (
            <div
              key={idx}
              ref={(el) => (itemRefs.current[idx] = el)}
              data-index={idx}
              className={`
                flex flex-col md:flex-row
                ${isEven ? "md:flex-row-reverse" : ""}
                items-center gap-16
                transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
                ${isVisible
                  ? "opacity-100 translate-x-0 scale-100"
                  : isEven
                    ? "opacity-0 translate-x-24 scale-95"
                    : "opacity-0 -translate-x-24 scale-95"}
              `}
            >
              <img
                src={step.image}
                alt={step.title}
                className="w-72 h-72"
              />
              <div className="max-w-md text-center md:text-left">
                <h3 className="happy-monkey-regular text-3xl text-[#FEF3E2] mb-4">
                  {step.title}
                </h3>
                <p className="text-[#7a4a2e] text-lg leading-relaxed">
                  {step.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default HowItWorks;
