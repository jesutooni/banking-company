import values from "@/data/values";

const Values = () => {
  return (
    <section className="max-w-screen-xl mx-auto px-6 py-24 mt-14">
      <div>
        <h2 className="font-medium text-[28px] md:text-[38px] text-white text-center md:text-left">
          Our <span className="text-green">Values</span>
        </h2>
        <p className="text-grey-70 font-light text-sm md:text-base text-center md:text-left mt-2.5 max-w-4xl">
          At YourBank, our values form the foundation of our organization and
          guide our actions. We believe in upholding the highest standards of
          integrity, delivering exceptional service, and embracing innovation.
          These values define our culture and shape the way we work together to
          achieve our goals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-10 md:gap-y-16 mt-12 md:mt-16">
        {values.map((value) => (
          <div key={value.title} className="border-l border-green pl-5 md:pl-6">
            <h3 className="text-grey-30 font-medium text-[28px] md:text-4xl lg:text-5xl">
              {value.title}
            </h3>
            <p className="text-grey-70 font-light text-sm md:text-base mt-6 md:mt-10">
              {value.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Values;
