export interface Testimonial {
  name: string;
  testimony: string;
}

const testimonials: { individuals: Testimonial[]; businesses: Testimonial[] } =
  {
    individuals: [
      {
        name: "Sara T",
        testimony:
          "YourBank has been my trusted financial partner for years. Their personalized service and innovative digital banking solutions have made managing my finances a breeze.",
      },
      {
        name: "John D",
        testimony:
          "I recently started my own business, and YourBank has been instrumental in helping me set up my business accounts and secure the financing I needed. Their expert guidance and tailored solutions have been invaluable.",
      },
      {
        name: "Emily G",
        testimony:
          "I love the convenience of YourBank's mobile banking app. It allows me to stay on top of my finances and make transactions on the go. The app is user-friendly and secure, giving me peace of mind.",
      },
      {
        name: "Daniel O",
        testimony:
          "Buying our first home felt overwhelming until we spoke with YourBank's mortgage team. They explained every option clearly and found us a rate that fit our budget perfectly.",
      },
      {
        name: "Priya S",
        testimony:
          "The savings goals feature changed how I think about money. I set aside a little automatically each month, and I finally reached my travel fund target ahead of schedule.",
      },
      {
        name: "Marcus W",
        testimony:
          "I had an issue with a card payment late on a Sunday, and the live chat team sorted it out in minutes. That kind of support is exactly why I bank with YourBank.",
      },
    ],
    businesses: [
      {
        name: "Michael R",
        testimony:
          "Switching our company accounts to YourBank was the best decision we made this year. Multi-user access and accounting integrations have saved our finance team hours every week.",
      },
      {
        name: "Aisha K",
        testimony:
          "When we needed working capital to open our second location, YourBank's relationship manager walked us through every step. The financing was fast, fair, and tailored to our cash flow.",
      },
      {
        name: "David L",
        testimony:
          "Payroll used to be a monthly headache. With YourBank's payment solutions, we pay our team on time with a few clicks, and the reporting makes tax season far less stressful.",
      },
      {
        name: "Grace N",
        testimony:
          "As a startup founder, I needed a bank that could move as fast as we do. YourBank set up our accounts in a day and has supported us through every stage of growth.",
      },
      {
        name: "Tom B",
        testimony:
          "The cash flow dashboard gives me a clear view of what's coming in and going out across all our accounts. It has made planning for slow months so much easier.",
      },
      {
        name: "Linda M",
        testimony:
          "We financed new equipment for our workshop through YourBank. The terms were transparent, the process was quick, and the team genuinely cared about our success.",
      },
    ],
  };

export default testimonials;
