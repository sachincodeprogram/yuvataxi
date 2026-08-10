import PageHeader from '../components/common/PageHeader';
import Fleet from '../components/home/Fleet';

export default function FleetPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Fleet"
        title="A Vehicle for Every Journey"
        subtitle="Sedans, SUVs, MUVs and Tempo Travellers - sanitized, GPS-enabled and driven by verified chauffeurs."
        image="https://images.unsplash.com/photo-1533106418989-88406c7cc8ca?auto=format&fit=crop&w=1600&q=80"
      />
      <Fleet />
    </>
  );
}
