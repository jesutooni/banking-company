import Image from "next/image";
import Button from "../global/button";
import Icon from "../global/Icon";
import TransactionFeed from "./TransactionFeed";

const currencies = [
  { code: "INR", name: "Indian Rupees", flag: "inr", amount: "5,000.00" },
  { code: "USD", name: "United States Dollar", flag: "usd", amount: "60.00" },
];

const HomeHero = () => {
  return (
    <section className="max-w-screen-xl mx-auto px-6 pt-12 md:pt-20 pb-20 md:pb-28 relative overflow-x-clip">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-12 items-center">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-grey-15 rounded-full px-3 py-2">
            <Icon name="check" alt="" size={2} />
            <span className="text-white text-xs md:text-sm">
              No LLC Required, No Credit Check.
            </span>
          </div>
          <h1 className="text-white font-medium text-[28px] md:text-[38px] lg:text-5xl leading-snug lg:leading-[1.4] mt-5 md:mt-6">
            Welcome to YourBank
            <br />
            Empowering Your{" "}
            <span className="text-green">Financial Journey</span>
          </h1>
          <p className="text-grey-70 font-light text-sm md:text-base mt-4 max-w-xl mx-auto lg:mx-0">
            At YourBank, our mission is to provide comprehensive banking
            solutions that empower individuals and businesses to achieve their
            financial goals. We are committed to delivering personalized and
            innovative services that prioritize our customers&apos; needs.
          </p>
          <div className="mt-8 md:mt-12">
            <Button href="/auth/register">Open Account</Button>
          </div>
        </div>

        <div className="relative w-full max-w-[410px] mx-auto lg:mr-10">
          <div className="absolute -top-16 -right-16 md:-right-24 w-48 md:w-64 pointer-events-none">
            <Image
              src="/assets/icons/abstract-design.svg"
              alt=""
              width={300}
              height={275}
            />
          </div>

          <div className="absolute -top-10 -left-2 md:-left-10 z-50 bg-grey-11 rounded-lg shadow-lg motion-safe:animate-float">
            <div className="flex items-center gap-2.5 bg-green/5 rounded-lg px-3 py-2.5">
              <span className="flex items-center justify-center size-[30px] rounded-full bg-green text-grey-11 text-lg leading-none">
                +
              </span>
              <div>
                <p className="text-white text-sm">+ $5,000.00</p>
                <p className="text-grey-70 text-[10px] font-light">
                  Monthly Income
                </p>
              </div>
            </div>
          </div>

          <div className="relative bg-grey-11 border border-grey-15 rounded-lg p-5 md:p-6 pt-8 md:pt-10">
            <h2 className="text-white text-sm font-medium mb-3">
              Your Transactions
            </h2>
            <TransactionFeed />

            <h2 className="text-white text-sm font-medium mt-6 mb-3">
              Money Exchange
            </h2>
            <div className="grid grid-cols-2 border border-grey-15 rounded-lg overflow-hidden">
              {currencies.map((currency, index) => (
                <div
                  key={currency.code}
                  className={index === 0 ? "border-r border-grey-15" : ""}
                >
                  <div className="p-3 border-b border-grey-15">
                    <div className="flex items-center gap-2">
                      <Image
                        src={`/assets/flags/${currency.flag}.png`}
                        alt={`${currency.code} flag`}
                        width={22}
                        height={22}
                        className="size-[22px] rounded-full object-cover"
                      />
                      <span className="text-white text-sm">
                        {currency.code}
                      </span>
                    </div>
                    <p className="text-grey-70 text-[10px] font-light mt-2">
                      {currency.name}
                    </p>
                  </div>
                  <p className="text-white text-sm p-3 py-5">
                    {currency.amount}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="w-full mt-5 py-3 rounded-full bg-green/5 text-green text-sm hover:bg-green/10 transition-colors"
            >
              Exchange
            </button>
          </div>

          <div className="absolute -bottom-10 -right-2 md:-right-8 z-50 bg-grey-11 rounded-full motion-safe:animate-float motion-safe:[animation-delay:1.5s]">
            <div className="flex items-center gap-3 bg-green/5 border border-grey-15 rounded-full pl-4 pr-1.5 py-1.5">
              <span className="text-white text-xs whitespace-nowrap">
                Supported Currency
              </span>
              <Image
                src="/assets/icons/supported-currencies.svg"
                alt="Dollar, Euro, Bitcoin and Ethereum"
                width={113}
                height={34}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
