// Uses the native <details> element, so it works without JavaScript and is keyboard accessible.
export default function Accordion({ items }) {
  return (
    <div>
      {items.map((item) => (
        <details key={item.q} className="border-b border-line py-4">
          <summary className="cursor-pointer font-display text-lg font-semibold">{item.q}</summary>
          <p className="mt-2.5 text-mute">{item.a}</p>
        </details>
      ))}
    </div>
  );
}