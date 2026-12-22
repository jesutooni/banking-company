import HomeHero from "@/components/sections/HomeHero";
import Products from "@/components/sections/Products";
import UseCases from "@/components/sections/UseCases";
import Features from "@/components/sections/Features";
import Faqs from "@/components/sections/Faqs";
import Testimonials from "@/components/sections/Testimonials";
import CallToAction from "@/components/sections/CallToAction";

const Home = () => {
  return (
    <main>
      <HomeHero />
      <Products />
      <UseCases />
      <Features />
      <Faqs />
      <Testimonials />
      <CallToAction
        heading="Start your financial journey with & YourBank today!"
        description="Open an account in minutes and enjoy secure, convenient banking tailored to your needs. Join thousands of customers who trust YourBank to help them reach their financial goals."
        buttonText="Open Account"
        href="/auth/register"
      />
    </main>
  );
};

export default Home;
