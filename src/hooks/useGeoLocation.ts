import { useEffect, useState } from "react";

import { EXTERNAL_ROUTES } from "../config/ExternalRoutes";

interface GeoLocation {
  city: string;
  country: string;
}

export function useGeoLocation() {
  const [location, setLocation] = useState<GeoLocation | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetch(EXTERNAL_ROUTES.IP_API_URL)
      .then((res) =>
        res.ok
          ? res.json()
          : Promise.reject(new Error("Failed to fetch IP address")),
      )
      .then((data) => {
        if (!cancelled && data.city && data.country_name) {
          setLocation({ city: data.city, country: data.country_name });
        }
      })
      .catch(() => {
        return null;
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return location;
}
