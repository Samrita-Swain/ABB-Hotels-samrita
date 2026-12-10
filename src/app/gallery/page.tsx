import React from "react";
import type { Metadata } from "next";
import AOSWrap from "@/helper/AOSWrap";
import Preloader from "@/helper/Preloader";
import HeaderOne from "@/components/HeaderOne";
import Breadcrumb from "@/components/Breadcrumb";
import FooterOne from "@/components/FooterOne";
import Checkout from "@/components/Checkout";
import MarqueeFour from "@/components/MarqueeFour";
import GalleryInner from "@/components/GalleryInner";
import DiscoverOne from "@/components/DiscoverOne";
import GalleryTab from "@/components/GalleryTab";


export const generateMetadata = async (): Promise<Metadata> => {
  return {
    title: "ABB Hotel Gallery | A Closer Look at Our Hotel in Patia",
    description:
      "Take a closer look at ABB Hotel's interiors, room settings and dining spaces. Explore our gallery to get a better feel for the hotel before planning your visit.",
      alternates: {
    canonical: "https://abbhotels.in/gallery",
  },

    icons: {
      icon: [
        { url: "/assets/images/abb-hotel/logo-golden.webp" },
      ],
      apple: "/assets/images/abb-hotel/apple-logo-golden.webpg",
    },
  };

};

const Page: React.FC = () => {
  return (
    <AOSWrap>
      {/* Preloader */}
      <Preloader />

      {/* Headerone */}
      <HeaderOne />

      {/* Breadcrumb */}
      <Breadcrumb title='Gallery' sub_title='Experience the Story' />

      <GalleryTab />

      {/* Checkout */}
      {/* <section className=' bg_2'>
        <Checkout />
      </section> */}

      {/* GalleryInner */}
      {/* <GalleryInner />
      <DiscoverOne /> */}

      {/* MarqueeFour */}
      {/* <MarqueeFour /> */}

      {/* FooterOne */}
      <FooterOne />
    </AOSWrap>
  );
};

export default Page;
