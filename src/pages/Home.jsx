import { Hero } from '../components/Hero';
import { FraudBanner } from '../components/FraudBanner';
import { PriceStatement } from '../components/PriceStatement';
import { ClearanceCallout } from '../components/ClearanceCallout';
import { FortyYearsSection } from '../components/FortyYearsSection';
import { CategoryNav } from '../components/CategoryNav';

export const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Hero />
      <FraudBanner />
      <PriceStatement />
      <ClearanceCallout />
      <FortyYearsSection />
      <CategoryNav />
    </div>
  );
};
