import { menu } from "@/data/menu";
import SectionHeading from "@/components/ui/SectionHeading";
import Tabs from "@/components/ui/Tabs";
import MenuItem from "@/components/cards/MenuItem";

export default function MenuTabs() {
  const tabs = menu.map((cat) => ({
    id: cat.id,
    label: cat.label,
    content: (
      <div className="md:columns-2 md:gap-16">
        {cat.items.map((item) => (
          <MenuItem key={item.name} item={item} />
        ))}
      </div>
    ),
  }));

  return (
    <section id="menu" className="bg-plum py-24 text-cream">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title="The menu" />
        <Tabs tabs={tabs} label="Menu categories" />
      </div>
    </section>
  );
}