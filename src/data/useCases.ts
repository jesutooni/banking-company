export interface UseCase {
  title: string;
  description: string;
  cases: { label: string; icon: string }[];
  stats: { value: string; label: string }[];
}

const useCases: UseCase[] = [
  {
    title: "For Individuals",
    description:
      "For individuals, our mortgage services pave the way to homeownership, and our flexible personal loans provide vital support during various life milestones. We also prioritize retirement planning, ensuring a financially secure future for our customers",
    cases: [
      { label: "Managing Personal Finances", icon: "ManageFinance" },
      { label: "Saving for the Future", icon: "FutureSavings" },
      { label: "Homeownership", icon: "HomeOwnership" },
      { label: "Education Funding", icon: "education" },
    ],
    stats: [
      { value: "78%", label: "Secure Retirement Planning" },
      { value: "63%", label: "Manageable Debt Consolidation" },
      { value: "91%", label: "Reducing financial burdens" },
    ],
  },
  {
    title: "For Business",
    description:
      "For businesses, we empower growth with working capital solutions that optimize cash flow, and our tailored financing options fuel business expansion. Whatever your financial aspirations, YourBank is committed to providing the right tools and support to achieve them",
    cases: [
      { label: "Startups and Entrepreneurs", icon: "building" },
      { label: "Cash Flow Management", icon: "money" },
      { label: "Business Expansion", icon: "analytics" },
      { label: "Payment Solutions", icon: "dollar" },
    ],
    stats: [
      { value: "65%", label: "Cash Flow Management" },
      { value: "70%", label: "Drive Business Expansion" },
      { value: "45%", label: "Streamline payroll processing" },
    ],
  },
];

export default useCases;
