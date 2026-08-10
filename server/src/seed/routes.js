import Route, { slugify } from '../models/Route.js';

export const ROUTE_SEED = [
  {
    from: 'Delhi', to: 'Agra', distanceKm: 233, startingFare: 2550,
    description: 'Travel from Delhi to Agra to witness the timeless beauty of the Taj Mahal. Our comfortable, air-conditioned cabs make the journey smooth with experienced drivers who know the Yamuna Expressway well.',
  },
  {
    from: 'Delhi', to: 'Jaipur', distanceKm: 281, startingFare: 3100,
    description: 'Book a Delhi to Jaipur taxi and explore the Pink City in comfort. Ideal for a quick weekend getaway to forts, palaces and vibrant bazaars, with transparent pricing and no hidden charges.',
  },
  {
    from: 'Delhi', to: 'Haridwar', distanceKm: 220, startingFare: 2400,
    description: 'Head to the holy city of Haridwar from Delhi for the Ganga Aarti and a peaceful spiritual retreat. Our drivers are experienced on the NH334 route for a safe, comfortable ride.',
  },
  {
    from: 'Delhi', to: 'Manali', distanceKm: 540, startingFare: 5950,
    description: 'Escape to the mountains with a Delhi to Manali taxi service. Perfect for long outstation trips and hill-station holidays, with drivers trained for winding mountain roads.',
  },
  {
    from: 'Delhi', to: 'Dehradun', distanceKm: 248, startingFare: 2750,
    description: 'Book a reliable Delhi to Dehradun cab for business or leisure travel to the capital of Uttarakhand, gateway to Mussoorie and Rishikesh.',
  },
  {
    from: 'Delhi', to: 'Chandigarh', distanceKm: 245, startingFare: 2700,
    description: 'Comfortable Delhi to Chandigarh taxi service on the NH44, ideal for business trips or a quick visit to the well-planned City Beautiful.',
  },
  {
    from: 'Delhi', to: 'Lucknow', distanceKm: 555, startingFare: 6100,
    description: 'Travel in comfort from Delhi to Lucknow via the Yamuna & Agra-Lucknow Expressway, perfect for exploring the City of Nawabs and its rich Awadhi heritage.',
  },
  {
    from: 'Delhi', to: 'Shimla', distanceKm: 343, startingFare: 3750,
    description: 'Enjoy scenic mountain views on a Delhi to Shimla taxi ride to the former British summer capital, complete with experienced hill-route drivers.',
  },
  {
    from: 'Noida', to: 'Agra', distanceKm: 210, startingFare: 2300,
    description: 'Quick and comfortable Noida to Agra taxi service via the Yamuna Expressway to visit the iconic Taj Mahal and Agra Fort.',
  },
  {
    from: 'Noida', to: 'Jaipur', distanceKm: 260, startingFare: 2850,
    description: 'Book a Noida to Jaipur cab for a hassle-free trip to the Pink City, with pickup right from your doorstep and transparent, upfront pricing.',
  },
  {
    from: 'Noida', to: 'Haridwar', distanceKm: 230, startingFare: 2550,
    description: 'Convenient Noida to Haridwar taxi service for pilgrims and travellers heading to the banks of the Ganges, with clean, sanitized vehicles.',
  },
  {
    from: 'Noida', to: 'Dehradun', distanceKm: 255, startingFare: 2800,
    description: 'Comfortable Noida to Dehradun cab service for business travel or a relaxing getaway to the doon valley, with professional, verified drivers.',
  },
];

export async function seedRoutes() {
  const count = await Route.countDocuments();
  if (count > 0) return;

  await Route.insertMany(
    ROUTE_SEED.map((r) => ({ ...r, slug: slugify(r.from, r.to) }))
  );
  console.log(`Seeded ${ROUTE_SEED.length} routes`);
}
