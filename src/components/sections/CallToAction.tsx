import Image from "next/image";
import Button from "../global/button";

interface CallToActionInfo {
  heading: string;
  description: string;
  buttonText: string;
  href?: string;
}

const CallToAction = ({
  heading,
  description,
  buttonText,
  href,
}: CallToActionInfo) => {
  // Same convention as Hero: text before "&" renders white, text after renders green.
  const headings = heading.split("&");
  return (
    <section className="max-w-screen-xl mx-auto px-6 py-14">
      <div className="relative overflow-hidden border border-grey-15 rounded-[20px] px-6 py-10 md:px-10 lg:px-16 lg:py-16 protection">
        <Image
          className="absolute left-0 top-0 opacity-50 mix-blend-screen h-full w-1/3 md:w-1/4"
          src="/assets/protection-background.png"
          width={100}
          height={100}
          alt="background"
        />
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-8 text-center md:text-left">
          <div className="max-w-3xl">
            <h2 className="font-medium text-[28px] md:text-[38px] text-white">
              {headings[0]}
              <span className="text-green">{headings[1]}</span>
            </h2>
            <p className="text-grey-70 font-light text-sm md:text-base mt-2.5">
              {description}
            </p>
          </div>
          <div className="shrink-0">
            <Button href={href}>{buttonText}</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
