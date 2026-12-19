import { RoomHero } from "@/components/room/RoomHero";
import { Industries } from "@/components/sections/Industries";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Approach } from "@/components/sections/Approach";
import { ContactCTA } from "@/components/sections/ContactCTA";

export default function Home() {
  return (
    <>
      <RoomHero />
      <Industries />
      <FeaturedWork />
      <Approach />
      <ContactCTA />
    </>
  );
}
