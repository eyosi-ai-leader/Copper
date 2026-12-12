import PageHeader from "@/components/layout/PageHeader";
import Story from "@/components/sections/Story";
import Gallery from "@/components/sections/Gallery";

export const metadata = { title: "About", description: "The story behind Copper & Hop." };

export default function Page() {
  return (
    <>
      <PageHeader title="About us" />
      <Story />
      <Gallery />
    </>
  );
}