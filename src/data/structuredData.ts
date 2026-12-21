import { HOTEL_INFO } from './hotelData';

/**
 * Schema.org Hotel markup, derived from the same facts the page displays so the
 * two can never drift apart. Google requires image/logo URLs to be absolute.
 */
export function buildHotelStructuredData(siteUrl: string) {
  const absolute = (path: string) => new URL(path, siteUrl).href;

  return {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    name: HOTEL_INFO.displayName,
    logo: absolute('/images/irman-logo.png'),
    description: HOTEL_INFO.descriptionParagraphs.join(' '),
    telephone: '+91-194-3518887',
    numberOfRooms: HOTEL_INFO.totalRooms,
    image: [
      '/images/hotel-exterior.jpg',
      '/images/hotel-reception.jpg',
      '/images/hotel-restaurant.jpg',
      '/images/room-snow-vista.jpg',
      '/images/room-contemporary.jpg',
      '/images/room-timber-console.jpg',
    ].map(absolute),
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Humhama Heights, Airport Avenue',
      addressLocality: 'Budgam, Srinagar',
      addressRegion: 'Jammu & Kashmir',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: HOTEL_INFO.coordinates.latitude,
      longitude: HOTEL_INFO.coordinates.longitude,
    },
    hasMap: HOTEL_INFO.googleMapsDirectionsUrl,
    amenityFeature: [
      '24 Premium Guest Rooms',
      'Central Heating System',
      'Complimentary Wi-Fi',
      'In-house Restaurant',
      'Modern Lift Facility',
      'Dedicated Parking Facility',
      "Approximately 5 minutes' walking distance from Srinagar International Airport",
    ].map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
  };
}
