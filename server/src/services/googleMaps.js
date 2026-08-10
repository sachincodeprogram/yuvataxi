const DISTANCE_MATRIX_URL = 'https://maps.googleapis.com/maps/api/distancematrix/json';

class FareApiError extends Error {
  constructor(message, statusCode = 422) {
    super(message);
    this.statusCode = statusCode;
  }
}

export { FareApiError };

export async function getDistance(origin, destination) {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    throw new FareApiError('Google Maps API key is not configured on the server.', 500);
  }

  const url = new URL(DISTANCE_MATRIX_URL);
  url.searchParams.set('origins', origin);
  url.searchParams.set('destinations', destination);
  url.searchParams.set('units', 'metric');
  url.searchParams.set('key', apiKey);

  const response = await fetch(url);

  if (!response.ok) {
    throw new FareApiError('Failed to reach Google Maps Distance Matrix API.', 502);
  }

  const data = await response.json();

  if (data.status !== 'OK') {
    throw new FareApiError(`Google Maps error: ${data.status}${data.error_message ? ` - ${data.error_message}` : ''}`, 502);
  }

  const element = data.rows?.[0]?.elements?.[0];

  if (!element || element.status !== 'OK') {
    throw new FareApiError('Could not find a route between the given locations. Please check the addresses and try again.');
  }

  return {
    distanceKm: Math.round((element.distance.value / 1000) * 10) / 10,
    distanceText: element.distance.text,
    durationText: element.duration.text,
    durationSeconds: element.duration.value,
    originAddress: data.origin_addresses?.[0] || origin,
    destinationAddress: data.destination_addresses?.[0] || destination,
  };
}
