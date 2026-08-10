import Route, { slugify } from '../models/Route.js';
import VehicleRate from '../models/VehicleRate.js';

function validateRouteInput(body, { partial = false } = {}) {
  const errors = [];

  if (!partial || body.from !== undefined) {
    if (!body.from?.trim()) errors.push('"From" location is required.');
  }
  if (!partial || body.to !== undefined) {
    if (!body.to?.trim()) errors.push('"To" location is required.');
  }
  if (!partial || body.distanceKm !== undefined) {
    if (body.distanceKm === undefined || body.distanceKm === null || body.distanceKm === '' || Number(body.distanceKm) < 0) {
      errors.push('Distance (km) must be a non-negative number.');
    }
  }
  if (!partial || body.startingFare !== undefined) {
    if (body.startingFare === undefined || body.startingFare === null || body.startingFare === '' || Number(body.startingFare) < 0) {
      errors.push('Starting fare must be a non-negative number.');
    }
  }

  return errors;
}

export async function getRoutes(req, res, next) {
  try {
    const routes = await Route.find().sort({ createdAt: -1 });
    res.json(routes);
  } catch (err) {
    next(err);
  }
}

export async function createRoute(req, res, next) {
  try {
    const errors = validateRouteInput(req.body);
    if (errors.length) {
      return res.status(400).json({ message: errors[0], errors });
    }

    const { from, to, distanceKm, startingFare, description } = req.body;
    const route = await Route.create({
      from,
      to,
      slug: slugify(from, to),
      distanceKm,
      startingFare,
      description,
    });
    res.status(201).json(route);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: 'A route between these locations already exists.' });
    }
    next(err);
  }
}

export async function updateRoute(req, res, next) {
  try {
    const errors = validateRouteInput(req.body, { partial: true });
    if (errors.length) {
      return res.status(400).json({ message: errors[0], errors });
    }

    const existing = await Route.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: 'Route not found.' });
    }

    const { from, to, distanceKm, startingFare, description } = req.body;
    const update = {};
    if (from !== undefined) update.from = from;
    if (to !== undefined) update.to = to;
    if (distanceKm !== undefined) update.distanceKm = distanceKm;
    if (startingFare !== undefined) update.startingFare = startingFare;
    if (description !== undefined) update.description = description;

    if (from !== undefined || to !== undefined) {
      update.slug = slugify(from ?? existing.from, to ?? existing.to);
    }

    const route = await Route.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });

    res.json(route);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: 'A route between these locations already exists.' });
    }
    next(err);
  }
}

export async function deleteRoute(req, res, next) {
  try {
    const route = await Route.findByIdAndDelete(req.params.id);
    if (!route) {
      return res.status(404).json({ message: 'Route not found.' });
    }
    res.json({ message: 'Route deleted.' });
  } catch (err) {
    next(err);
  }
}

export async function getPublicRoutes(req, res, next) {
  try {
    const routes = await Route.find().select('from to slug').sort({ from: 1, to: 1 });
    res.json(routes);
  } catch (err) {
    next(err);
  }
}

export async function getPublicRouteBySlug(req, res, next) {
  try {
    const route = await Route.findOne({ slug: req.params.slug });
    if (!route) {
      return res.status(404).json({ message: 'Route not found.' });
    }

    const rates = await VehicleRate.find({ active: true }).sort({ ratePerKm: 1 });
    const vehicles = rates.map((v) => ({
      id: v._id,
      name: v.name,
      category: v.category,
      seats: v.seats,
      ratePerKm: v.ratePerKm,
      price: Math.round(v.ratePerKm * route.distanceKm),
    }));

    res.json({ ...route.toObject(), vehicles });
  } catch (err) {
    next(err);
  }
}
