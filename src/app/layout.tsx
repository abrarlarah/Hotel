import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Inter, Playfair_Display } from 'next/font/google';
import '../index.css';
import { buildHotelStructuredData } from '../data/structuredData';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const SITE_TITLE = 'Irman Luxury Hotel Srinagar | Premium Stay Near Srinagar Airport';
const SITE_DESCRIPTION =
  'Experience comfort and warm hospitality at Irman Luxury Hotel, Humhama, Srinagar. Enjoy premium accommodation just a 5-minute walk from Srinagar International Airport.';

function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, '');
  }

  const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProductionUrl) {
    return `https://${vercelProductionUrl}`;
  }

  return 'http://localhost:3000';
}

const siteUrl = getSiteUrl();
const hotelStructuredData = buildHotelStructuredData(siteUrl);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    'Irman Luxury Hotel',
    'Srinagar hotel near airport',
    'Humhama Heights hotel',
    'Budgam hotel',
    'Srinagar International Airport stay',
    'luxury hotel Srinagar',
    'Kashmir boutique accommodation',
  ],
  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: [{ type: 'image/png', url: '/images/irman-logo.png' }],
  },

  openGraph: {
    type: 'website',
    siteName: 'Irman Luxury Hotel',
    locale: 'en_IN',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/images/hotel-exterior.jpg',
        alt: 'Illuminated architectural exterior of Irman Luxury Hotel at dusk in Srinagar',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description:
      'A Refined Stay. Just Minutes from the Airport. 24 Premium Guest Rooms at Humhama Heights, Airport Avenue, Srinagar.',
    images: ['/images/hotel-exterior.jpg'],
  },

  other: {
    'geo.region': 'IN-JK',
    'geo.placename': 'Humhama, Budgam, Srinagar, Jammu & Kashmir',
  },
};

export const viewport: Viewport = {
  themeColor: '#173D35',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} scroll-smooth`}
    >
      <body className="bg-[#F8F6F0] text-[#242424] antialiased selection:bg-[#173D35] selection:text-[#F8F6F0]">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelStructuredData) }}
        />
      </body>
    </html>
  );
}
