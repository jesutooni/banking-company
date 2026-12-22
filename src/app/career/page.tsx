import Hero from "@/components/sections/Hero";
import Values from "@/components/sections/Values";
import Benefits from "@/components/sections/Benefits";
import JobOpenings from "@/components/sections/JobOpenings";
import Faqs from "@/components/sections/Faqs";
import CallToAction from "@/components/sections/CallToAction";

const CareerPage = () => {
  return (
    <main>
      <Hero
        heading="Welcome to & YourBank & Careers!"
        description="Join our team and embark on a rewarding journey in the banking industry. At YourBank, we are committed to fostering a culture of excellence and providing opportunities for professional growth. With a focus on innovation, customer service, and integrity, we strive to make a positive impact in the lives of our customers and communities. Join us today and be a part of our mission to shape the future of banking."
        image="careers-hero-bg"
      />
      <Values />
      <Benefits />
      <JobOpenings />
      <Faqs />
      <CallToAction
        heading="Start your Career with & YourBank today!"
        description="Lorem ipsum dolor sit amet consectetur. Blandit odio semper risus pellentesque elit. Pellentesque eget ut imperdiet nulla penatibus. Nascetur viverra arcu sed amet cursus purus."
        buttonText="Open Account"
        href="/auth/register"
      />
    </main>
  );
};

export default CareerPage;
