import Hero from "@/components/sections/Hero";
import Ticker from "@/components/sections/Ticker";
import Story from "@/components/sections/Story";
import Cocktails from "@/components/sections/Cocktails";
import TapList from "@/components/sections/TapList";
import MenuTabs from "@/components/sections/MenuTabs";
import Events from "@/components/sections/Events";
import HappyHour from "@/components/sections/HappyHour";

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
      <HappyHour />
      {/* next: Shop, Faq, Gallery, Booking, Footer */}
    </>
  );
}