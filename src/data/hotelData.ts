export interface HotelImage {
  id: string;
  slug: string;
  title: string;
  caption: string;
  alt: string;
  category: 'Hotel Exterior' | 'Guest Rooms' | 'Restaurant' | 'Hotel Interiors';
  featured?: boolean;
}

export interface RoomShowcaseCard {
  id: string;
  title: string;
  perspectiveLabel: string;
  description: string;
  highlights: string[];
  imageSlug: string;
  alt: string;
}

export interface AmenityItem {
  id: number;
  title: string;
  description: string;
  iconName:
    | 'bedDouble'
    | 'thermometer'
    | 'wifi'
    | 'utensils'
    | 'arrowUpDown'
    | 'car'
    | 'armchair'
    | 'plane'
    | 'sparkles';
}

export const HOTEL_INFO = {
  name: 'IRMAN LUXURY HOTEL',
  displayName: 'Irman Luxury Hotel',
  tagline: 'A Refined Stay. Just Minutes from the Airport.',
  brandStatement: 'Your Comfort. Our Hospitality. Your Gateway to Kashmir.',
  address: 'Humhama Heights, Airport Avenue, Budgam, Jammu & Kashmir, India',
  shortAddress: 'Humhama Heights, Airport Avenue, Budgam, Jammu & Kashmir',
  airportProximity: "Approximately 5 minutes' walking distance from Srinagar International Airport.",
  airportHighlightShort: "Only 5 Minutes' Walk from Srinagar International Airport.",
  airportHighlightLocation: "Just 5 minutes' walking distance from Srinagar International Airport.",
  telephoneDisplay: '0194-3518887',
  telephoneHref: 'tel:+911943518887',
  totalRooms: 24,
  // Verified street address query; can be replaced with an exact Google Maps Place pin URL if provided.
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Humhama+Heights,+Airport+Avenue,+Budgam,+Jammu+%26+Kashmir,+India',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Humhama+Heights,+Airport+Avenue,+Budgam,+Jammu+%26+Kashmir,+India&t=&z=15&ie=UTF8&iwloc=&output=embed',
  descriptionParagraphs: [
    'Welcome to Irman Luxury Hotel, your comfortable and convenient destination in Srinagar, Jammu & Kashmir.',
    "Strategically located at Humhama Heights, Airport Avenue, just 5 minutes' walking distance from Srinagar International Airport, our hotel offers the perfect blend of comfort, convenience and hospitality.",
    'Whether you are visiting Kashmir for business, leisure or a short transit stay, Irman Luxury Hotel welcomes you with thoughtfully designed accommodation and essential modern amenities.',
  ],
  aboutHighlights: [
    'Prime airport location',
    '24 premium guest rooms',
    'Comfortable accommodation',
    'Warm hospitality',
    'Modern facilities',
  ],
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Rooms & Suites', href: '#rooms' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
] as const;

export const ROOM_SHOWCASE_CARDS: RoomShowcaseCard[] = [
  {
    id: 'room-view-pine',
    title: 'Premium Room',
    perspectiveLabel: 'Scenic Window & Seating View',
    description:
      'Thoughtfully designed guest accommodation featuring generous natural daylight, a quiet seating corner, work desk, and essential modern amenities for a restful Srinagar stay.',
    highlights: [
      'Comfortable accommodation',
      'Essential modern guest amenities',
      'Central heating & complimentary Wi-Fi',
    ],
    imageSlug: 'room-pine-view',
    alt: 'Premium guest room at Irman Luxury Hotel with tall upholstered headboard, writing desk, and window looking onto snow-dusted Srinagar pines',
  },
  {
    id: 'room-view-timber',
    title: 'Premium Room',
    perspectiveLabel: 'Architectural Timber Ceiling View',
    description:
      'Warm timber detailing paired with soft ambient bedside lighting, dedicated lounge seating, and refined finishes suited for leisure visitors and business travellers alike.',
    highlights: [
      'Comfortable accommodation',
      'Warm ambient lighting & lounge seating',
      'Central heating & complimentary Wi-Fi',
    ],
    imageSlug: 'room-timber-truss',
    alt: 'Premium guest room featuring geometric wooden ceiling beams, warm wood flooring, patterned runner, and upholstered lounge armchairs',
  },
  {
    id: 'room-view-contemporary',
    title: 'Premium Room',
    perspectiveLabel: 'Spacious Lounge & Desk View',
    description:
      'Calm contemporary interiors designed for effortless comfort whether arriving on an early flight, unwinding after exploring Kashmir, or staying on a brief airport transit.',
    highlights: [
      'Comfortable accommodation',
      'Dedicated seating & desk space',
      'Central heating & complimentary Wi-Fi',
    ],
    imageSlug: 'room-contemporary',
    alt: 'Spacious contemporary premium guest room with upholstered headboard, recessed lighting, twin armchairs, round coffee table, and desk',
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    id: 1,
    title: '24 Premium Guest Rooms',
    description:
      'Twenty-four thoughtfully appointed rooms offering quiet rest and refined interior comfort.',
    iconName: 'bedDouble',
  },
  {
    id: 2,
    title: 'Central Heating System',
    description:
      'Consistent whole-property warmth designed for comfortable stays across Kashmir’s cool seasons.',
    iconName: 'thermometer',
  },
  {
    id: 3,
    title: 'Complimentary Wi-Fi',
    description:
      'Reliable wireless connectivity throughout the property for work, communication, and travel planning.',
    iconName: 'wifi',
  },
  {
    id: 4,
    title: 'In-house Restaurant',
    description:
      'Spacious, welcoming dining room offering comforting hospitality and freshly prepared meals on-site.',
    iconName: 'utensils',
  },
  {
    id: 5,
    title: 'Modern Lift Facility',
    description:
      'Convenient elevator access across floors for effortless arrival with luggage and relaxed mobility.',
    iconName: 'arrowUpDown',
  },
  {
    id: 6,
    title: 'Dedicated Parking Facility',
    description:
      'Convenient on-site guest parking supporting smooth arrivals and departures by private vehicle or cab.',
    iconName: 'car',
  },
  {
    id: 7,
    title: 'Comfortable Guest Accommodation',
    description:
      'Calm, well-proportioned interiors created for restful sleep whether travelling solo, as a couple, or for business.',
    iconName: 'armchair',
  },
  {
    id: 8,
    title: 'Convenient Airport Accessibility',
    description:
      "Located at Humhama Heights, Airport Avenue — just 5 minutes' walking distance from Srinagar International Airport.",
    iconName: 'plane',
  },
  {
    id: 9,
    title: 'Essential Modern Guest Amenities',
    description:
      'Practical in-room and property conveniences thoughtfully curated for business, leisure, and transit guests.',
    iconName: 'sparkles',
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Hotel Exterior',
  'Guest Rooms',
  'Restaurant',
  'Hotel Interiors',
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export const HOTEL_GALLERY_IMAGES: HotelImage[] = [
  {
    id: 'img-exterior',
    slug: 'hotel-exterior',
    title: 'Illuminated Architectural Facade',
    caption: 'Evening exterior view of the welcoming portico, grand entrance steps, and upper balconies at Irman Luxury Hotel.',
    alt: 'Illuminated dusk exterior of Irman Luxury Hotel showing the timber-clad portico, entrance steps, ramp, and glowing upper windows',
    category: 'Hotel Exterior',
    featured: true,
  },
  {
    id: 'img-reception',
    slug: 'hotel-reception',
    title: 'Reception & Guest Lounge',
    caption: 'Warm marble and fluted timber reception counter paired with carved seating in the main arrival lounge.',
    alt: 'Hotel reception and arrival lounge featuring illuminated stone front desk, dark ceiling beams, and carved ivory seating',
    category: 'Hotel Interiors',
  },
  {
    id: 'img-room-pine',
    slug: 'room-pine-view',
    title: 'Premium Room — Scenic Window View',
    caption: 'Bright guest room opening onto tranquil views of evergreen pines outside the window.',
    alt: 'Premium guest room with full-height window overlooking snow-dusted evergreen trees in Srinagar',
    category: 'Guest Rooms',
  },
  {
    id: 'img-room-timber-truss',
    slug: 'room-timber-truss',
    title: 'Premium Room — Timber Ceiling Detail',
    caption: 'Architectural wood-beam ceiling paired with warm flooring, bedside lamps, and comfortable seating.',
    alt: 'Guest room featuring geometric wooden ceiling beams, warm wood floor, patterned bed runner, and twin armchairs',
    category: 'Guest Rooms',
  },
  {
    id: 'img-room-contemporary',
    slug: 'room-contemporary',
    title: 'Premium Room — Contemporary Layout',
    caption: 'Generously proportioned bedroom featuring a padded headboard, sitting nook, and dedicated console desk.',
    alt: 'Contemporary guest room with tall headboard, warm cove lighting, lounge chairs, and work desk',
    category: 'Guest Rooms',
  },
  {
    id: 'img-restaurant',
    slug: 'hotel-restaurant',
    title: 'In-House Restaurant & Dining Room',
    caption: 'Warm, spacious dining area with upholstered high-back seating, coffered ceiling beams, and inviting ambient lighting.',
    alt: 'In-house restaurant at Irman Luxury Hotel with set dining tables, cream upholstered chairs, lounge seating, and exposed brick detail',
    category: 'Restaurant',
    featured: true,
  },
  {
    id: 'img-corridor',
    slug: 'hotel-corridor',
    title: 'Guest Wing Corridor',
    caption: 'Quiet upper-level hallway finished in dark stone flooring, walnut door frames, and warm wall sconces.',
    alt: 'Interior hotel corridor with polished dark stone floor, arched ceiling beams, walnut room doors, and warm sconce lighting',
    category: 'Hotel Interiors',
  },
  {
    id: 'img-bathroom',
    slug: 'hotel-bathroom',
    title: 'En-Suite Marble Bathroom',
    caption: 'Clean marble-tiled private washroom featuring a glass shower enclosure and deep soaking tub.',
    alt: 'Modern marble-clad hotel bathroom with glass walk-in shower enclosure and soaking bathtub',
    category: 'Hotel Interiors',
  },
  {
    id: 'img-room-snow-vista',
    slug: 'room-snow-vista',
    title: 'Premium Room — Warm Cove Lighting',
    caption: 'Soft recessed ceiling lighting creating a cozy retreat overlooking the surrounding Srinagar neighborhood.',
    alt: 'Guest room with warm recessed ceiling illumination and panoramic window view of snowy rooftops and evergreens',
    category: 'Guest Rooms',
  },
  {
    id: 'img-room-mirror-lounge',
    slug: 'room-mirror-lounge',
    title: 'Premium Room — Dressing & Seating Area',
    caption: 'Refined organic-framed wall mirror and comfortable upholstered seating beside the bedside console.',
    alt: 'Guest room corner showing full-length curved wood-framed mirror, white side table, and striped upholstered seating',
    category: 'Guest Rooms',
  },
  {
    id: 'img-room-timber-console',
    slug: 'room-timber-console',
    title: 'Premium Room — Desk & Console Angle',
    caption: 'Full-length wall mirror, solid wood entrance door, television, and tea/coffee kettle station.',
    alt: 'Wide perspective of timber-ceiling guest room showing wall mirror, doorway, mounted TV, and refreshment counter',
    category: 'Guest Rooms',
  },
  {
    id: 'img-room-timber-angle',
    slug: 'room-timber-angle',
    title: 'Premium Room — Gabled Ceiling Perspective',
    caption: 'Full interior view highlighting the bespoke geometric timber ceiling and quiet seating corner.',
    alt: 'Alternate angle of timber-beam guest room showcasing full wood ceiling lattice, lounge chairs, and doorway',
    category: 'Guest Rooms',
  },
];
