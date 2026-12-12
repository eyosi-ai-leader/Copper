import { gallery } from "@/data/gallery";
import SectionHeading from "@/components/ui/SectionHeading";
import Lightbox from "@/components/features/Lightbox";

export default function Gallery() {
  return (
    <section id="gallery" className="bg-bg2 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title="Inside the bar" lede="Replace these colour blocks with your own photography." />
        <Lightbox items={gallery} />
      </div>
    </section>
  );
}