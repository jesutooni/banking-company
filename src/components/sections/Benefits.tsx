import benefits from "@/data/benefits";
import Icon from "../global/Icon";
import Image from "next/image";

const Benefits = () => {
  return (
    <section className="max-w-screen-xl mx-auto px-6 py-24">
      <div>
        <h2 className="font-medium text-[28px] md:text-[38px] text-white text-center md:text-left">
          Our <span className="text-green">Benefits</span>
        </h2>
        <p className="text-grey-70 font-light text-sm md:text-base text-center md:text-left mt-2.5 max-w-4xl">
          At YourBank, we value our employees and are dedicated to their
          well-being and success. We offer a comprehensive range of benefits
          designed to support their personal and professional growth.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-10 md:gap-y-16 mt-12 md:mt-16">
        {benefits.map((benefit) => (
          <BenefitCard key={benefit.title} benefit={benefit} />
        ))}
      </div>
    </section>
  );
};

export default Benefits;

interface BenefitType {
  title: string;
  description: string;
  icon: string;
}

const BenefitCard = ({ benefit }: { benefit: BenefitType }) => {
  return (
    <div className="border border-grey-15 rounded-[20px] p-6 lg:p-9 relative overflow-hidden protection">
      <div className="flex items-center gap-3.5">
        <Icon name={benefit.icon} size={7} />
        <h3 className="text-white text-base md:text-xl">{benefit.title}</h3>
      </div>
      <p className="text-grey-70 font-light text-xs md:text-base mt-5 md:mt-8">
        {benefit.description}
      </p>
      <Image
        className="absolute left-0 top-0 opacity-50 mix-blend-screen h-full w-1/4"
        src="/assets/protection-background.png"
        width={100}
        height={100}
        alt="background"
      />
    </div>
  );
};
