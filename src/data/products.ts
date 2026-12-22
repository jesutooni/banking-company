export interface Product {
  title: string;
  description: string;
  icon: string;
}

const products: { individuals: Product[]; businesses: Product[] } = {
  individuals: [
    {
      title: "Checking Accounts",
      description:
        "Enjoy easy and convenient access to your funds with our range of checking account options. Benefit from features such as online and mobile banking, debit cards, and free ATM access.",
      icon: "suitcase",
    },
    {
      title: "Savings Accounts",
      description:
        "Build your savings with our competitive interest rates and flexible savings account options. Whether you're saving for a specific goal or want to grow your wealth over time, we have the right account for you.",
      icon: "savings",
    },
    {
      title: "Loans and Mortgages",
      description:
        "Realize your dreams with our flexible loan and mortgage options. From personal loans to home mortgages, our experienced loan officers are here to guide you through the application process and help you secure the funds you need.",
      icon: "money",
    },
  ],
  businesses: [
    {
      title: "Business Accounts",
      description:
        "Manage your company's finances with ease. Our business checking accounts offer high transaction limits, multi-user access, and integrations with popular accounting tools.",
      icon: "suitcase",
    },
    {
      title: "Business Savings",
      description:
        "Put your idle cash to work with competitive rates on business savings and money market accounts, with the flexibility to access funds whenever your business needs them.",
      icon: "savings",
    },
    {
      title: "Business Loans",
      description:
        "Fuel your growth with tailored financing, from working capital lines of credit to equipment and commercial real estate loans, backed by dedicated relationship managers.",
      icon: "money",
    },
  ],
};

export default products;
