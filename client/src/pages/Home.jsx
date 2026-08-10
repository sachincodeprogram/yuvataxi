import Hero from '../components/home/Hero';
import Features from '../components/home/Features';
import Destinations from '../components/home/Destinations';
import Fleet from '../components/home/Fleet';
import AirportBanner from '../components/home/AirportBanner';
import WhyChooseUs from '../components/home/WhyChooseUs';
import OutstationPackages from '../components/home/OutstationPackages';
import CorporateTravel from '../components/home/CorporateTravel';
import StatsBar from '../components/home/StatsBar';
import Testimonials from '../components/home/Testimonials';
import Faq from '../components/home/Faq';

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Destinations />
      <Fleet />
      <AirportBanner />
      <WhyChooseUs />
      <OutstationPackages />
      <CorporateTravel />
      <StatsBar />
      <Testimonials />
      <Faq />
    </>
  );
}
