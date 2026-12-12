import Link from "next/link";

const styles = {
  primary: "bg-lime text-plum hover:brightness-110",
  ghost: "border border-current hover:bg-white/10",
};

export default function Button({ href, variant = "primary", className = "", children, ...props }) {
  const cls = `inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold transition ${styles[variant]} ${className}`;
  if (href) {
    return (
      <Link href={href} className={cls} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}