"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "../global/Icon";
import testimonials, { Testimonial } from "@/data/testimonials";

type Category = keyof typeof testimonials;

const categories: Category[] = ["individuals", "businesses"];

const Testimonials = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>(
    categories[0]
  );
  const trackRef = useRef<HTMLDivElement>(null);

  // Start from the first testimonial whenever the category changes.
  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0 });
  }, [selectedCategory]);

  // Scroll by one card in the given direction.
  const scroll = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <section className="max-w-screen-xl mx-auto px-6 py-20 md:py-[120px]">
      <div className="flex flex-col md:flex-row md:justify-between items-center md:items-end gap-5">
        <div className="max-w-[831px] text-center md:text-left">
          <h2 className="font-medium text-[28px] md:text-[38px] text-white leading-[150%]">
            Our <span className="text-green">Testimonials</span>
          </h2>
          <p className="text-grey-70 font-light text-sm mt-2.5">
            Discover how YourBank has transformed lives with innovative digital
            solutions and personalized customer service. See why our clients
            trust us for a secure and prosperous financial journey
          </p>
        </div>
        <div className="p-3 rounded-full bg-grey-11 border border-grey-15 flex items-center shrink-0">
          {categories.map((category) => {
            return (
              <button
                key={category}
                type="button"
                className={`py-2.5 px-[18px] rounded-full capitalize text-sm transition-colors duration-100 ease-in-out ${
                  category === selectedCategory
                    ? "bg-green text-grey-11"
                    : "bg-transparent text-white"
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                For {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-4 md:gap-8 mt-20">
        <CarouselButton direction="left" onClick={() => scroll(-1)} />

        <div
          ref={trackRef}
          className="testimonial-track flex-1 flex gap-8 overflow-x-auto snap-x snap-mandatory"
        >
          {testimonials[selectedCategory].map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
        </div>

        <CarouselButton direction="right" onClick={() => scroll(1)} />
      </div>
    </section>
  );
};

export default Testimonials;

const CarouselButton = ({
  direction,
  onClick,
}: {
  direction: "left" | "right";
  onClick: () => void;
}) => (
  <button
    type="button"
    aria-label={direction === "left" ? "Previous testimonial" : "Next testimonial"}
    onClick={onClick}
    className="hidden md:flex shrink-0 items-center justify-center size-[60px] rounded-full bg-grey-10 border border-grey-15 hover:border-green transition-colors"
  >
    <Icon name={`arrow-${direction}`} size={2.4} />
  </button>
);

const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => {
  return (
    <div className="snap-start shrink-0 w-full md:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-4rem)/3)] md:min-h-72 flex flex-col">
      <div className="flex items-center gap-4">
        <span className="border-t border-grey-15 w-full"></span>
        <Icon name="testimonial" size={6} />
        <span className="border-t border-grey-15 w-full"></span>
      </div>

      <p className="text-white leading-6 text-center mt-4 md:mt-10">
        {testimonial.testimony}
      </p>

      <p className="font-medium text-green text-center mt-8 md:mt-auto">
        {testimonial.name}
      </p>
    </div>
  );
};
