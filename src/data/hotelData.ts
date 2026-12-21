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

export interface GuestReview {
  id: string;
  author: string;
  reviewerMeta: string;
  avatarSrc?: string;
  rating: number;
  relativeDate: string;
  stayContext?: string;
  text: string;
  categoryRatings?: {
    rooms?: number;
    service?: number;
    location?: number;
  };
  highlights?: string[];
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
  coordinates: {
    latitude: 34.0160821114719,
    longitude: 74.76775004860119,
  },
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=34.0160821114719,74.76775004860119',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=34.0160821114719,74.76775004860119&t=&z=16&ie=UTF8&iwloc=&output=embed',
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
  { label: 'Reviews', href: '#reviews' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
] as const;

export const ROOM_SHOWCASE_CARDS: RoomShowcaseCard[] = [
  {
    id: 'room-noor',
    title: 'Noor Room',
    perspectiveLabel: 'Inspired by Light • King Room',
    description:
      'Inspired by the Arabic word Noor, meaning light, these rooms offer a warm, welcoming and comfortable stay. Featuring elegant interiors, a plush king-size bed, ambient lighting and a cosy seating arrangement, Noor Rooms are designed for guests who appreciate simplicity with a touch of luxury.',
    highlights: [
      'Elegant interiors',
      'Comfortable bedding',
      'Cosy seating',
      'Tea and coffee facilities',
    ],
    imageSlug: 'room-snow-vista',
    alt: 'Noor Room at Irman Luxury Hotel featuring warm ambient ceiling lighting, plush king-size bed, cosy seating chair, and scenic snow-view window',
  },
  {
    id: 'room-sukoon',
    title: 'Sukoon Room',
    perspectiveLabel: 'Peace & Tranquillity • King Room',
    description:
      'Sukoon means peace and tranquillity. These thoughtfully designed rooms combine contemporary elegance with a relaxing atmosphere. Featuring sophisticated interiors, premium bedding, a comfortable seating space and a large window offering scenic surroundings, they provide an ideal retreat after a long day.',
    highlights: [
      'Premium interiors',
      'Scenic window view',
      'Spacious bedding',
      'Relaxing ambience',
      'Modern amenities',
    ],
    imageSlug: 'room-contemporary',
    alt: 'Sukoon Room at Irman Luxury Hotel featuring contemporary interiors, plush bed, comfortable seating space, and tea and coffee counter',
  },
  {
    id: 'room-aafiyat',
    title: 'Aafiyat Suite',
    perspectiveLabel: 'Wellbeing & Space • Premium Suite',
    description:
      'Aafiyat represents wellbeing, comfort and tranquillity. These premium suites offer a more spacious and distinctive experience, featuring beautiful wooden ceiling details, sophisticated furnishings, a king-size bed and a dedicated lounge area. Designed for guests seeking extra space, privacy and an elevated stay experience.',
    highlights: [
      'Spacious suite layout',
      'Designer wooden interiors',
      'Premium bedding',
      'Dedicated lounge area',
      'Contemporary amenities',
    ],
    imageSlug: 'room-timber-console',
    alt: 'Aafiyat Suite at Irman Luxury Hotel showcasing designer wooden ceiling details, king-size bed, dedicated lounge area, and wall mirror',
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
    title: 'Noor Room — Scenic Window View',
    caption: 'Bright guest room opening onto tranquil views of evergreen pines outside the window.',
    alt: 'Noor Room with full-height window overlooking snow-dusted evergreen trees',
    category: 'Guest Rooms',
  },
  {
    id: 'img-room-timber-truss',
    slug: 'room-timber-truss',
    title: 'Aafiyat Suite — Timber Ceiling Detail',
    caption: 'Architectural wood-beam ceiling paired with warm flooring, bedside lamps, and comfortable seating.',
    alt: 'Aafiyat Suite featuring geometric wooden ceiling beams, warm wood floor, patterned bed runner, and twin armchairs',
    category: 'Guest Rooms',
  },
  {
    id: 'img-room-contemporary',
    slug: 'room-contemporary',
    title: 'Sukoon Room — Contemporary Layout',
    caption: 'Generously proportioned bedroom featuring a padded headboard, sitting nook, and dedicated console desk.',
    alt: 'Sukoon Room with tall headboard, warm cove lighting, lounge chairs, and work desk',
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
    title: 'Noor Room — Warm Ambient Lighting',
    caption: 'Soft recessed ceiling lighting creating a cozy retreat with plush king-size bedding and tea/coffee facilities.',
    alt: 'Noor Room with warm recessed ceiling illumination and panoramic window view of snowy rooftops and evergreens',
    category: 'Guest Rooms',
  },
  {
    id: 'img-room-mirror-lounge',
    slug: 'room-mirror-lounge',
    title: 'Sukoon Room — Dressing & Seating Area',
    caption: 'Refined organic-framed wall mirror and comfortable upholstered seating beside the bedside console.',
    alt: 'Sukoon Room corner showing full-length curved wood-framed mirror, white side table, and striped upholstered seating',
    category: 'Guest Rooms',
  },
  {
    id: 'img-room-timber-console',
    slug: 'room-timber-console',
    title: 'Aafiyat Suite — Lounge & Console Angle',
    caption: 'Signature wooden ceiling, full-length wall mirror, solid wood entrance door, television, and refreshment counter.',
    alt: 'Wide perspective of Aafiyat Suite showing wooden ceiling, wall mirror, doorway, mounted TV, and refreshment counter',
    category: 'Guest Rooms',
  },
  {
    id: 'img-room-timber-angle',
    slug: 'room-timber-angle',
    title: 'Aafiyat Suite — Gabled Ceiling Perspective',
    caption: 'Full interior view highlighting the bespoke geometric timber ceiling and quiet lounge corner.',
    alt: 'Alternate angle of Aafiyat Suite showcasing full wood ceiling lattice, lounge chairs, and doorway',
    category: 'Guest Rooms',
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'review-anudev',
    author: 'Anudev Am',
    reviewerMeta: 'Local Guide · 119 reviews · 316 photos',
    avatarSrc: '/images/reviews/reviewer-anudev.webp',
    rating: 5,
    relativeDate: '3 months ago',
    text: "I'm from Kerala and stayed at this hotel for 5 days. The facilities were excellent, the food was delicious, and the staff were very polite and helpful. The room felt new, clean, and well maintained, and I received assistance from the staff whenever needed. During my 5-day stay, they served a variety of different dishes, and everything was of very good quality and tasty. I would strongly recommend this hotel to anyone visiting Srinagar. Another major advantage is its location—it's just a 10-minute drive from the airport, which makes it very convenient for travellers.",
    categoryRatings: { rooms: 5, service: 5, location: 5 },
  },
  {
    id: 'review-aziem',
    author: 'Aziem Habib',
    reviewerMeta: 'Local Guide · 15 reviews · 309 photos',
    avatarSrc: '/images/reviews/reviewer-aziem.webp',
    rating: 5,
    relativeDate: '3 months ago',
    stayContext: 'Friends · Business meeting',
    text: 'Had a wonderful experience at Irman Luxury Hotel. The property is beautiful, luxurious, well-maintained, and offers excellent hospitality. The rooms were comfortable, the service was prompt, and the overall ambience made our stay truly memorable. A special mention to Mr. Zubair and Mr. Haziq for their exceptional hospitality, professionalism, and warm, personalized service. They went above and beyond to make sure everything was perfect throughout our stay. Highly recommended for anyone looking for a luxurious, comfortable, and memorable experience. Looking forward to visiting again!',
    categoryRatings: { rooms: 5, service: 5, location: 5 },
    highlights: ['Very comfortable bed', 'City view'],
  },
  {
    id: 'review-khushi',
    author: 'Khushi Nipanikar',
    reviewerMeta: '10 reviews · 1 photo',
    avatarSrc: '/images/reviews/reviewer-khushi.webp',
    rating: 5,
    relativeDate: '2 months ago',
    stayContext: 'Holiday · Family',
    text: 'I had a very pleasant and comfortable stay at the hotel. The overall experience was excellent, and the hospitality was warm and welcoming. The rooms were comfortable, the service was good, and the staff was always helpful and attentive. I would especially like to appreciate Nuzhat, Asmat, Zeeshan, Mishbah, Hajiz, Adil, Jawahar, and Zubair for their kind assistance and excellent service throughout my stay. Their friendly and professional approach made my experience even more comfortable. Thank you to the entire team for making my stay so pleasant. I would definitely be happy to visit again!',
    categoryRatings: { rooms: 5, service: 5, location: 5 },
    highlights: ['Child-friendly', 'Very comfortable bed'],
  },
  {
    id: 'review-tanmay',
    author: 'Tanmay Goel',
    reviewerMeta: '4 reviews',
    avatarSrc: '/images/reviews/reviewer-tanmay.webp',
    rating: 5,
    relativeDate: '2 weeks ago',
    stayContext: 'Holiday · Family',
    text: 'Great stay in this hotel, staff is very cooperative. Recommended to stay here, it is nearly 1 km from the airport.',
    categoryRatings: { rooms: 5, service: 5, location: 5 },
    highlights: ['Luxury', 'Child-friendly', 'Great value', 'High-tech'],
  },
  {
    id: 'review-kuldeep',
    author: 'Kuldeep Meena',
    reviewerMeta: 'Local Guide · 6 reviews · 21 photos',
    avatarSrc: '/images/reviews/reviewer-kuldeep.webp',
    rating: 5,
    relativeDate: '2 months ago',
    text: 'Rooms are very good and staff is very helpful. Food served is very delicious. Someone coming to Srinagar must stay at Irman Luxury Hotel.',
    categoryRatings: { rooms: 5, service: 5, location: 4 },
  },
  {
    id: 'review-shyam',
    author: 'Shyam Prakash',
    reviewerMeta: '1 review',
    avatarSrc: '/images/reviews/reviewer-shyam.webp',
    rating: 4,
    relativeDate: '3 months ago',
    text: 'I stayed at this hotel for 5 days, and it was a wonderful experience. The facilities were excellent, and the staff were very friendly, polite, and well-behaved. The room and washroom were clean, comfortable, and well-maintained. The hotel has a peaceful and pleasant environment, making it a great choice for both families and couples. The food was also delicious and tasty, with a good variety of options. One of the highlights was the beautiful view from the windows, which made the stay even more enjoyable. Overall, I had a very comfortable and memorable stay. Highly recommended!',
    categoryRatings: { rooms: 4, service: 4, location: 5 },
  },
];
