import PageHeader from "@/components/layout/PageHeader";
import Shop from "@/components/sections/Shop";

export const metadata = { title: "Shop", description: "Crowlers, gift cards, cocktail kits and merch." };

export default function Page() {
  return (
    <>
      <PageHeader title="Take it home" lede="Order online and collect from the taproom." />
      <Shop />
    </>
  );
}