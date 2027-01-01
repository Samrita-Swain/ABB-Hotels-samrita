import BootstrapInit from "@/helper/BootstrapInit";
import RouteScrollToTop from "@/helper/RouteScrollToTop";
import ErrorBoundary from "@/helper/ErrorBoundary";
import CustomGSAP from "@/helper/CustomGsap";
import { Marcellus } from "next/font/google";
import "./globals.css";

const hotelSchema = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  "name": "ABB Hotel",
  "image": "https://abbhotels.in/assets/images/abb-hotel/exterior/50.webp",
  "@id": "https://abbhotels.in/",
  "url": "https://abbhotels.in/",
  "telephone": "7077490555",
  "priceRange": "₹1,300–₹2,400",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Plot No. 370/3059, behind Toyota Showroom, Sishu Vihar, Patia, Bhubaneswar, Odisha 751024",
    "addressLocality": "Bhubaneswar",
    "postalCode": "751024",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 20.3416961,
    "longitude": 85.81232539999999
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ],
    "opens": "06:00",
    "closes": "23:30"
  },
  "sameAs": [
    "https://www.instagram.com/abbhotels_official/",
    "https://www.facebook.com/people/ABB-Hotels/61596589056036/"
  ]
};

/* Marcellus – Google Font */
const marcellus = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-marcellus",
  display: "swap",
});

export async function generateMetadata() {
  return {
    title: {
      default: "Best Hotel in Patia, Bhubaneswar Near KIIT and Infocity - ABB Hotel",
      template: "%s",
    },
    description: "Stay at ABB Hotel in Patia, Bhubaneswar, near KIIT University and Infocity. Enjoy elegant rooms, modern amenities, warm hospitality and a comfortable stay for business or leisure.",
    robots: {
      index: true,
      follow: true,
    },
    verification: {
      google: "ShpBQKw9gUChGfa5JH_0i7nnETz9w9cJHO1zmA35Tu8",
    },
     icons: {
    icon: "/assets/images/abb-hotel/logo-golden.webp",
    apple: "/assets/images/abb-hotel/apple-logo-golden.webp",
  },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en' className={`${marcellus.variable}`}>
      <head>
        {/* Google Tag */}
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-MRLRCFPJ"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />
      </head>
      <body>
        <ErrorBoundary>
          <BootstrapInit />
          <RouteScrollToTop />
          <CustomGSAP />
        </ErrorBoundary>

        {children}
        {/* ABB Hotel Schema */}
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(hotelSchema).replace(/</g, "\\u003c"),
  }}
/>
      </body>
    </html>
  );
}
