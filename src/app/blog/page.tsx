import React from "react";
import type { Metadata } from "next";
import AOSWrap from "@/helper/AOSWrap";
import Preloader from "@/helper/Preloader";
import HeaderOne from "@/components/HeaderOne";
import Breadcrumb from "@/components/Breadcrumb";
import FooterOne from "@/components/FooterOne";
import BlogInner from "@/components/BlogInner";


export const generateMetadata = async (): Promise<Metadata> => {
   return {
    title: "Best Hotel in Patia, Bhubaneswar Near KIIT and Infocity - ABB Hotel",
    description:
      "Stay at ABB Hotel in Patia, Bhubaneswar, near KIIT University and Infocity. Enjoy elegant rooms, modern amenities, warm hospitality and a comfortable stay for business or leisure.",
      alternates: {
    canonical: "https://abbhotels.in/blog",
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

       {/* HeaderOne */}
      <HeaderOne />

      {/* Breadcrumb */}
      <Breadcrumb title='Blog' sub_title='Experience the Story' />

      {/* BlogInner */}
      <BlogInner />
      

     

      {/* FooterOne */}
      <FooterOne />
    </AOSWrap>
  );
};

export default Page;
