import PageHeader from "@/components/layout/PageHeader";
import Booking from "@/components/sections/Booking";

export const metadata = { title: "Book a table", description: "Reserve a table at the cocktail room, taproom or patio." };

export default function Page() {
  return (
    <>
      <PageHeader title="Save your seat" />
      <Booking />
    </>
  );
}