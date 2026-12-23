
import { Hero } from "@/app/components/home/Hero";
import { Services } from "@/app/components/home/Services";
import { RoomsPreview } from "@/app/components/home/RoomsPreview";
import { GalleryPreview } from "@/app/components/home/GalleryPreview";
import { WhyChooseUs } from "@/app/components/home/WhyChooseUs";
import { BookingCTA } from "@/app/components/home/BookingCTA";
import { Testimonials } from "@/app/components/home/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <RoomsPreview />
      <GalleryPreview />
      <WhyChooseUs />
      <BookingCTA />
      <Testimonials />
    </>
  );
}
