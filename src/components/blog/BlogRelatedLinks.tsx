import Link from "next/link";

export default function BlogRelatedLinks({
  links,
}: {
  links: { href: string; label: string }[];
}) {
  return (
    <nav aria-label="Related pages" className="mt-10 border-t pt-6">
      <h2 className="text-xl font-bold">Related pages</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5">
        {links.map((l) => (
          <li key={l.href}>
            <Link className="underline" href={l.href}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
