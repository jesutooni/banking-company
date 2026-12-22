"use client";

import { useState } from "react";
import features from "@/data/features";
import Icon from "../global/Icon";

const Features = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="max-w-screen-xl mx-auto px-6 py-24">
      <div>
        <h2 className="font-medium text-[28px] md:text-[38px] text-white text-center md:text-left">
          Our <span className="text-green">Features</span>
        </h2>
        <p className="text-grey-70 font-light text-sm md:text-base text-center md:text-left mt-2.5 max-w-5xl">
          Experience a host of powerful features at YourBank, including seamless
          online banking, secure transactions, and personalized financial
          insights, all designed to enhance your banking experience
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-5 lg:gap-6 mt-12 md:mt-16">
        <div className="lg:self-start shrink-0 bg-grey-11 rounded-xl p-4 lg:p-12 flex lg:flex-col gap-3 lg:gap-5 overflow-x-auto">
          {features.map((category, index) => (
            <button
              key={category.label}
              type="button"
              onClick={() => setActive(index)}
              className={`whitespace-nowrap text-left border border-grey-15 rounded-full px-5 lg:px-6 py-3 lg:py-4 text-sm lg:text-base transition-colors ${
                active === index
                  ? "text-green"
                  : "text-white hover:text-green"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 flex-1">
          {features[active].features.map((feature) => (
            <div
              key={feature.title}
              className="border border-grey-15 rounded-xl p-6 lg:p-12"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-white font-medium text-lg lg:text-xl">
                  {feature.title}
                </h3>
                <Icon name="arrow" alt="" size={2.4} />
              </div>
              <p className="text-grey-70 font-light text-sm lg:text-base mt-6 lg:mt-8">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
