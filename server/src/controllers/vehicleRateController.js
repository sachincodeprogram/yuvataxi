import VehicleRate from '../models/VehicleRate.js';

export async function getVehicleRates(req, res, next) {
  try {
    const rates = await VehicleRate.find().sort({ ratePerKm: 1 });
    res.json(rates);
  } catch (err) {
    next(err);
  }
}

export async function updateVehicleRate(req, res, next) {
  try {
    const { name, category, seats, ratePerKm, image, active } = req.body;

    if (ratePerKm !== undefined && Number(ratePerKm) <= 0) {
      return res.status(400).json({ message: 'Rate per km must be greater than 0.' });
    }

    const update = {};
    if (name !== undefined) update.name = name;
    if (category !== undefined) update.category = category;
    if (seats !== undefined) update.seats = seats;
    if (ratePerKm !== undefined) update.ratePerKm = ratePerKm;
    if (image !== undefined) update.image = image;
    if (active !== undefined) update.active = active;

    const rate = await VehicleRate.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });

    if (!rate) {
      return res.status(404).json({ message: 'Vehicle rate not found.' });
    }

    res.json(rate);
  } catch (err) {
    next(err);
  }
}
