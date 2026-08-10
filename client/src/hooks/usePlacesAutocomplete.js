import { useEffect, useRef } from 'react';
import { loadGoogleMaps } from '../lib/loadGoogleMaps';

export function usePlacesAutocomplete(inputRef, onPlaceSelected) {
  const autocompleteRef = useRef(null);

  useEffect(() => {
    let listener;
    let cancelled = false;

    loadGoogleMaps()
      .then((google) => {
        if (cancelled || !inputRef.current) return;

        autocompleteRef.current = new google.maps.places.Autocomplete(inputRef.current, {
          types: ['(cities)'],
          componentRestrictions: { country: 'in' },
          fields: ['formatted_address', 'name'],
        });

        listener = autocompleteRef.current.addListener('place_changed', () => {
          const place = autocompleteRef.current.getPlace();
          const value = place?.formatted_address || place?.name;
          if (value) onPlaceSelected(value);
        });
      })
      .catch(() => {
        // Autocomplete unavailable (missing/invalid API key) - inputs stay plain text fields.
      });

    return () => {
      cancelled = true;
      if (listener) listener.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputRef]);
}
