import Button from "@/components/ui/Button";

export default function MobileBar() {
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 flex gap-2 md:hidden">
      <Button href="/#book" className="flex-1 shadow-lg">Book a table</Button>
      <Button href="/#taps" variant="ghost" className="flex-1 bg-plum text-cream shadow-lg">On tap</Button>
    </div>
  );
}