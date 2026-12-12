import Hero from "@/components/sections/Hero";
import Ticker from "@/components/sections/Ticker";
import Story from "@/components/sections/Story";
import Cocktails from "@/components/sections/Cocktails";
import TapList from "@/components/sections/TapList";
import MenuTabs from "@/components/sections/MenuTabs";
import Events from "@/components/sections/Events";
import Shop from "@/components/sections/Shop";
import HappyHour from "@/components/sections/HappyHour";
import Faq from "@/components/sections/Faq";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Story />
      <Cocktails />
      <TapList />
      <MenuTabs />
      <Events />
      <Shop />
      <HappyHour />
      <Faq />
      {/* next: Gallery, Booking, Footer, AgeGate, MobileBar */}
    </>
  );
}