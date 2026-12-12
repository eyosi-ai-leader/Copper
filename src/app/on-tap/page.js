import PageHeader from "@/components/layout/PageHeader";
import TapList from "@/components/sections/TapList";

export const metadata = { title: "On tap", description: "What we are pouring this week." };

export default function Page() {
  return (
    <>
      <PageHeader title="Fresh from the tanks" lede="Everything here was brewed within thirty steps of where you are sitting." />
      <TapList />
    </>
  );
}