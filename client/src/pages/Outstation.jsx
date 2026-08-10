import PageHeader from '../components/common/PageHeader';
import Destinations from '../components/home/Destinations';
import OutstationPackages from '../components/home/OutstationPackages';
import AirportBanner from '../components/home/AirportBanner';

export default function Outstation() {
  return (
    <>
      <PageHeader
        eyebrow="Outstation Cabs"
        title="Outstation Trips, Sorted"
        subtitle="Fixed fares to 150+ cities across India - one-way or round trip, your choice."
        image="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80"
      />
      <Destinations />
      <OutstationPackages />
      <AirportBanner />
    </>
  );
}
