"use client";

import { useState } from "react";
import products from "@/data/products";
import Icon from "../global/Icon";

type Audience = keyof typeof products;

const tabs: { label: string; value: Audience }[] = [
  { label: "For Individuals", value: "individuals" },
  { label: "For Businesses", value: "businesses" },
];

const Products = () => {
  const [audience, setAudience] = useState<Audience>("individuals");

  return (
    <section className="max-w-screen-xl mx-auto px-6 py-24">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <div className="max-w-3xl">
          <h2 className="font-medium text-[28px] md:text-[38px] text-white text-center md:text-left">
            Our <span className="text-green">Products</span>
          </h2>
          <p className="text-grey-70 font-light text-sm md:text-base text-center md:text-left mt-2.5">
            Discover a range of comprehensive and customizable banking products
            at YourBank, designed to suit your unique financial needs and
            aspirations
          </p>
        </div>

        <div className="flex self-center md:self-auto shrink-0 bg-grey-10 border border-grey-15 rounded-full p-2.5">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setAudience(tab.value)}
              className={`px-4 md:px-5 py-3 rounded-full text-sm transition-colors ${
                audience === tab.value
                  ? "bg-green text-grey-15"
                  : "text-white hover:text-green"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 mt-16 md:mt-20">
        {products[audience].map((product) => (
          <div
            key={product.title}
            className="flex flex-col items-center text-center px-4 lg:px-8 py-8 md:py-0 border-b md:border-b-0 md:border-r last:border-0 border-grey-15"
          >
            <Icon name={product.icon} alt={product.title} size={7.2} />
            <h3 className="text-white text-xl md:text-2xl mt-10 md:mt-14">
              {product.title}
            </h3>
            <p className="text-grey-70 font-light text-sm md:text-base mt-4">
              {product.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
