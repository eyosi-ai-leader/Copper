import Hero from "@/components/sections/Hero";
import Ticker from "@/components/sections/Ticker";
import Story from "@/components/sections/Story";
import Cocktails from "@/components/sections/Cocktails";
import TapList from "@/components/sections/TapList";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Story />
      <Cocktails />
      <TapList />
      {/* next: MenuTabs, Events, Shop, HappyHour, Faq, Gallery, Booking */}
    </>
  );
}