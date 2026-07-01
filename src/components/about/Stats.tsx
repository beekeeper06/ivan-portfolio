"use client";

import CountUp from "react-countup";

const stats = [
  { value: 25, label: "Projects" },
  { value: 120, label: "CTFs Solved" },
  { value: 50, label: "Repositories" },
  { value: 100, label: "Learning %" },
];

export default function Stats() {
  return (
    <section className="py-24">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">

        {stats.map((item) => (

          <div
            key={item.label}
            className="glass rounded-3xl p-8 text-center"
          >

            <h2 className="text-5xl font-bold text-cyan-400">

              <CountUp
                end={item.value}
                duration={2}
              />

            </h2>

            <p className="mt-4 text-gray-400">

              {item.label}

            </p>

          </div>

        ))}

      </div>
    </section>
  );
}