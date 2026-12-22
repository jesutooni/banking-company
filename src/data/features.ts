export interface Feature {
  title: string;
  description: string;
}

export interface FeatureCategory {
  label: string;
  features: Feature[];
}

const features: FeatureCategory[] = [
  {
    label: "Online Banking",
    features: [
      {
        title: "24/7 Account Access",
        description:
          "Enjoy the convenience of accessing your accounts anytime, anywhere through our secure online banking platform. Check balances, transfer funds, and pay bills with ease.",
      },
      {
        title: "Mobile Banking App",
        description:
          "Stay connected to your finances on the go with our user-friendly mobile banking app. Easily manage your accounts, deposit checks, and make payments from your smartphone or tablet.",
      },
      {
        title: "Secure Transactions",
        description:
          "Rest assured knowing that your transactions are protected by industry-leading security measures. We employ encryption and multi-factor authentication to safeguard your financial information.",
      },
      {
        title: "Bill Pay and Transfers",
        description:
          "Save time and avoid late fees with our convenient bill pay service. Set up recurring payments or make one-time transfers between your accounts with just a few clicks.",
      },
    ],
  },
  {
    label: "Financial Tools",
    features: [
      {
        title: "Budget Planner",
        description:
          "Take control of your spending with our built-in budgeting tool. Set monthly limits by category and get alerts before you go over, so you always know where your money goes.",
      },
      {
        title: "Spending Insights",
        description:
          "Understand your habits with clear, automatic breakdowns of your transactions. Spot trends over time and discover opportunities to save more each month.",
      },
      {
        title: "Savings Goals",
        description:
          "Create goals for the things that matter, from a holiday to a new home. Track your progress and automate contributions so your savings grow without extra effort.",
      },
      {
        title: "Loan Calculators",
        description:
          "Plan your next big step with confidence. Estimate monthly repayments, compare loan terms, and see the total cost of borrowing before you apply.",
      },
    ],
  },
  {
    label: "Customer Support",
    features: [
      {
        title: "24/7 Live Chat",
        description:
          "Get answers when you need them. Our support team is available around the clock through in-app and online chat to help with any question, big or small.",
      },
      {
        title: "Phone Support",
        description:
          "Prefer to talk it through? Call our dedicated support line to speak with a knowledgeable banking specialist who can resolve your issue quickly.",
      },
      {
        title: "Help Center",
        description:
          "Browse our library of guides, FAQs, and step-by-step tutorials to find answers on your own, at any time, covering everything from account setup to security.",
      },
      {
        title: "Branch Appointments",
        description:
          "Book a time to meet one of our advisors in person. Discuss loans, investments, or account options face-to-face at a branch near you.",
      },
    ],
  },
];

export default features;
