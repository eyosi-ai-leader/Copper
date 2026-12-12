import { money } from "@/lib/format";

export default function MenuItem({ item }) {
  return (
    <div className="break-inside-avoid border-b border-dotted border-cream/30 py-4">
      <div className="flex justify-between gap-4 font-display text-xl font-semibold">
        <span>{item.name}</span>
        <span className="text-pink">{money(item.price)}</span>
      </div>
      <p className="mt-1 text-[15px] opacity-70">{item.description}</p>
    </div>
  );
}