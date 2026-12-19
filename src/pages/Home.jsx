import Hero from '../components/home/Hero';
import PopularDestinations from '../components/home/PopularDestinations';
import FeaturedHotels from '../components/home/FeaturedHotels';
import SpecialOffers from '../components/home/SpecialOffers';
import WhyLuxora from '../components/home/WhyLuxora';
import Testimonials from '../components/home/Testimonials';
import Newsletter from '../components/home/Newsletter';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function Home() {
  useDocumentTitle('');
  return (
    <>
      <Hero />
      <PopularDestinations />
      <FeaturedHotels />
      <WhyLuxora />
      <SpecialOffers />
      <Testimonials />
      <Newsletter />
    </>
  );
}
