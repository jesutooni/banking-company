import useCases, { UseCase } from "@/data/useCases";
import Icon from "../global/Icon";
import Button from "../global/button";

const UseCases = () => {
  return (
    <section className="max-w-screen-xl mx-auto px-6 py-24">
      <div>
        <h2 className="font-medium text-[28px] md:text-[38px] text-green text-center md:text-left">
          Use Cases
        </h2>
        <p className="text-grey-70 font-light text-sm md:text-base text-center md:text-left mt-2.5">
          At YourBank, we cater to the diverse needs of individuals and
          businesses alike, offering a wide range of financial solutions
        </p>
      </div>

      <div className="flex flex-col gap-20 md:gap-12 mt-12 md:mt-16">
        {useCases.map((useCase, index) => (
          <UseCaseRow
            key={useCase.title}
            useCase={useCase}
            reverse={index % 2 === 1}
          />
        ))}
      </div>
    </section>
  );
};

export default UseCases;

const UseCaseRow = ({
  useCase,
  reverse,
}: {
  useCase: UseCase;
  reverse: boolean;
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
      <div
        className={`relative overflow-hidden bg-grey-11 rounded-[20px] p-5 md:p-10 order-2 ${
          reverse ? "lg:order-2" : "lg:order-1"
        }`}
      >
        <div
          className={`use-case-dots absolute top-0 h-40 w-40 ${
            reverse ? "right-0 -scale-x-100" : "left-0"
          }`}
        />
        <div className="relative grid grid-cols-2 gap-2.5 md:gap-3">
          {useCase.cases.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center justify-center gap-5 text-center bg-grey-11 border border-grey-15 rounded-xl px-3 py-6 md:py-8"
            >
              <Icon name={item.icon} alt={item.label} size={6.4} />
              <p className="text-white text-sm md:text-base max-w-[180px]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div
        className={`order-1 text-center lg:text-left ${
          reverse ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <h3 className="text-white font-medium text-2xl md:text-[28px]">
          {useCase.title}
        </h3>
        <p className="text-grey-70 font-light text-sm md:text-base mt-4">
          {useCase.description}
        </p>

        <div className="grid grid-cols-3 my-10 md:my-12">
          {useCase.stats.map((stat) => (
            <div
              key={stat.label}
              className="px-3 first:pl-0 border-r last:border-0 border-grey-15"
            >
              <p className="text-green font-medium text-[28px] md:text-4xl">
                {stat.value}
              </p>
              <p className="text-grey-70 font-light text-xs md:text-sm mt-2 max-w-[140px] mx-auto lg:mx-0">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <Button theme="secondary">Learn More</Button>
      </div>
    </div>
  );
};
