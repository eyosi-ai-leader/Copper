import PageHeader from "@/components/layout/PageHeader";
import MenuTabs from "@/components/sections/MenuTabs";

export const metadata = { title: "Menu", description: "Cocktails, beer and wood-fired food." };

export default function Page() {
  return (
    <>
      <PageHeader title="Eat & drink" lede="Cocktails, beer and food from the wood-fired kitchen." />
      <MenuTabs />
    </>
  );
}